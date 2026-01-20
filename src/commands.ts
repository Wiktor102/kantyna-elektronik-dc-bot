import { Message, TextChannel } from 'discord.js';
import { DayCommands } from './types';
import { scrapeMenu } from './scraper';
import { createMenuEmbed, createWeekMenuEmbed, createHelpEmbed } from './embeds';

const dayCommands: DayCommands = {
    '!menu poniedzialek': 'poniedzialek',
    '!menu wtorek': 'wtorek',
    '!menu sroda': 'sroda',
    '!menu środa': 'sroda',
    '!menu czwartek': 'czwartek',
    '!menu piatek': 'piatek',
    '!menu piątek': 'piatek'
};

/**
 * Check if channel is sendable
 */
function isSendableChannel(channel: Message['channel']): channel is TextChannel {
    return 'send' in channel;
}

/**
 * Handle the today's menu command
 */
async function handleTodayMenu(message: Message): Promise<void> {
    if (!isSendableChannel(message.channel)) return;
    
    try {
        await message.channel.send('Pobieram menu...');
        const menu = await scrapeMenu();
        const embed = createMenuEmbed(menu);
        await message.channel.send({ embeds: [embed] });
    } catch (error) {
        console.error('Error fetching menu:', error);
        await message.channel.send('Nie udalo sie pobrac menu. Sprobuj ponownie pozniej.');
    }
}

/**
 * Handle the week menu command
 */
async function handleWeekMenu(message: Message): Promise<void> {
    if (!isSendableChannel(message.channel)) return;
    
    try {
        await message.channel.send('Pobieram menu tygodniowe...');
        const menu = await scrapeMenu();
        const embed = createWeekMenuEmbed(menu);
        await message.channel.send({ embeds: [embed] });
    } catch (error) {
        console.error('Error fetching menu:', error);
        await message.channel.send('Nie udalo sie pobrac menu. Sprobuj ponownie pozniej.');
    }
}

/**
 * Handle menu for a specific day
 */
async function handleDayMenu(message: Message, day: string): Promise<void> {
    if (!isSendableChannel(message.channel)) return;
    
    try {
        await message.channel.send('Pobieram menu...');
        const menu = await scrapeMenu();
        const embed = createMenuEmbed(menu, day);
        await message.channel.send({ embeds: [embed] });
    } catch (error) {
        console.error('Error fetching menu:', error);
        await message.channel.send('Nie udalo sie pobrac menu. Sprobuj ponownie pozniej.');
    }
}

/**
 * Handle the help command
 */
async function handleHelp(message: Message): Promise<void> {
    if (!isSendableChannel(message.channel)) return;
    
    const helpEmbed = createHelpEmbed();
    await message.channel.send({ embeds: [helpEmbed] });
}

/**
 * Main message handler
 */
export async function handleMessage(message: Message): Promise<void> {
    // Ignore bot messages
    if (message.author.bot) return;

    const content = message.content.toLowerCase().trim();

    // Command: !menu or !kantyna - show today's menu
    if (content === '!menu' || content === '!kantyna' || content === '!obiad') {
        await handleTodayMenu(message);
        return;
    }

    // Command: !tydzien or !week - show full week menu
    if (content === '!tydzien' || content === '!week' || content === '!menutydzien') {
        await handleWeekMenu(message);
        return;
    }

    // Command: !menu <day> - show menu for specific day
    for (const [cmd, day] of Object.entries(dayCommands)) {
        if (content === cmd) {
            await handleDayMenu(message, day);
            return;
        }
    }

    // Command: !help or !pomoc - show help
    if (content === '!help' || content === '!pomoc') {
        await handleHelp(message);
        return;
    }
}
