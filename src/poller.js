// Vérifie régulièrement si les joueurs inscrits ont fini une nouvelle game ranked.
import * as store from './store.js';
import { getRecentRankedMatchIds, getMatch, RANKED_QUEUES } from './riot.js';
import { buildSummary, isRemake } from './summary.js';

let running = false;

export async function pollOnce(client) {
  if (running) return; // la vérif précédente n'est pas finie
  running = true;
  try {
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
