// Score /10 "façon DPM", calculé à partir des données Riot match-v5.
// Chaque stat est comparée aux 10 joueurs de la game, avec des poids selon le rôle,
// puis on mélange un score relatif (classement dans la game) et un score absolu.

const ROLE_WEIGHTS = {
  //            kda  kp   dmg  tank gold cs   vis  obj  deaths cc
  TOP:      [1.2, 0.8, 1.2, 0.8, 1.0, 1.0, 0.4, 0.8, 1.0, 0.4],
  JUNGLE:   [1.2, 1.4, 0.9, 0.6, 0.8, 0.6, 0.7, 1.4, 1.0, 0.4],
  MIDDLE:   [1.2, 1.0, 1.4, 0.3, 1.0, 1.0, 0.4, 0.5, 1.0, 0.4],
  BOTTOM:   [1.2, 0.9, 1.5, 0.2, 1.1, 1.2, 0.4, 0.6, 1.0, 0.2],
  UTILITY:  [1.2, 1.5, 0.6, 0.6, 0.3, 0.0, 1.5, 0.3, 1.0, 1.0],
};
const DEFAULT_WEIGHTS = [1.2, 1.0, 1.1, 0.6, 0.9, 0.8, 0.6, 0.7, 1.0, 0.5];

export const ROLE_LABELS = {
  TOP: 'Top',
  JUNGLE: 'Jungle',
  MIDDLE: 'Mid',
  BOTTOM: 'ADC',
  UTILITY: 'Support',
};

function rawMetrics(p, team, minutes) {
  const teamKills = team.reduce((s, x) => s + x.kills, 0) || 1;
  const teamDmg = team.reduce((s, x) => s + x.totalDamageDealtToChampions, 0) || 1;
  const teamTank = team.reduce((s, x) => s + x.totalDamageTaken + x.damageSelfMitigated, 0) || 1;
  const teamObj = team.reduce((s, x) => s + (x.damageDealtToObjectives ?? 0), 0) || 1;
  const cs = p.totalMinionsKilled + p.neutralMinionsKilled;
  return [
    (p.kills + p.assists) / Math.max(1, p.deaths), // KDA
    (p.kills + p.assists) / teamKills, // kill participation
    p.totalDamageDealtToChampions / teamDmg, // part des dégâts
    (p.totalDamageTaken + p.damageSelfMitigated) / teamTank, // part de dégâts encaissés
    p.goldEarned / minutes,
    cs / minutes,
    p.visionScore / minutes,
    (p.damageDealtToObjectives ?? 0) / teamObj,
    -p.deaths / minutes, // moins de morts = mieux
    (p.timeCCingOthers ?? 0) / minutes,
  ];
}

/**
 * Analyse une game complète.
 * @returns {{ minutes, players: Array<PlayerAnalysis> }}
 */
export function analyzeMatch(match) {
  const info = match.info;
  const minutes = Math.max(1, info.gameDuration / 60);
  const parts = info.participants;

  const metrics = parts.map((p) =>
    rawMetrics(p, parts.filter((x) => x.teamId === p.teamId), minutes),
  );

  // Normalisation min-max de chaque stat sur les 10 joueurs
  const n = metrics[0].length;
  const mins = Array.from({ length: n }, (_, i) => Math.min(...metrics.map((m) => m[i])));
  const maxs = Array.from({ length: n }, (_, i) => Math.max(...metrics.map((m) => m[i])));

  const raws = parts.map((p, idx) => {
    const w = ROLE_WEIGHTS[p.teamPosition] ?? DEFAULT_WEIGHTS;
    let sum = 0;
    let wsum = 0;
    for (let i = 0; i < n; i++) {
      const range = maxs[i] - mins[i];
      const norm = range === 0 ? 0.5 : (metrics[idx][i] - mins[i]) / range;
      sum += norm * w[i];
      wsum += w[i];
    }
    return sum / wsum; // 0..1
  });

  const rMin = Math.min(...raws);
  const rMax = Math.max(...raws);
  const scores = raws.map((r, idx) => {
    const relative = rMax === rMin ? 0.5 : (r - rMin) / (rMax - rMin);
    const absolute = Math.min(1, r / 0.75);
    let s = 10 * (0.55 * relative + 0.45 * absolute);
    if (parts[idx].win) s += 0.4;
    return Math.round(Math.max(0, Math.min(10, s)) * 10) / 10;
  });

  const players = parts.map((p, idx) => {
    const team = parts.filter((x) => x.teamId === p.teamId);
    const teamKills = team.reduce((s, x) => s + x.kills, 0) || 1;
    const teamDmg = team.reduce((s, x) => s + x.totalDamageDealtToChampions, 0) || 1;
    return {
      p,
      score: scores[idx],
      cs: p.totalMinionsKilled + p.neutralMinionsKilled,
      csPerMin: (p.totalMinionsKilled + p.neutralMinionsKilled) / minutes,
      kp: (p.kills + p.assists) / teamKills,
      dmgShare: p.totalDamageDealtToChampions / teamDmg,
      visionPerMin: p.visionScore / minutes,
      kda: (p.kills + p.assists) / Math.max(1, p.deaths),
    };
  });

  rankPlayers(players);
  const maxDmg = Math.max(...players.map((pl) => pl.p.totalDamageDealtToChampions));
  players.forEach((pl) => (pl.topDamage = pl.p.totalDamageDealtToChampions === maxDmg));

  return { minutes, players };
}

/** Classement dans la game (1..10) et dans l'équipe (1..5). */
export function rankPlayers(players) {
  const byScore = [...players].sort((a, b) => b.score - a.score);
  byScore.forEach((pl, i) => (pl.rankInGame = i + 1));
  for (const teamId of [100, 200]) {
    byScore
      .filter((pl) => pl.p.teamId === teamId)
      .forEach((pl, i) => (pl.rankInTeam = i + 1));
  }
}

/** Situation du joueur ciblé : sert à choisir des phrases cohérentes. */
export function situation(analysis, puuid) {
  const me = analysis.players.find((pl) => pl.p.puuid === puuid);
  if (!me) return null;
  const mates = analysis.players.filter((pl) => pl.p.teamId === me.p.teamId && pl !== me);
  const enemies = analysis.players.filter((pl) => pl.p.teamId !== me.p.teamId);
  const avg = (arr) => arr.reduce((s, x) => s + x.score, 0) / arr.length;
  return {
    me,
    mates,
    enemies,
    win: me.p.win,
    matesAvg: avg(mates),
    enemiesAvg: avg(enemies),
    teamAvg: avg([me, ...mates]),
  };
}
