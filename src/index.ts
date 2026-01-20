import 'dotenv/config';
import { Client, GatewayIntentBits } from 'discord.js';
import { handleMessage } from './commands';

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Bot is ready! Logged in as ${client.user?.tag}`);
    console.log(`Invite URL: https://discord.com/api/oauth2/authorize?client_id=${client.user?.id}&permissions=2048&scope=bot`);
});

client.on('messageCreate', handleMessage);

// Login to Discord
const token = process.env.DISCORD_TOKEN;
if (!token) {
    console.error('Error: DISCORD_TOKEN not found in environment variables!');
    console.log('Please create a .env file with your Discord bot token:');
    console.log('DISCORD_TOKEN=your_bot_token_here');
    process.exit(1);
}

client.login(token);
