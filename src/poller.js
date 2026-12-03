// Vérifie régulièrement si les joueurs inscrits ont fini une nouvelle game ranked.
import { ActionRowBuilder, ButtonBuilder, ButtonStyle } from 'discord.js';
import * as store from './store.js';
import { getRecentRankedMatchIds, getMatch, RANKED_QUEUES, getActiveGame, getRankedEntry } from './riot.js';
import { buildSummary, isRemake } from './summary.js';
import { LIVE_GAME, DAILY_LAST, pick } from './phrases.js';

// Convertit un rang en LP "absolu" pour gérer les promotions/rétrogradations
const TIER_ORDER = ['IRON', 'BRONZE', 'SILVER', 'GOLD', 'PLATINUM', 'EMERALD', 'DIAMOND'];
const RANK_VALUE = { IV: 0, III: 1, II: 2, I: 3 };
function absoluteLP(entry) {
  const tierIdx = TIER_ORDER.indexOf(entry.tier);
  if (tierIdx === -1) return 10000 + entry.lp; // Master / GM / Challenger
  return tierIdx * 400 + (RANK_VALUE[entry.rank] ?? 0) * 100 + entry.lp;
}

let running = false;

// puuid:guildId -> gameId déjà annoncé (évite de réposter si le bot restart en cours de game)
const announcedGames = new Map();

function spectateUrl(gameName, tagLine) {
  return `https://op.gg/summoners/euw/${encodeURIComponent(gameName)}-${encodeURIComponent(tagLine)}/ingame`;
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

const TIER_FR = {
  IRON: 'Fer', BRONZE: 'Bronze', SILVER: 'Argent', GOLD: 'Or',
  PLATINUM: 'Platine', EMERALD: 'Émeraude', DIAMOND: 'Diamant',
  MASTER: 'Master', GRANDMASTER: 'Grand Master', CHALLENGER: 'Challenger',
};

async function checkDailyRecap(client) {
  const today = new Date().toISOString().slice(0, 10);

  for (const [guildId, g] of store.allGuilds()) {
    if (!g.channelId || g.lastDailyDate === today) continue;
    if (!Object.keys(g.players).length) continue;

    const channel = await client.channels.fetch(g.channelId).catch(() => null);
    if (!channel) continue;

    // Fetch rang frais pour chaque joueur (ou fallback sur lastRank)
    const rankings = [];
    for (const [userId, player] of Object.entries(g.players)) {
      let rankData = null;
      try {
        // Récupère summonerId depuis le dernier match si pas encore en mémoire
        if (!player.summonerId && player.lastMatchId) {
          const match = await getMatch(player.lastMatchId);
          const part = match.info.participants.find((p) => p.puuid === player.puuid);
          if (part?.summonerId) { player.summonerId = part.summonerId; store.save(); }
        }
        if (player.summonerId) {
          const entry = await getRankedEntry(player.summonerId, 420);
          if (entry) rankData = { tier: entry.tier, rank: entry.rank, lp: entry.leaguePoints };
        }
      } catch { /* ignore, fallback */ }

      if (!rankData) rankData = player.lastRank?.['RANKED_SOLO_5x5'] ?? player.lastRank?.['RANKED_FLEX_SR'] ?? null;
      rankings.push({ userId, name: player.gameName, rankData });
    }

    // Tri : classés du plus haut au plus bas, non classés en dernier
    rankings.sort((a, b) => {
      if (!a.rankData && !b.rankData) return 0;
      if (!a.rankData) return 1;
      if (!b.rankData) return -1;
      return absoluteLP(b.rankData) - absoluteLP(a.rankData);
    });

    const medals = ['🥇', '🥈', '🥉'];
    const lines = ['## 📊 Classement du jour\n'];
    rankings.forEach((r, i) => {
      const medal = i < 3 ? medals[i] : `**${i + 1}.**`;
      const rankStr = r.rankData
        ? `${TIER_FR[r.rankData.tier] ?? r.rankData.tier} ${r.rankData.rank ?? ''} · ${r.rankData.lp} LP`.trim()
        : '*Non classé*';
      lines.push(`${medal} <@${r.userId}> — ${rankStr}`);
    });

    const last = rankings[rankings.length - 1];
    const insult = pick('daily_last', DAILY_LAST).replace('{name}', last.name);
    lines.push(`\n💀 ${insult}`);

    await channel.send({ content: lines.join('\n') });
    g.lastDailyDate = today;
    store.save();
  }
}

export async function pollOnce(client) {
  if (running) return; // la vérif précédente n'est pas finie
  running = true;
  try {
    await checkDailyRecap(client);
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
              // Fetch rang & LP via summonerId extrait du match
              let lpInfo = null;
              const participant = match.info.participants.find((p) => p.puuid === player.puuid);
              if (participant?.summonerId && !player.summonerId) {
                player.summonerId = participant.summonerId;
                store.save();
              }
              const summonerId = player.summonerId;
              if (summonerId) {
                try {
                  const entry = await getRankedEntry(summonerId, match.info.queueId);
                  if (entry) {
                    const today = new Date().toISOString().slice(0, 10);
                    const queueType = entry.queueType;
                    const current = { tier: entry.tier, rank: entry.rank, lp: entry.leaguePoints };

                    // Delta LP (gère promos/démotion via LP absolu)
                    let delta = null;
                    const prevRank = player.lastRank?.[queueType];
                    if (prevRank) delta = absoluteLP(current) - absoluteLP(prevRank);

                    // Session : reset si nouveau jour
                    if (player.sessionDate !== today) {
                      player.sessionDate = today;
                      player.sessionDelta = {};
                    }
                    player.sessionDelta ??= {};
                    if (delta !== null) {
                      player.sessionDelta[queueType] = (player.sessionDelta[queueType] ?? 0) + delta;
                    }

                    player.lastRank ??= {};
                    player.lastRank[queueType] = current;

                    lpInfo = { ...current, queueType, delta, sessionDelta: player.sessionDelta[queueType] ?? null };
                  }
                } catch (err) {
                  console.error(`[lp] ${player.gameName}:`, err.message);
                }
              }

              const summary = await buildSummary(match, player.puuid, player, lpInfo);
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
