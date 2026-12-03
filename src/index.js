import 'dotenv/config';
import { Client, Events, GatewayIntentBits } from 'discord.js';
import * as store from './store.js';
import { definitions, handle } from './commands.js';
import { startPoller } from './poller.js';

for (const key of ['DISCORD_TOKEN', 'RIOT_API_KEY']) {
  if (!process.env[key]) {
    console.error(`Variable d'environnement manquante : ${key} (voir .env.example)`);
    process.exit(1);
  }
}

store.load();

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, async (c) => {
  console.log(`Connecté en tant que ${c.user.tag}`);
  // Commandes enregistrées par serveur : disponibles immédiatement
  for (const guild of c.guilds.cache.values()) {
    await guild.commands.set(definitions).catch((e) => console.error(`[commands] ${guild.name}:`, e.message));
  }
  startPoller(client);
});

client.on(Events.GuildCreate, (guild) => guild.commands.set(definitions).catch(() => {}));

client.on(Events.InteractionCreate, async (interaction) => {
  if (!interaction.isChatInputCommand() || !interaction.inGuild()) return;
  try {
    await handle(interaction);
  } catch (err) {
    console.error('[interaction]', err);
    const reply = { content: '❌ Oups, une erreur est survenue.' };
    if (interaction.deferred || interaction.replied) interaction.editReply(reply).catch(() => {});
    else interaction.reply(reply).catch(() => {});
  }
});

client.login(process.env.DISCORD_TOKEN);
