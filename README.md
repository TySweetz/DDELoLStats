# DPM Ragebait Bot 🐐💀

Bot Discord qui poste un résumé après chaque **ranked (Solo/Duo + Flex, EUW)** des joueurs inscrits :
toutes les stats, un score /10, le classement des 10 joueurs, et un petit mot bien sale, choisi au hasard
**en fonction de la perf** (perso + situation de la team).

## Commandes

| Commande | Qui | Effet |
|---|---|---|
| `/setchannel salon:#lol` | admin (Gérer le serveur) | Salon où les résumés sont postés |
| `/link riot_id:Pseudo#EUW` | tout le monde | Relie ton compte LoL |
| `/unlink` | tout le monde | Arrête le suivi |
| `/joueurs` | tout le monde | Liste les joueurs suivis |
| `/last [joueur]` | tout le monde | Résumé de la dernière ranked |

## 1. Créer le bot Discord

1. https://discord.com/developers/applications → **New Application**.
2. Onglet **Bot** → **Reset Token** → copie le token (`DISCORD_TOKEN`).
3. Onglet **OAuth2 → URL Generator** : scopes `bot` + `applications.commands`,
   permissions `Send Messages`, `Embed Links`, `View Channels`. Ouvre l'URL générée pour inviter le bot.

## 2. Clé Riot

https://developer.riotgames.com → connecte-toi → copie la clé (`RIOT_API_KEY`).
⚠️ La clé *Development* expire toutes les **24 h**. Pour un bot 24/7, fais une demande de
**Personal API Key** (« Register Product » → Personal), gratuite et sans expiration.

## 3. Lancer en local (pour tester)

```bash
cp .env.example .env      # puis remplis DISCORD_TOKEN et RIOT_API_KEY
npm install
npm run demo              # aperçu hors ligne des scores et des phrases
npm start
```

## 4. Héberger 24/7 (Railway)

1. Mets le dossier sur un repo GitHub (privé). `.env` est ignoré, il ne part pas.
2. https://railway.app → **New Project → Deploy from GitHub repo** (le `Dockerfile` est détecté).
3. **Variables** : `DISCORD_TOKEN`, `RIOT_API_KEY`, `DATA_DIR=/data`.
4. **Add Volume** monté sur `/data` (sinon les inscriptions sont perdues à chaque redéploiement).

N'importe quel VPS marche aussi : `docker build -t dpm-bot . && docker run -d --env-file .env -v dpm-data:/data dpm-bot`.

## Personnaliser les phrases

Tout est dans [`src/phrases.js`](src/phrases.js), rangé par situation :

- `PERSONAL` : selon ton score (`catastrophe` < 3, `nul` < 5, `moyen` < 6.5, `bon` < 8, `goat` ≥ 8), en victoire ou en défaite.
- `TEAM` : `solo_carry_loss` (t'avais pas d'équipe), `worst_loss` (le plus guez), `team_gap_loss`, `carried_win`, `mvp_win`…
- `SPECIALS` : piques bonus sur une stat (10+ morts, vision nulle, penta, 0 kill…).

Variables utilisables : `{name} {champ} {k} {d} {a} {score} {cs} {csmin} {vision} {kp} {dmg}`.

## Le score /10

DPM.LOL n'a pas d'API publique : comme lui, le bot utilise directement l'API Riot (match-v5).
Le score est calculé dans `src/score.js` à partir des stats de la game (KDA, KP, part des dégâts,
farm, or, vision, objectifs, morts, CC…), pondérées selon le rôle et comparées aux 10 joueurs.
Pour ajuster, modifie les poids `ROLE_WEIGHTS` dans `src/score.js`, ou les seuils des paliers
(`tierOf()` dans `src/phrases.js`) pour rendre les phrases plus ou moins sévères. Le titre du résumé renvoie vers le profil dpm.lol du joueur.

## Dev sur un autre PC

```bash
git clone https://github.com/TySweetz/DDELoLStats.git
cd DDELoLStats
npm install
cp .env.example .env      # remets DISCORD_TOKEN et RIOT_API_KEY (le .env n'est jamais sur GitHub)
npm run demo
```

Ensuite : `git pull` avant de coder, `git add . && git commit -m "..." && git push` après.
