// Stockage JSON tout simple (suffisant pour quelques dizaines de joueurs).
// Structure : { guilds: { [guildId]: { channelId, players: { [discordUserId]: Player } } } }
// Player = { puuid, gameName, tagLine, lastMatchId }
import fs from 'node:fs';
import path from 'node:path';

const DATA_DIR = process.env.DATA_DIR || './data';
const FILE = path.join(DATA_DIR, 'players.json');

let state = { guilds: {} };

export function load() {
  fs.mkdirSync(DATA_DIR, { recursive: true });
  if (fs.existsSync(FILE)) state = JSON.parse(fs.readFileSync(FILE, 'utf8'));
  return state;
}

export function save() {
  const tmp = `${FILE}.tmp`;
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2));
  fs.renameSync(tmp, FILE);
}

export function guild(guildId) {
  state.guilds[guildId] ??= { channelId: null, players: {} };
  return state.guilds[guildId];
}

export function allGuilds() {
  return Object.entries(state.guilds);
}
