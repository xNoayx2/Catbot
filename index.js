require('dotenv').config();
const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent] });

client.on('ready', () => {
  console.log(`${client.user.tag} est en ligne !`);
});

client.on('messageCreate', message => {
  if (message.content.toLowerCase() === 'salut') {
    message.reply('Salut ! 😺');
  }
});

client.login(process.env.DISCORD_TOKEN);
