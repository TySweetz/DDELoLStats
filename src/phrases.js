// Phrases ragebait. Variables dispo : {name} {champ} {k} {d} {a} {score} {cs} {csmin} {vision} {kp} {dmg}
// Les phrases sont rangées par situation pour rester cohérentes avec la perf réelle.

// ---------------------------------------------------------------------------
// 1) VERDICT PERSO — selon le score /10 du joueur (et victoire/défaite)
// ---------------------------------------------------------------------------
export const PERSONAL = {
  // score < 3
  catastrophe: {
    win: [
      "{score}/10 et t'as gagné. Remercie ta team à genoux, t'as rien fait de tes 10 doigts.",
      "Victoire volée. {score}/10, la LP devrait être reversée à tes mates.",
      "T'as été tellement nul que même la victoire a un goût de honte. {score}/10.",
      "Ton {champ} a servi de ward pour l'équipe adverse. Heureusement que t'étais pas seul.",
      "Riot devrait inventer le \"LP rendu\" juste pour toi. {score}/10.",
      "Gagner avec ce score c'est comme avoir son bac en rendant copie blanche.",
      "Tes mates méritent un salaire. Toi un ban. {score}/10.",
      "Bravo pour la victoire. Enfin bravo à eux, pas à toi.",
    ],
    loss: [
      "{score}/10. T'es nul à chier, désinstalle.",
      "{d} morts. C'était un 1v9... pour l'équipe adverse.",
      "Même un bot intro aurait fait mieux, et lui au moins il a une excuse.",
      "Ton {champ} a été inting dans la bonne humeur. {score}/10, félicitations.",
      "Si le score allait dans le négatif, t'y serais. {score}/10.",
      "T'as pas perdu la game, t'as été la raison de la défaite.",
      "On a fait une minute de silence pour ton KDA : {k}/{d}/{a}.",
      "Écran gris plus souvent que ton écran couleur. Ça s'appelle du tourisme.",
      "Tu jouais avec l'écran éteint ou c'était volontaire ?",
      "{score}/10. Le report \"Intentional feeding\" s'écrit tout seul.",
      "T'as été un sac de gold sur pattes. L'ennemi te remercie pour les {d} shutdowns.",
      "Franchement va jouer à Candy Crush, là au moins les bonbons se défendent pas.",
      "{d} morts. T'es une prostituée pour l'équipe adverse, t'arrêtes pas de leur donner du gold.",
      "Espèce de déchet ambulant. {score}/10, même ta mère aurait honte.",
      "T'es la raison pour laquelle certains joueurs arrêtent LoL. {score}/10, enculé.",
      "{score}/10. J'ai vu des bots de tuto jouer mieux. T'es une honte pour ta famille.",
      "Tes mates te détestent. Moi aussi. Tout le monde te déteste. {score}/10.",
      "T'as contribué à cette game exactement comme une merde sur un trottoir contribue à la ville.",
      "T'as passé combien d'heures sur ce jeu pour finir à {score}/10 ? C'est une tragédie humaine.",
      "Statistiquement, un singe qui appuie au hasard fait mieux que toi. C'est prouvé.",
      "{k}/{d}/{a}. Honte à toi et tes descendants.",
      "Pauvre type. {score}/10.",
    ],
  },
  // 3 <= score < 5
  nul: {
    win: [
      "Victoire en mode passager. {score}/10, t'as bien profité du trajet ?",
      "T'as gagné mais t'as pas joué. Nuance.",
      "{score}/10. Le carry c'était pas toi, et ça s'est vu.",
      "Ton apport à la victoire : présent sur la photo de groupe.",
      "Tu t'es fait porter comme un sac de courses. {score}/10.",
      "Victoire chanceuse, perf dégueulasse. On prend quand même.",
      "T'as gagné avec {score}/10. Tes mates ont porté ton cadavre pourrissant jusqu'à la victoire. Dis merci, inutile.",
      "Victoire. Toi t'as rien fait. T'es un parasite avec un compte LoL.",
    ],
    loss: [
      "{score}/10. Pas le pire, mais franchement pas loin.",
      "T'as joué comme un mec qui découvre le jeu. Et qui l'aime pas.",
      "{k}/{d}/{a} sur {champ}... t'es sûr que c'est ton main ?",
      "Défaite méritée, t'as pas fait grand-chose pour l'éviter.",
      "On sent l'effort. On sent surtout qu'il a pas suffi. {score}/10.",
      "T'étais là. C'est tout ce qu'on peut dire de positif.",
      "Moins de dégâts qu'une tourelle au repos. {score}/10.",
      "Si t'avais AFK, la game aurait peut-être été plus serrée.",
      "T'as l'air de découvrir le jeu à chaque game. Spoiler : ça fait {d} morts que t'as pas compris.",
      "Hardstuck à vie. Pas à cause du matchmaking. À cause de toi.",
      "Dans 10 ans t'auras toujours ce même elo et tu sauras pourquoi : c'est toi le problème.",
      "Le seul truc que t'arrives à carry c'est la déception de tes mates.",
    ],
  },
  // 5 <= score < 6.5
  moyen: {
    win: [
      "{score}/10, propre mais sans plus. Le strict minimum syndical.",
      "Game correcte. Pas de quoi en faire un TikTok.",
      "Tu as fait ton taf, rien de plus. Fonctionnaire de la Faille.",
      "Victoire honnête, perf moyenne. Ça passe, mais personne t'applaudit.",
      "Ni carry ni boulet. Le figurant parfait. {score}/10.",
    ],
    loss: [
      "{score}/10. Moyen. Comme ton elo, en fait.",
      "Pas catastrophique, pas utile non plus. Le pire des deux mondes.",
      "T'as joué une game \"ok\". Sauf que \"ok\" ça gagne pas les games.",
      "Perf de mid-laner qui regarde la map une fois toutes les 5 minutes.",
      "Tu t'es pas noyé, mais t'as pas sauvé personne non plus.",
      "{score}/10. Le genre de perf qu'on oublie avant la fin de l'écran de stats.",
    ],
  },
  // 6.5 <= score < 8
  bon: {
    win: [
      "{score}/10, solide. Pour une fois on va pas te taper.",
      "Belle game. Ne t'habitue pas aux compliments.",
      "{k}/{d}/{a}, c'est propre. Qui t'a joué le compte ?",
      "Bonne perf. Ta mère serait presque fière.",
      "Victoire méritée, t'as fait le taf et même un peu plus.",
      "{score}/10. T'es sur la bonne voie pour arrêter d'être hardstuck.",
    ],
    loss: [
      "{score}/10 et défaite. T'as fait ta part, c'est le reste qui a coulé.",
      "Bonne game perso, dommage que LoL se joue à 5.",
      "T'as bien joué. Ça sert à rien mais t'as bien joué.",
      "Perf honorable dans un naufrage. Le capitaine qui coule avec le navire.",
      "{k}/{d}/{a}, rien à te reprocher. Enfin presque.",
    ],
  },
  // score >= 8
  goat: {
    win: [
      "{score}/10. GOATESQUE. T'es le GOAT, point.",
      "Faker a pris des notes. {score}/10.",
      "{k}/{d}/{a} sur {champ}... c'est quoi ce masterclass ?",
      "Smurf détecté. Riot, on a un suspect.",
      "Tu les as pas battus, tu les as humiliés. {score}/10.",
      "Une perf pareille, ça mérite un clip et une statue.",
      "L'ennemi a ouvert un ticket support après cette game.",
      "T'as joué en mode Challenger dans une game de Silver. Respect.",
      "{score}/10. Le GOAT a parlé, les autres peuvent fermer leur gueule.",
    ],
    loss: [
      "{score}/10 et défaite. T'as été le GOAT d'une équipe de chèvres.",
      "Perf de légende, team de légumes. Rien à faire.",
      "Tu méritais la win. Tes mates méritaient un ban.",
      "1v9 raté de peu. Le jeu est injuste et tu le sais.",
      "{k}/{d}/{a} et perdre quand même ? Faut le faire. Enfin, faut qu'ILS le fassent.",
      "T'as tout donné. Eux ont tout donné aussi... à l'ennemi.",
    ],
  },
};

