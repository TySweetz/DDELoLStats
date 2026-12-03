// Vérifie régulièrement si les joueurs inscrits ont fini une nouvelle game ranked.
import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import * as store from './store.js';
import { getRecentRankedMatchIds, getMatch, RANKED_QUEUES, getActiveGame } from './riot.js';
import { buildSummary, isRemake } from './summary.js';
import { LIVE_GAME, pick } from './phrases.js';

let running = false;

// puuid:guildId -> gameId déjà annoncé (évite de réposter si le bot restart en cours de game)
const announcedGames = new Map();

function spectateUrl(gameName, tagLine) {
  return `https://www.porofessor.gg/live/euw1/${encodeURIComponent(gameName)}%23${encodeURIComponent(tagLine)}`;
}

async function checkLiveGames(client) {
  // gameData par puuid pour ne faire qu'un seul appel API par joueur unique
  const gameByPuuid = new Map();

  for (const [guildId, g] of store.allGuilds()) {
    if (!g.channelId) continue;
    const channel = await client.channels.fetch(g.channelId).catch(() => null);
    if (!channel) continue;

    for (const [userId, player] of Object.entries(g.players)) {
      const key = `${player.puuid}:${guildId}`;
      try {
        if (!gameByPuuid.has(player.puuid)) {
          gameByPuuid.set(player.puuid, await getActiveGame(player.puuid));
        }
        const game = gameByPuuid.get(player.puuid);

        if (!game || !RANKED_QUEUES[game.gameQueueConfigId]) {
          announcedGames.delete(key);
          continue;
        }

        // Ne pas ré-annoncer la même game, ni une game déjà bien avancée (redémarrage bot)
        if (announcedGames.get(key) === game.gameId) continue;
        if (game.gameLength > 10 * 60) {
          announcedGames.set(key, game.gameId);
          continue;
        }

        announcedGames.set(key, game.gameId);

        const line = pick('live', LIVE_GAME).replace('{name}', player.gameName);
        const row = new ActionRowBuilder().addComponents(
          new ButtonBuilder()
            .setLabel('👁 Regarder en direct')
            .setStyle(ButtonStyle.Link)
            .setURL(spectateUrl(player.gameName, player.tagLine)),
        );
        await channel.send({ content: `<@${userId}> ${line}`, components: [row] });
      } catch (err) {
        console.error(`[live] ${guildId}/${player.gameName}#${player.tagLine}:`, err.message);
      }
    }
  }
}

export async function pollOnce(client) {
  if (running) return; // la vérif précédente n'est pas finie
  running = true;
  try {
    await checkLiveGames(client);
    const idsCache = new Map(); // un même joueur peut être inscrit sur plusieurs serveurs
    for (const [guildId, g] of store.allGuilds()) {
      if (!g.channelId) continue;
      const channel = await client.channels.fetch(g.channelId).catch(() => null);
      if (!channel) continue;

      for (const [userId, player] of Object.entries(g.players)) {
        try {
          if (!idsCache.has(player.puuid)) {
            idsCache.set(player.puuid, await getRecentRankedMatchIds(player.puuid, 5));
          }
          const ids = idsCache.get(player.puuid);
          if (!ids.length) continue;

          // Nouvelles games depuis la dernière vérif (de la plus ancienne à la plus récente)
          const lastIdx = player.lastMatchId ? ids.indexOf(player.lastMatchId) : -1;
          const fresh = (lastIdx === -1 ? ids.slice(0, 1) : ids.slice(0, lastIdx)).reverse();

          for (const matchId of fresh) {
            const match = await getMatch(matchId);
            if (RANKED_QUEUES[match.info.queueId] && !isRemake(match)) {
              const summary = await buildSummary(match, player.puuid, player);
              if (summary) {
                await channel.send({ content: `<@${userId}>`, embeds: [summary.embed] });
              }
            }
            player.lastMatchId = matchId;
            store.save();
          }
        } catch (err) {
          console.error(`[poll] ${guildId}/${player.gameName}#${player.tagLine}:`, err.message);
        }
      }
    }
  } finally {
    running = false;
  }
}

export function startPoller(client) {
  const seconds = Number(process.env.POLL_INTERVAL_SECONDS) || 120;
  console.log(`[poll] vérification toutes les ${seconds}s`);
  pollOnce(client);
  setInterval(() => pollOnce(client), seconds * 1000);
}
