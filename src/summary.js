// Construit le message Discord (embed) résumant une game pour un joueur.
import { EmbedBuilder } from 'discord.js';
import { analyzeMatch, situation, ROLE_LABELS } from './score.js';
import { buildVerdict } from './phrases.js';
import { RANKED_QUEUES, championIconUrl } from './riot.js';
import { dpmProfileUrl } from './dpm.js';

const TIER_EMOJI = { catastrophe: '💀', nul: '🤡', moyen: '😐', bon: '🔥', goat: '🐐' };

const fmtK = (n) => (n >= 1000 ? `${(n / 1000).toFixed(1)}k` : String(n));
const ord = (n) => (n === 1 ? '1ᵉʳ' : `${n}ᵉ`);
const fmtDuration =(s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function scoreBar(score) {
  const full = Math.round(score);
  return '▰'.repeat(full) + '▱'.repeat(10 - full);
}

function playerLine(pl, highlightPuuid) {
  const p = pl.p;
  const name = p.riotIdGameName ?? p.summonerName ?? '?';
  const line = `\`${pl.score.toFixed(1).padStart(4)}\` ${p.championName} · ${p.kills}/${p.deaths}/${p.assists} · ${name}`;
  return p.puuid === highlightPuuid ? `**➜ ${line}**` : line;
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
export async function buildSummary(match, puuid, account) {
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

  const lines = [`## ${TIER_EMOJI[verdict.tier]} ${verdict.personal}`, `> ${verdict.team}`];
  if (verdict.bonus) lines.push(`-# ${verdict.bonus}`);

  const allies = analysis.players.filter((x) => x.p.teamId === p.teamId);
  const enemies = analysis.players.filter((x) => x.p.teamId !== p.teamId);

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
      {
        name: 'Multikills',
        value:
          [
            p.pentaKills && `${p.pentaKills} penta`,
            p.quadraKills && `${p.quadraKills} quadra`,
            p.tripleKills && `${p.tripleKills} triple`,
            p.doubleKills && `${p.doubleKills} double`,
          ]
            .filter(Boolean)
            .join('\n') || 'aucun',
        inline: true,
      },
      {
        name: `Ta team · moy. ${sit.teamAvg.toFixed(1)}`,
        value: allies.sort((a, b) => b.score - a.score).map((x) => playerLine(x, puuid)).join('\n'),
      },
      {
        name: `En face · moy. ${sit.enemiesAvg.toFixed(1)}`,
        value: enemies.sort((a, b) => b.score - a.score).map((x) => playerLine(x)).join('\n'),
      },
    )
    .setFooter({ text: 'Score calculé à partir des stats Riot · profil complet sur dpm.lol' })
    .setTimestamp(match.info.gameEndTimestamp ?? match.info.gameCreation ?? Date.now());

  return { embed, verdict };
}
