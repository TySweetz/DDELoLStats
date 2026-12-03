// Client minimal pour l'API Riot (EUW -> routage régional "europe" / plateforme "euw1").
const REGIONAL = 'https://europe.api.riotgames.com';
const PLATFORM = 'https://euw1.api.riotgames.com';

export const RANKED_QUEUES = {
  420: 'Ranked Solo/Duo',
  440: 'Ranked Flex',
};

export class RiotError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function riotFetch(url, attempt = 0) {
  const res = await fetch(url, { headers: { 'X-Riot-Token': process.env.RIOT_API_KEY } });

  if (res.status === 429 && attempt < 3) {
    const wait = Number(res.headers.get('retry-after') ?? 5) * 1000;
    await sleep(wait);
    return riotFetch(url, attempt + 1);
  }
  if (res.status >= 500 && attempt < 2) {
    await sleep(2000);
    return riotFetch(url, attempt + 1);
  }
  if (!res.ok) {
    const hint =
      res.status === 401 || res.status === 403
        ? ' (clé Riot invalide ou expirée ?)'
        : res.status === 404
          ? ' (introuvable)'
          : '';
    throw new RiotError(res.status, `Riot API ${res.status}${hint}`);
  }
  return res.json();
}

/** "Pseudo#TAG" -> { puuid, gameName, tagLine } */
export async function getAccountByRiotId(gameName, tagLine) {
  return riotFetch(
    `${REGIONAL}/riot/account/v1/accounts/by-riot-id/${encodeURIComponent(gameName)}/${encodeURIComponent(tagLine)}`,
  );
}

/** Derniers IDs de games ranked (solo + flex), du plus récent au plus ancien. */
export async function getRecentRankedMatchIds(puuid, count = 5) {
  return riotFetch(
    `${REGIONAL}/lol/match/v5/matches/by-puuid/${puuid}/ids?type=ranked&start=0&count=${count}`,
  );
}

const matchCache = new Map();
export async function getMatch(matchId) {
  if (matchCache.has(matchId)) return matchCache.get(matchId);
  const match = await riotFetch(`${REGIONAL}/lol/match/v5/matches/${matchId}`);
  matchCache.set(matchId, match);
  if (matchCache.size > 200) matchCache.delete(matchCache.keys().next().value);
  return match;
}

// --- League v4 (rang & LP) ---
const QUEUE_TYPE = { 420: 'RANKED_SOLO_5x5', 440: 'RANKED_FLEX_SR' };

export async function getRankedEntry(summonerId, queueId) {
  try {
    const entries = await riotFetch(
      `${PLATFORM}/lol/league/v4/entries/by-summoner/${encodeURIComponent(summonerId)}`,
    );
    return entries.find((e) => e.queueType === (QUEUE_TYPE[queueId] ?? 'RANKED_SOLO_5x5')) ?? null;
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

// --- Spectator v5 ---
/** Retourne la game en cours ou null si le joueur n'est pas en jeu. */
export async function getActiveGame(puuid) {
  try {
    return await riotFetch(`${PLATFORM}/lol/spectator/v5/active-games/by-summoner/${puuid}`);
  } catch (err) {
    if (err.status === 404) return null;
    throw err;
  }
}

// --- Data Dragon (icônes de champions) ---
let ddVersion = null;
let ddVersionFetchedAt = 0;
export async function getDDragonVersion() {
  if (ddVersion && Date.now() - ddVersionFetchedAt < 6 * 3600_000) return ddVersion;
  try {
    const versions = await (await fetch('https://ddragon.leagueoflegends.com/api/versions.json')).json();
    ddVersion = versions[0];
    ddVersionFetchedAt = Date.now();
  } catch {
    ddVersion ??= '14.24.1';
  }
  return ddVersion;
}

export async function championIconUrl(championName) {
  const v = await getDDragonVersion();
  return `https://ddragon.leagueoflegends.com/cdn/${v}/img/champion/${championName}.png`;
}
