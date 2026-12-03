// Slash commands : /link /unlink /setchannel /joueurs /last
import { SlashCommandBuilder, PermissionFlagsBits, ChannelType, MessageFlags } from 'discord.js';
import * as store from './store.js';
import { getAccountByRiotId, getRecentRankedMatchIds, getMatch, RiotError } from './riot.js';
import { buildSummary } from './summary.js';

export const definitions = [
  new SlashCommandBuilder()
    .setName('link')
    .setDescription('Relie ton compte LoL (EUW) pour recevoir un résumé après chaque ranked')
    .addStringOption((o) =>
      o.setName('riot_id').setDescription('Ton Riot ID, ex. Pseudo#EUW').setRequired(true),
    ),
  new SlashCommandBuilder().setName('unlink').setDescription('Arrête le suivi de ton compte LoL'),
  new SlashCommandBuilder()
    .setName('setchannel')
    .setDescription('Choisit le salon où le bot poste les résumés')
    .setDefaultMemberPermissions(PermissionFlagsBits.ManageGuild)
    .addChannelOption((o) =>
      o
        .setName('salon')
        .setDescription('Le salon des résumés')
        .addChannelTypes(ChannelType.GuildText)
        .setRequired(true),
    ),
  new SlashCommandBuilder().setName('joueurs').setDescription('Liste les joueurs suivis sur ce serveur'),
  new SlashCommandBuilder()
    .setName('last')
    .setDescription('Résumé de la dernière ranked (la tienne ou celle de quelqu\'un)')
    .addUserOption((o) => o.setName('joueur').setDescription('Joueur inscrit (par défaut : toi)')),
].map((c) => c.toJSON());

function parseRiotId(input) {
  const m = input.trim().match(/^([^#]{3,16})#([^#\s]{2,5})$/u);
  return m ? { gameName: m[1].trim(), tagLine: m[2] } : null;
}

export async function handle(interaction) {
  const g = store.guild(interaction.guildId);

  switch (interaction.commandName) {
    case 'link': {
      const parsed = parseRiotId(interaction.options.getString('riot_id'));
      if (!parsed) {
        return interaction.reply({
          content: 'Format invalide. Exemple : `/link riot_id:Pseudo#EUW`',
          flags: MessageFlags.Ephemeral,
        });
      }
      await interaction.deferReply();
      try {
        const account = await getAccountByRiotId(parsed.gameName, parsed.tagLine);
        const ids = await getRecentRankedMatchIds(account.puuid, 1);
        g.players[interaction.user.id] = {
          puuid: account.puuid,
          gameName: account.gameName,
          tagLine: account.tagLine,
          lastMatchId: ids[0] ?? null, // on ne poste pas les anciennes games
        };
        store.save();
        const warn = g.channelId ? '' : '\n⚠️ Aucun salon configuré : un admin doit faire `/setchannel`.';
        return interaction.editReply(
          `✅ **${account.gameName}#${account.tagLine}** est relié. Prochaine ranked = prochain roast.${warn}`,
        );
      } catch (err) {
        const msg =
          err instanceof RiotError && err.status === 404
            ? `❌ Compte **${parsed.gameName}#${parsed.tagLine}** introuvable.`
            : `❌ Erreur Riot : ${err.message}`;
        return interaction.editReply(msg);
      }
    }

    case 'unlink': {
      const had = Boolean(g.players[interaction.user.id]);
      delete g.players[interaction.user.id];
      store.save();
      return interaction.reply({
        content: had ? '👋 Compte délié. Tu peux enfin feed en paix.' : "Tu n'avais pas de compte relié.",
        flags: MessageFlags.Ephemeral,
      });
    }

    case 'setchannel': {
      const channel = interaction.options.getChannel('salon');
      g.channelId = channel.id;
      store.save();
      return interaction.reply(`📢 Les résumés seront postés dans ${channel}.`);
    }

    case 'joueurs': {
      const list = Object.entries(g.players).map(
        ([uid, p]) => `• <@${uid}> → **${p.gameName}#${p.tagLine}**`,
      );
      return interaction.reply({
        content: list.length ? list.join('\n') : 'Personne n\'est inscrit. Utilisez `/link`.',
        allowedMentions: { parse: [] },
      });
    }

    case 'last': {
      const user = interaction.options.getUser('joueur') ?? interaction.user;
      const player = g.players[user.id];
      if (!player) {
        return interaction.reply({
          content: `${user} n'a pas relié de compte (\`/link\`).`,
          flags: MessageFlags.Ephemeral,
          allowedMentions: { parse: [] },
        });
      }
      await interaction.deferReply();
      try {
        const [id] = await getRecentRankedMatchIds(player.puuid, 1);
        if (!id) return interaction.editReply('Aucune ranked trouvée.');
        const summary = await buildSummary(await getMatch(id), player.puuid, player);
        return interaction.editReply({ embeds: [summary.embed] });
      } catch (err) {
        return interaction.editReply(`❌ Erreur : ${err.message}`);
      }
    }
  }
}