export function tierOf(score) {
  if (score < 3) return 'catastrophe';
  if (score < 5) return 'nul';
  if (score < 6.5) return 'moyen';
  if (score < 8) return 'bon';
  return 'goat';
}

// ---------------------------------------------------------------------------
// 2) VERDICT ÉQUIPE — selon ta place dans la team et le niveau des mates
// ---------------------------------------------------------------------------
export const TEAM = {
  // Défaite, t'es le meilleur de ta team et t'as bien joué
  solo_carry_loss: [
    "Ta team a été nulle à chier. FF wp, rien à faire.",
    "T'avais pas d'équipe. T'avais 4 sacs de sable.",
    "Tes mates jouaient à un autre jeu. Pas de reproche, juste de la peine.",
    "Report ta team, pas toi. Enfin, report tout le monde sauf toi.",
    "Tu portais 4 boulets en même temps, normal que t'aies coulé.",
    "Le matchmaking t'a donné des mates de Fer 4. Courage.",
    "Ta team a inventé une nouvelle stratégie : te regarder jouer seul.",
    "Même Faker perd avec cette team. T'inquiète.",
  ],
  // Défaite, t'es le pire de ta team
  worst_loss: [
    "T'as été le plus guez de l'équipe. Et de loin.",
    "Le maillon faible, c'était toi. Au revoir.",
    "Dans ta team, t'étais le problème. Les autres ont essayé.",
    "Tes mates ont perdu À CAUSE de toi, pas avec toi.",
    "Dernier de ton équipe. Le pire boulet de la game. Bravo.",
    "Si on enlève ton nom de la team, ils gagnent peut-être.",
    "Ta team a joué 4v6. Devine qui était le 6e.",
    "Le diff de la game, c'était toi. Le mauvais diff.",
  ],
  // Défaite, ta team est nettement en dessous de l'adverse
  team_gap_loss: [
    "Ta team s'est fait rouler dessus. Collectivement nuls.",
    "C'était pas une game, c'était une exécution publique.",
    "Gap à tous les postes. Félicitations à toute l'équipe.",
    "5 joueurs, 0 cerveau. ff15 aurait été un acte de bonté.",
    "Ton équipe a été diff partout. C'est presque un exploit.",
    "Personne n'a été bon. Vraiment personne. Même pas la tourelle nexus.",
  ],
  // Défaite serrée / classique
  loss_generic: [
    "Défaite d'équipe. Tout le monde a sa part, toi compris.",
    "Ça s'est joué à pas grand-chose. Enfin, à vous en fait.",
    "Game perdue, on se regarde tous dans le miroir.",
    "Personne n'a carry, personne n'a vraiment int. Juste une team moyenne qui perd.",
    "On mettra ça sur le dos du jungler. Comme d'hab.",
  ],
  // Victoire, t'es le meilleur de ta team
  mvp_win: [
    "T'as porté toute l'équipe sur ton dos. Ils te doivent des LP.",
    "MVP. Tes mates peuvent te remercier en DM.",
    "Le carry c'était toi. Les autres étaient en spectateur VIP.",
    "Meilleur de ta team, ta team te doit une bière.",
    "Sans toi, ils perdaient. Et ils le savent.",
  ],
  // Victoire, t'es le pire de ta team et t'as pas bien joué
  carried_win: [
    "Tu t'es fait porter. Dis merci à tes mates.",
    "Le plus guez de l'équipe... mais t'as gagné. La vie est injuste.",
    "Ta team a gagné MALGRÉ toi. Retiens bien ça.",
    "T'as eu la chance d'être en vacances dans une bonne team.",
    "Les 4 autres ont fait le taf. Toi t'as fait acte de présence.",
    "Pire perf de ta team. Mais bon, une victoire c'est une victoire... pour eux.",
  ],
  // Victoire où ta team domine largement
  team_stomp_win: [
    "Ta team a roulé sur les ennemis. Stomp total, rien à dire.",
    "Victoire d'équipe propre. Les ennemis ont souffert.",
    "Vous les avez mangés. Le chat adverse doit être en feu.",
    "Diff d'équipe massive. Les adversaires vont désinstaller.",
  ],
  // Victoire classique
  win_generic: [
    "Victoire d'équipe. Tout le monde a fait sa part.",
    "Les ennemis ont été moins nuls que vous. Enfin, plus nuls que vous.",
    "Une win, c'est une win. On prend.",
    "Pas la game du siècle, mais les LP sont dans la poche.",
  ],
};

