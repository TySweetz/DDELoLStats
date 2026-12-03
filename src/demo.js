// Démo hors ligne : génère des games bidon et affiche les scores + phrases choisies.
// Usage : npm run demo
import { analyzeMatch, situation } from './score.js';
import { buildVerdict } from './phrases.js';

const ROLES = ['TOP', 'JUNGLE', 'MIDDLE', 'BOTTOM', 'UTILITY'];
const CHAMPS = ['Garen', 'LeeSin', 'Ahri', 'Jinx', 'Thresh', 'Darius', 'Vi', 'Yasuo', 'Caitlyn', 'Lulu'];
const rnd = (a, b) => Math.round(a + Math.random() * (b - a));

function fakeParticipant(i, win, overrides = {}) {
  const role = ROLES[i % 5];
  const sup = role === 'UTILITY';
  return {
    puuid: `p${i}`,
    riotIdGameName: i === 0 ? 'Toi' : `Joueur${i}`,
    riotIdTagline: 'EUW',
    championName: CHAMPS[i],
    teamId: i < 5 ? 100 : 200,
    teamPosition: role,
    win: i < 5 ? win : !win,
    kills: rnd(sup ? 0 : 2, sup ? 3 : 12),
    deaths: rnd(1, 9),
    assists: rnd(2, sup ? 20 : 12),
    totalDamageDealtToChampions: rnd(sup ? 5000 : 12000, sup ? 12000 : 35000),
    totalDamageTaken: rnd(10000, 35000),
    damageSelfMitigated: rnd(5000, 30000),
    goldEarned: rnd(sup ? 7000 : 10000, sup ? 9000 : 15000),
    totalMinionsKilled: sup ? rnd(20, 40) : role === 'JUNGLE' ? rnd(30, 60) : rnd(160, 260),
    neutralMinionsKilled: role === 'JUNGLE' ? rnd(120, 180) : rnd(0, 10),
    visionScore: sup ? rnd(50, 90) : rnd(10, 35),
    damageDealtToObjectives: rnd(2000, role === 'JUNGLE' ? 40000 : 15000),
    timeCCingOthers: rnd(5, 40),
    pentaKills: 0,
    firstBloodKill: false,
    wardsPlaced: rnd(5, 40),
    wardsKilled: rnd(0, 10),
    ...overrides,
  };
}

function fakeMatch(win, meOverrides, matesOverrides = {}) {
  return {
    metadata: { matchId: 'EUW1_DEMO' },
    info: {
      queueId: 420,
      gameDuration: 1800,
      gameEndTimestamp: Date.now(),
      participants: Array.from({ length: 10 }, (_, i) =>
        fakeParticipant(i, win, i === 0 ? meOverrides : i < 5 ? matesOverrides : {}),
      ),
    },
  };
}

const scenarios = [
  ['Gros feed en défaite', false, { kills: 1, deaths: 14, assists: 2, totalDamageDealtToChampions: 6000, totalMinionsKilled: 90, visionScore: 6 }],
  ['Carry solo, team de chèvres', false, { kills: 15, deaths: 2, assists: 6, totalDamageDealtToChampions: 42000, totalMinionsKilled: 270 },
    { kills: 1, deaths: 10, assists: 2, totalDamageDealtToChampions: 6000, visionScore: 5 }],
  ['Porté vers la victoire', true, { kills: 0, deaths: 8, assists: 3, totalDamageDealtToChampions: 5000, totalMinionsKilled: 100 }],
  ['GOAT avec penta', true, { kills: 18, deaths: 1, assists: 9, totalDamageDealtToChampions: 48000, pentaKills: 1, totalMinionsKilled: 290 }],
  ['Game moyenne', false, {}],
];

for (const [title, win, me, mates] of scenarios) {
  const analysis = analyzeMatch(fakeMatch(win, me, mates));
  const sit = situation(analysis, 'p0');
  const v = buildVerdict(sit);
  console.log(`\n=== ${title} (${win ? 'VICTOIRE' : 'DÉFAITE'}) ===`);
  console.log(`Score ${sit.me.score}/10 · ${sit.me.rankInGame}e/10 · ${sit.me.rankInTeam}e de la team · tier=${v.tier} · team=${v.teamCategory}`);
  console.log(`Perso : ${v.personal}`);
  console.log(`Team  : ${v.team}`);
  if (v.bonus) console.log(`Bonus : ${v.bonus}`);
  console.log('Scores :', analysis.players.map((pl) => `${pl.p.riotIdGameName}=${pl.score}`).join(' '));
}

// Vérifie que l'embed Discord se construit correctement
const { buildSummary } = await import('./summary.js');
const { embed } = await buildSummary(fakeMatch(true, { kills: 18, deaths: 1, assists: 9, pentaKills: 1 }), 'p0', { gameName: 'Toi', tagLine: 'EUW' });
console.log('\n=== Embed Discord (JSON) ===');
console.log(JSON.stringify(embed.toJSON(), null, 2));
