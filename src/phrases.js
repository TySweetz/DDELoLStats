// Phrases ragebait. Variables dispo : {name} {champ} {k} {d} {a} {score} {cs} {csmin} {vision} {kp} {dmg}
// Les phrases sont rangées par situation pour rester cohérentes avec la perf réelle.

// ---------------------------------------------------------------------------
// 1) VERDICT PERSO — selon le score /10 du joueur (et victoire/défaite)
// ---------------------------------------------------------------------------
export const PERSONAL = {
  // score < 3
  catastrophe: {
    win: [
      "T'as gagné avec {score}/10. Tes mates t'ont traîné comme une merde collée à leur semelle.",
      "Victoire. T'as rien fait de tes deux mains inutiles. Tes mates t'ont porté comme un cadavre puant.",
      "T'as joué comme une chiasse liquide et t'as gagné. {score}/10, va dire merci à tes mates à genoux.",
      "T'as servi à rien. Zéro. Une place vide aurait fait pareil. {score}/10.",
      "T'es un parasite puant sur ce compte LoL. {score}/10, victoire malgré ton existence.",
      "T'as contribué autant qu'une vesse dans un ascenseur. {score}/10.",
      "Tes 4 mates ont ramé dans ta merde toute la game. T'as eu de la chance qu'ils soient là.",
      "T'as joué avec les doigts dans le cul et t'as quand même gagné. {score}/10, t'as rien mérité.",
      "Victoire volée. {score}/10. Rends les LP à tes mates, t'as rien foutu.",
      "T'es le genre de joueur qui fait pisser ses mates de honte rien qu'en existant. {score}/10.",
    ],
    loss: [
      "T'es nul à chier. Pas juste mauvais — vraiment nul à chier. {score}/10, désinstalle.",
      "{d} morts. T'as été la putain de l'équipe adverse toute la game.",
      "Espèce de déchet ambulant. {score}/10, même ta mère aurait honte de ce KDA.",
      "T'as joué comme une bite molle. {k}/{d}/{a} sur {champ}, c'est une honte.",
      "T'as été un sac à merde ambulant. {d} morts, t'as nourri l'ennemi comme un distributeur.",
      "{score}/10. T'es une honte à l'espèce humaine.",
      "Même un singe avec des gants de boxe joue mieux que toi. {score}/10.",
      "T'as joué comme si t'avais la tête dans le cul et les yeux cousus. {score}/10.",
      "{k}/{d}/{a}. C'est quoi ce bilan de merde ? C'est une blague ou t'as vraiment essayé ?",
      "T'as fourni un travail de merde dans une game déjà de merde. {score}/10.",
      "Le pire joueur de la game, c'était toi. Et de très loin. {score}/10.",
      "T'as été inutile comme un trou du cul sans merde. {d} morts, le report s'écrit tout seul.",
      "{d} morts. T'es une prostituée pour l'équipe adverse, t'arrêtes pas de leur donner du gold.",
      "T'es la raison pour laquelle certains joueurs désinstallent. {score}/10, enculé.",
      "Honte à toi et tes descendants. {k}/{d}/{a} c'est criminel.",
      "Fils de pute.",
      "Sale merde. {score}/10.",
      "Couillon.",
      "T'es un gros gay. {d} morts.",
      "Sale gros con.",
      "Bouffon.",
      "Pauvre merde. {score}/10.",
      "Nul.",
      "Raté.",
    ],
  },
  // 3 <= score < 5
  nul: {
    win: [
      "T'as gagné en puant la merde. {score}/10, tes mates t'ont traîné jusqu'à la victoire.",
      "Victoire de parasite. {score}/10, t'as rien fait de tes petites mains inutiles.",
      "Tes mates ont porté ton corps puant jusqu'à la nexus. T'es une loque. {score}/10.",
      "T'as joué comme une bite. {score}/10, victoire malgré toi.",
      "T'es un parasite de {score}/10 qui a eu le cul bordé de nouilles.",
      "Victoire volée. T'aurais dû perdre. T'as joué comme de la merde.",
      "T'as autant contribué qu'une chaussette trouée. {score}/10.",
      "T'as survécu à la game, t'as pas joué. Y'a une différence. {score}/10.",
    ],
    loss: [
      "T'as joué comme une vieille chaussette mouillée. {score}/10.",
      "{k}/{d}/{a} sur {champ}. C'est ton main ou t'as joué avec le coude ?",
      "T'es nul et ça se voit. {score}/10, même ton {champ} a honte de toi.",
      "T'as joué comme si t'avais la tête dans le cul. {k}/{d}/{a}.",
      "T'étais là. C'est le seul truc. Et même ça c'était de trop.",
      "T'as été inutile comme un pet silencieux dans une réunion. {score}/10.",
      "Dans 10 ans t'auras toujours cet elo de merde. Accepte-le.",
      "T'es hardstuck et c'est entièrement de ta faute, connard.",
      "T'as joué comme une chiasse. {score}/10, retourne te coucher.",
      "Le seul truc que t'arrives à carry c'est la déception de tes mates. {score}/10.",
      "T'as pas été catastrophique, juste profondément inutile. {score}/10.",
      "Si t'avais AFK, le résultat aurait été strictement identique. {score}/10.",
      "Sale gay.",
      "Boulet.",
      "Inutile.",
      "Gros nul.",
      "Couillon. {score}/10.",
    ],
  },
  // 5 <= score < 6.5
  moyen: {
    win: [
      "{score}/10. Moyen comme un pet foireux, mais bon t'as gagné.",
      "T'as fait le minimum syndical de merde. {score}/10, fonctionnaire de la Faille.",
      "Victoire honnête pour un joueur médiocre. {score}/10.",
      "Ni une bite ni une chatte. {score}/10, le juste milieu du nul.",
      "T'as joué correctement pour une fois dans ta vie de merde. Profite.",
      "Perf de mec qui se gratte les couilles en regardant ses mates jouer. {score}/10.",
      "T'as pas puéé la merde cette game. C'est tout ce qu'on peut dire. {score}/10.",
    ],
    loss: [
      "{score}/10. Moyen comme ta vie, moyen comme ta tronche.",
      "T'as joué une game de merde correcte. Ça suffit pas.",
      "Perf de mec qui regarde son écran une fois toutes les 5 minutes en se grattant les couilles.",
      "T'as pas coulé mais t'as pas nagé. T'as flotté comme une merde. {score}/10.",
      "T'as pas été catastrophique, juste inutile. C'est presque pire. {score}/10.",
      "Bof. T'as joué bof. Dans une game de merde. {score}/10.",
      "T'as puéé ni la merde ni la gloire. T'as juste existé mollement. {score}/10.",
      "Une perf aussi terne que ta personnalité. {score}/10.",
      "Bouffon. {score}/10.",
      "Gros déchet.",
    ],
  },
  // 6.5 <= score < 8
  bon: {
    win: [
      "{score}/10. Pour une fois t'as pas joué comme une bite. Profite-en.",
      "Belle game. Qui t'a joué le compte, sérieusement ?",
      "{k}/{d}/{a}. C'est propre. T'es sûr que c'est toi ?",
      "T'as bien joué. Ça arrive une fois par an, savoure.",
      "T'as presque joué comme quelqu'un qui sait ce qu'il fait. {score}/10.",
      "{score}/10. T'as arrêté d'être une bite le temps d'une game.",
      "Victoire méritée. {score}/10. Reste pas trop fier, t'es encore une merde la plupart du temps.",
    ],
    loss: [
      "{score}/10 et défaite. T'as bien joué mais ta team c'était de la merde en boîte.",
      "Bonne perf dans un naufrage de merde. Tant pis pour toi.",
      "T'as bien joué. Ça sert à rien mais au moins t'as pas joué comme une bite.",
      "{k}/{d}/{a}, c'est clean. Dommage que tes mates soient des inutiles puants.",
      "T'as fait ta part, le reste c'était de la merde ambulante. {score}/10.",
      "T'as joué correctement. Tes mates ont tout mis à la poubelle. {score}/10.",
    ],
  },
  // score >= 8
  goat: {
    win: [
      "{score}/10. T'es le GOAT et tout le monde peut aller se faire foutre.",
      "Faker a pris des notes. {k}/{d}/{a} sur {champ}, c'est pornographique.",
      "T'as humilié tout le monde comme des merdes sous ta semelle. {score}/10.",
      "Les ennemis ont pleuré. Leurs mères aussi. {score}/10.",
      "Masterclass de {champ}. T'as joué comme un dieu parmi des sous-merdes.",
      "Riot va te ban tellement t'as été fort. {score}/10.",
      "T'as pas joué, t'as œuvré. {score}/10. Les autres peuvent aller se rhabiller.",
      "{k}/{d}/{a}. C'est quoi ce niveau ? T'as volé le compte de quelqu'un ou quoi ?",
    ],
    loss: [
      "{score}/10 et défaite. T'as été le GOAT entouré de bouses fumantes.",
      "T'as joué comme un dieu dans une team de déchets puants. Rien à faire.",
      "{k}/{d}/{a} et perdre quand même ? Tes mates sont vraiment des sous-merdes.",
      "1v9 raté de peu. Tes mates t'ont vendu comme des chiens.",
      "T'as tout donné. Tes mates ont tout raté. C'est la vie de merde. {score}/10.",
      "Perf de dieu, team de merde fumante. Le résumé de ta soirée. {score}/10.",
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
    lines: [
      "PENTAKILL. C'était sûrement des Bronzes mais PENTAKILL quand même.",
      "PENTAKILL sur {champ}. Les ennemis vont désinstaller ce soir.",
    ],
  },
  {
    id: 'feeder',
    when: ({ me }) => me.p.deaths >= 10,
    lines: [
      "{d} morts. T'as été la putain de l'équipe adverse, t'arrêtes pas de leur sucer le gold.",
      "{d} morts. T'as transformé ta lane en fast food. Menu complet, boisson comprise.",
      "{d} morts. T'as passé plus de temps à l'écran gris qu'à jouer. C'est du tourisme.",
      "{d} morts. L'adversaire devrait te payer un loyer tellement t'as nourri leur snowball.",
      "{d} morts. T'as joué comme si mourir c'était un objectif.",
    ],
  },
  {
    id: 'deathless',
    when: ({ me }) => me.p.deaths === 0 && me.p.kills + me.p.assists >= 5,
    lines: [
      "0 mort. T'as joué comme un dieu ou t'as jamais quitté ta base. On saura jamais.",
      "0 mort. Immortel ce soir. Profite, ça reviendra pas de sitôt.",
    ],
  },
  {
    id: 'low_cs',
    when: ({ me }) => me.p.teamPosition !== 'UTILITY' && me.p.teamPosition !== 'JUNGLE' && me.csPerMin < 5,
    lines: [
      "{csmin} cs/min. Les sbires ont survécu grâce à toi. T'es une honte.",
      "{cs} CS total. T'as laissé des centaines de sbires crever sans les toucher. C'est du gaspillage.",
      "{csmin} cs/min. Ta mère a honte. Ton {champ} a honte. Moi j'ai honte.",
      "{cs} CS. T'as joué laner en regardant les sbires passer comme des touristes.",
    ],
  },
  {
    id: 'high_cs',
    when: ({ me }) => me.csPerMin >= 8.5,
    lines: [
      "{csmin} cs/min. Machine à farm. Au moins t'as pas raté les sbires, eux ils résistaient pas.",
      "{csmin} cs/min. T'as farm comme un porc, c'est le seul truc bien dans cette game.",
    ],
  },
  {
    id: 'blind',
    when: ({ me }) => me.visionPerMin < 0.5,
    lines: [
      "{vision} de vision. T'as joué les yeux dans le cul ? Les wards c'est gratuit, connard.",
      "{vision} de vision. Même Lee Sin voit mieux que toi et il est aveugle.",
      "{vision} de vision. T'as traversé la game dans le brouillard complet. C'est nul à chier.",
      "{vision} score. T'as pas posé une seule putain de ward. Bravo l'inutile.",
    ],
  },
  {
    id: 'afk_farm',
    when: ({ me }) => me.kp < 0.3 && me.p.teamPosition !== 'TOP',
    lines: [
      "{kp}% de KP. T'étais où pendant les fights ? En train de te torcher ?",
      "{kp}% de participation. T'as regardé tes mates crever depuis ta lane comme depuis un balcon.",
      "{kp}% de KP. T'aurais pu AFK, ça aurait strictement rien changé.",
    ],
  },
  {
    id: 'top_dmg',
    when: ({ me }) => me.topDamage,
    lines: [
      "{dmg} dégâts, meilleur de la game. C'est le seul truc bien que t'aies fait ce soir.",
      "Plus gros dégâts : {dmg}. Au moins tu tapes. Le reste c'était de la merde.",
    ],
  },
  {
    id: 'zero_kill',
    when: ({ me }) => me.p.kills === 0 && me.p.teamPosition !== 'UTILITY',
    lines: [
      "0 kill. T'as joué support sans prévenir personne. Nul.",
      "0 kill sur {champ}. T'as passé la game à faire quoi exactement ?",
      "0 kill. Raté. Comme ta carrière LoL.",
    ],
  },
  {
    id: 'first_blood',
    when: ({ me }) => me.p.firstBloodKill,
    lines: [
      "First blood pour toi. Et après t'as joué comme une merde. {k}/{d}/{a}.",
      "First blood, et ensuite t'as tout gâché. Classique.",
    ],
  },
];

// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// 4) LIVE GAME — annonce quand un joueur lance une ranked
// ---------------------------------------------------------------------------
export const LIVE_GAME = [
  '**{name}** vient de lancer une ranked. Minute de silence pour ses mates.',
  '**{name}** est en jeu. L\'équipe adverse vient de récupérer du LP gratuit.',
  'Alerte : **{name}** est en train d\'inting en direct. Allez regarder ce carnage.',
  '**{name}** pense vraiment qu\'il peut gagner. Adorable. Regardez la réalité lui rentrer dedans.',
  '**{name}** en ranked. Les ennemis viennent de tirer le gros lot.',
  'Oh non. **{name}** est en game. Ses mates savent pas encore ce qui les attend.',
  '**{name}** vient de lancer une ranked. Courage aux 4 autres.',
  '**{name}** en ranked. Quelqu\'un prévient ses mates d\'aller chercher un psychologue ?',
  '**{name}** est en jeu. L\'équipe adverse va manger gratis ce soir.',
  'Signal faible : **{name}** vient d\'entrer en ranked. Résultat dans 30 min, les paris sont ouverts.',
];

// ---------------------------------------------------------------------------
// 5) DAILY RECAP — insulte pour le dernier du classement journalier
// ---------------------------------------------------------------------------
export const DAILY_LAST = [
  '💀 **{name}** finit dernier. T\'es une honte pour ta lignée et tout le monde le pense.',
  '💀 Dernier du classement : **{name}**. Ta famille est déçue. Tes ancêtres pleurent.',
  '💀 **{name}** ferme la marche. T\'as pas juste perdu des LP, t\'as perdu la dignité.',
  '💀 **{name}** dead last. Statistiquement impressionnant d\'être aussi nul.',
  '💀 **{name}** en dernière position. Ta mère aurait dû garder le reçu.',
  '💀 Le pire du jour c\'est **{name}**. Et de loin. C\'est presque un talent.',
  '💀 **{name}** : dernier, humilié, et sûrement en train de trouver une excuse de merde.',
  '💀 **{name}** ferme le classement. Comme dans la vie, t\'es toujours derrière tout le monde.',
  '💀 Dernier : **{name}**. Tes mates avaient déjà honte avant même que tu joues.',
  '💀 **{name}** finit en queue de peloton. Désinstalle et réfléchis à ta vie.',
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