export function teamCategory(sit) {
  const { me, win, matesAvg, enemiesAvg } = sit;
  if (!win) {
    if (me.rankInTeam === 1 && me.score >= 6) return 'solo_carry_loss';
    if (me.rankInTeam === 5 && me.score < 5.5) return 'worst_loss';
    if (matesAvg < enemiesAvg - 1.2 && me.score < 6) return 'team_gap_loss';
    return 'loss_generic';
  }
  if (me.rankInTeam === 1 && me.score >= 6.5) return 'mvp_win';
  if (me.rankInTeam >= 4 && me.score < 5) return 'carried_win';
  if (matesAvg > enemiesAvg + 1.5) return 'team_stomp_win';
  return 'win_generic';
}

// ---------------------------------------------------------------------------
// 3) BONUS — petites piques sur des stats précises (une seule est choisie)
// ---------------------------------------------------------------------------
export const SPECIALS = [
  {
    id: 'penta',
    when: ({ me }) => me.p.pentaKills > 0,
    lines: ["PENTAKILL ! Bon, c'était sûrement contre des Bronzes, mais PENTAKILL !"],
  },
  {
    id: 'feeder',
    when: ({ me }) => me.p.deaths >= 10,
    lines: [
      "{d} morts. L'ennemi a eu un abonnement à ta tête.",
      "{d} morts. T'as passé plus de temps à la fontaine qu'à la Faille.",
      "{d} morts, faudrait penser à acheter des yeux.",
      "{d} morts. T'es une prostituée pour l'équipe adverse, t'arrêtes pas de leur donner du gold.",
      "{d} morts. T'as transformé ta lane en fast food pour les ennemis. Menu complet, boisson comprise.",
      "{d} morts. T'as donné tellement d'avantage à l'adversaire qu'il devrait te payer un loyer.",
    ],
  },
  {
    id: 'deathless',
    when: ({ me }) => me.p.deaths === 0 && me.p.kills + me.p.assists >= 5,
    lines: [
      "0 mort. Immortel. Ou alors t'as juste jamais été là, on sait pas.",
      "0 mort. Soit t'as joué en dieu, soit t'as fait le mort dans un buisson. On sait pas.",
    ],
  },
  {
    id: 'low_cs',
    when: ({ me }) => me.p.teamPosition !== 'UTILITY' && me.p.teamPosition !== 'JUNGLE' && me.csPerMin < 5,
    lines: [
      "{csmin} cs/min. Les sbires t'ont dit merci de les laisser vivre.",
      "{cs} cs. T'as confondu farm et méditation ?",
      "{cs} CS. Les sbires avaient plus de valeur que toi dans cette game.",
      "{csmin} cs/min. Même un joueur les yeux fermés farm mieux que ça. Ta mère aurait honte.",
    ],
  },
  {
    id: 'high_cs',
    when: ({ me }) => me.csPerMin >= 8.5,
    lines: [
      "{csmin} cs/min, machine à farm. Ça change de ton CV.",
      "{csmin} cs/min. Au moins t'as pas raté les sbires, eux ils se défendaient pas.",
    ],
  },
  {
    id: 'blind',
    when: ({ me }) => me.visionPerMin < 0.5,
    lines: [
      "{vision} de vision. Tu jouais les yeux fermés ? Les wards c'est gratuit.",
      "Score de vision : {vision}. Même Lee Sin voit mieux que toi.",
      "{vision} de vision. T'es support ou t'es en train de jouer à cache-cache ?",
      "{vision} de vision. T'as passé la game dans le brouillard comme ta carrière LoL.",
    ],
  },
  {
    id: 'afk_farm',
    when: ({ me }) => me.kp < 0.3 && me.p.teamPosition !== 'TOP',
    lines: [
      "{kp}% de participation. T'étais où pendant les fights, au McDo ?",
      "{kp}% de KP. T'as regardé tes mates mourir depuis ta lane comme depuis un balcon.",
      "{kp}% de participation. T'aurais pu AFK, ça aurait rien changé. Enculé.",
    ],
  },
  {
    id: 'top_dmg',
    when: ({ me }) => me.topDamage,
    lines: [
      "Plus gros dégâts de la game ({dmg}). Au moins tu tapes.",
      "{dmg} dégâts, meilleur de la game. C'est le seul truc bien que t'aies fait.",
    ],
  },
  {
    id: 'zero_kill',
    when: ({ me }) => me.p.kills === 0 && me.p.teamPosition !== 'UTILITY',
    lines: [
      "0 kill. Pacifiste convaincu ?",
      "0 kill. T'as joué support sans le dire à personne.",
      "0 kill. Raté. Comme ta vie.",
    ],
  },
  {
    id: 'first_blood',
    when: ({ me }) => me.p.firstBloodKill,
    lines: [
      "First blood pour toi. C'est déjà ça.",
      "First blood. Et après ? {k}/{d}/{a}. T'as géré le début et raté le reste.",
    ],
  },
];

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// 4) LIVE GAME — annonce quand un joueur lance une ranked
// ---------------------------------------------------------------------------
export const LIVE_GAME = [
  '**{name}** vient de lancer une ranked — allez regarder ce bouffon se faire détruire.',
  '**{name}** est en jeu. Quelqu\'un prévient l\'équipe adverse qu\'ils ont gagné ?',
  'Les paris sont ouverts : **{name}** vient de lancer une ranked.',
  'Alerte rouge : **{name}** est en train d\'inting en direct.',
  '**{name}** pense qu\'il peut gagner. Adorable. Regardez la réalité le rattraper.',
  'Minute de silence pour les mates de **{name}**. Ils savent pas encore.',
  '**{name}** est en ranked. Les bookmakers donnent 20% de win.',
  '**{name}** a lancé une game. Ses ennemis viennent de récupérer du LP gratuit.',
  'Oh non. **{name}** est en jeu. Ses mates vont tellement souffrir.',
  'Signal faible : **{name}** vient d\'entrer en ranked. Courage aux 4 autres.',
];

