// Construit le message Discord (embed) résumant une game pour un joueur.
import { EmbedBuilder } from 'discord.js';
import { analyzeMatch, situation, ROLE_LABELS } from './score.js';
import { buildVerdict } from './phrases.js';
import { RANKED_QUEUES, championIconUrl } from './riot.js';

const TIER_FR = {
  IRON: 'Fer', BRONZE: 'Bronze', SILVER: 'Argent', GOLD: 'Or',
  PLATINUM: 'Platine', EMERALD: 'Émeraude', DIAMOND: 'Diamant',
  MASTER: 'Master', GRANDMASTER: 'Grand Master', CHALLENGER: 'Challenger',
};
import { dpmProfileUrl } from './dpm.js';

const TIER_EMOJI = { catastrophe: '💀', nul: '🤡', moyen: '😐', bon: '🔥', goat: '🐐' };

const fmtK = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));
const ord = (n) => (n === 1 ? '1ᵉʳ' : `${n}ᵉ`);
const fmtDuration =(s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function scoreBar(score) {
  const full = Math.round(score);
  return '▰'.repeat(full) + '▱'.repeat(10 - full);
}

/** Une game est-elle un remake / trop courte pour être jugée ? */
export function isRemake(match) {
  return (
    match.info.gameDuration < 300 ||
    match.info.participants.some((p) => p.gameEndedInEarlySurrender)
  );
}

/**
 * @returns {Promise<{ embed: EmbedBuilder, verdict: object } | null>}
 */
export async function buildSummary(match, puuid, account, lpInfo = null) {
  const analysis = analyzeMatch(match);

  const sit = situation(analysis, puuid);
  if (!sit) return null;
  const { me } = sit;
  const p = me.p;
  const verdict = buildVerdict(sit);

  const gameName = account?.gameName ?? p.riotIdGameName;
  const tagLine = account?.tagLine ?? p.riotIdTagline;
  const role = ROLE_LABELS[p.teamPosition] ?? p.teamPosition ?? '';
  const queue = RANKED_QUEUES[match.info.queueId] ?? 'Game';

  const lines = [`# ${TIER_EMOJI[verdict.tier]} ${verdict.personal}`];
  if (verdict.bonus) lines.push(`-# ${verdict.bonus}`);

  const embed = new EmbedBuilder()
    .setColor(p.win ? 0x2ecc71 : 0xe74c3c)
    .setAuthor({ name: `${p.win ? 'VICTOIRE' : 'DÉFAITE'} · ${queue} · ${fmtDuration(match.info.gameDuration)}` })
    .setTitle(`${gameName}#${tagLine} — ${p.championName} ${role}`)
    .setURL(dpmProfileUrl(gameName, tagLine))
    .setThumbnail(await championIconUrl(p.championName))
    .setDescription(lines.join('\n'))
    .addFields(
      {
        name: 'Score',
        value: `**${me.score.toFixed(1)}/10**\n${scoreBar(me.score)}\n${ord(me.rankInGame)}/10 · ${ord(me.rankInTeam)} de la team`,
        inline: true,
      },
      { name: 'KDA', value: `**${p.kills}/${p.deaths}/${p.assists}**\n${me.kda.toFixed(2)} ratio\n${Math.round(me.kp * 100)}% KP`, inline: true },
      { name: 'Farm & Or', value: `**${me.cs} CS** (${me.csPerMin.toFixed(1)}/min)\n${fmtK(p.goldEarned)} or`, inline: true },
      {
        name: 'Dégâts',
        value: `**${fmtK(p.totalDamageDealtToChampions)}** aux champs\n${Math.round(me.dmgShare * 100)}% de la team\n${fmtK(p.damageDealtToObjectives ?? 0)} aux objectifs`,
        inline: true,
      },
      { name: 'Vision', value: `**${p.visionScore}** score\n${p.wardsPlaced} wards · ${p.wardsKilled} détruites`, inline: true },
    )
  if (lpInfo) {
    const tierFr = TIER_FR[lpInfo.tier] ?? lpInfo.tier;
    const rankStr = lpInfo.rank ? `${tierFr} ${lpInfo.rank}` : tierFr;
    let val = `**${rankStr} — ${lpInfo.lp} LP**`;
    if (lpInfo.delta !== null) {
      const sign = lpInfo.delta >= 0 ? '+' : '';
      const arrow = lpInfo.delta >= 0 ? '🟢' : '🔴';
      val += `\n${arrow} ${sign}${lpInfo.delta} LP`;
      if (lpInfo.sessionDelta !== null) {
        const ssign = lpInfo.sessionDelta >= 0 ? '+' : '';
        val += ` · Session : **${ssign}${lpInfo.sessionDelta} LP**`;
      }
    }
    const queueLabel = lpInfo.queueType === 'RANKED_FLEX_SR' ? 'Rang (Flex)' : 'Rang (Solo/Duo)';
    embed.addFields({ name: queueLabel, value: val, inline: true });
  }

  embed
    .setFooter({ text: 'Score calculé à partir des stats Riot · profil complet sur dpm.lol' })
    .setTimestamp(match.info.gameEndTimestamp ?? match.info.gameCreation ?? Date.now());

  return { embed, verdict };
}