// ---------------------------------------------------------------------------
// Tirage au sort (en évitant de répéter la dernière phrase de chaque catégorie)
// ---------------------------------------------------------------------------
const lastPicked = new Map();
export function pick(key, lines) {
  if (!lines?.length) return null;
  const prev = lastPicked.get(key);
  const pool = lines.length > 1 ? lines.filter((l) => l !== prev) : lines;
  const line = pool[Math.floor(Math.random() * pool.length)];
  lastPicked.set(key, line);
  return line;
}

export function fill(line, sit) {
  if (!line) return line;
  const { me } = sit;
  const vars = {
    name: me.p.riotIdGameName ?? me.p.summonerName,
    champ: me.p.championName,
    k: me.p.kills,
    d: me.p.deaths,
    a: me.p.assists,
    score: me.score.toFixed(1),
    cs: me.cs,
    csmin: me.csPerMin.toFixed(1),
    vision: me.p.visionScore,
    kp: Math.round(me.kp * 100),
    dmg: me.p.totalDamageDealtToChampions.toLocaleString('fr-FR'),
  };
  return line.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
}

/** Choisit les 3 phrases (perso, équipe, bonus éventuel) pour une situation donnée. */
export function buildVerdict(sit) {
  const tier = tierOf(sit.me.score);
  const res = sit.win ? 'win' : 'loss';
  const personal = fill(pick(`p:${tier}:${res}`, PERSONAL[tier][res]), sit);
  const cat = teamCategory(sit);
  const team = fill(pick(`t:${cat}`, TEAM[cat]), sit);
  const specials = SPECIALS.filter((s) => s.when(sit));
  let bonus = null;
  if (specials.length) {
    const s = specials[Math.floor(Math.random() * specials.length)];
    bonus = fill(pick(`s:${s.id}`, s.lines), sit);
  }
  return { tier, teamCategory: cat, personal, team, bonus };
}
