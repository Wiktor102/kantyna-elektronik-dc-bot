require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const axios = require('axios');
const cheerio = require('cheerio');

const MENU_URL = 'https://zse.edu.pl/kantyna/';

const DAYS_PL = ['niedziela', 'poniedzialek', 'wtorek', 'sroda', 'czwartek', 'piatek', 'sobota'];
const DAYS_PL_DISPLAY = ['Niedziela', 'Poniedzialek', 'Wtorek', 'Sroda', 'Czwartek', 'Piatek', 'Sobota'];

/**
 * Scrape the canteen menu from the school website
 * @returns {Promise<Object>} Menu data organized by day
 */
async function scrapeMenu() {
    try {
        const response = await axios.get(MENU_URL, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });

        const $ = cheerio.load(response.data);
        const menu = {
            weekRange: '',
            days: {}
        };

        // Extract week range from the header
        const headerText = $('td.xl1022576').text();
        const weekMatch = headerText.match(/od dnia ([\d.]+) do dnia ([\d.]+\d+r?\.?)/i);
        if (weekMatch) {
            menu.weekRange = `${weekMatch[1]} - ${weekMatch[2]}`;
        }

        // Find the table with the menu
        const table = $('table').first();
        const rows = table.find('tr');

        // Parse the menu structure
        // The table has a specific structure:
        // Row with days: poniedzialek, wtorek, sroda
        // Then menu items for those days
        // Then another row: czwartek, piatek, sobota
        // Then menu items for those days

        let currentDays = [];
        let menuItems = {};
        let isCollectingItems = false;

        rows.each((index, row) => {
            const cells = $(row).find('td');
            const rowText = $(row).text().trim().toLowerCase();

            // Check if this is a day header row
            if (rowText.includes('poniedzialek') || rowText.includes('czwartek')) {
                // Save previous items if any
                if (currentDays.length > 0 && Object.keys(menuItems).length > 0) {
                    currentDays.forEach(day => {
                        if (menuItems[day]) {
                            menu.days[day] = menuItems[day];
                        }
                    });
                }

                // Start new collection
                currentDays = [];
                menuItems = {};
                isCollectingItems = true;

                cells.each((i, cell) => {
                    const text = $(cell).text().trim().toLowerCase();
                    if (text.includes('poniedzialek')) currentDays.push('poniedzialek');
                    if (text.includes('wtorek')) currentDays.push('wtorek');
                    if (text.includes('sroda') || text.includes('środa')) currentDays.push('sroda');
                    if (text.includes('czwartek')) currentDays.push('czwartek');
                    if (text.includes('piatek') || text.includes('piątek')) currentDays.push('piatek');
                    if (text.includes('sobota')) currentDays.push('sobota');
                });

                currentDays.forEach(day => {
                    menuItems[day] = [];
                });
            } else if (isCollectingItems && currentDays.length > 0) {
                // Collect menu items for each day
                cells.each((i, cell) => {
                    if (i < currentDays.length) {
                        const text = $(cell).text().trim();
                        if (text && text !== ' ' && !text.includes('ceny obiadów') && 
                            !text.includes('KANTYNA') && !text.includes('CZYNNA') &&
                            !text.includes('NIECZYNNE') && !text.includes('zł') &&
                            !text.includes('Obiady wydajemy')) {
                            const day = currentDays[i];
                            if (menuItems[day] && text.length > 1) {
                                menuItems[day].push(text);
                            }
                        }
                    }
                });
            }
        });

        // Save the last collected items
        if (currentDays.length > 0 && Object.keys(menuItems).length > 0) {
            currentDays.forEach(day => {
                if (menuItems[day]) {
                    menu.days[day] = menuItems[day];
                }
            });
        }

        // Clean up menu items - remove duplicates and empty entries
        Object.keys(menu.days).forEach(day => {
            menu.days[day] = menu.days[day]
                .filter(item => item && item.trim().length > 1)
                .filter((item, index, self) => self.indexOf(item) === index);
        });

        return menu;
    } catch (error) {
        console.error('Error scraping menu:', error);
        throw error;
    }
}

/**
 * Format menu items for display
 * @param {Array} items - Array of menu items
 * @returns {string} Formatted menu string
 */
function formatMenuItems(items) {
    if (!items || items.length === 0) {
        return 'Brak danych';
    }

    // Group items: first is usually soup, then main dishes, then sides
    let formatted = [];
    let soup = null;
    let mainDishes = [];
    let sides = [];

    items.forEach(item => {
        const lower = item.toLowerCase();
        if (lower.includes('rosół') || lower.includes('pomidorowa') || lower.includes('barszcz') ||
            lower.includes('fasolowa') || lower.includes('zalewajka') || lower.includes('żurek') ||
            lower.includes('ogórkowa') || lower.includes('jarzynowa') || lower.includes('grochowa') ||
            lower.includes('z ryżem') || lower.includes('z makaronem') || lower.includes('z ziemniakami')) {
            if (!soup) soup = item;
        } else if (lower.includes('surówka') || lower.includes('ziemniaki') || lower.includes('kompot') ||
                   lower.includes('kasza') || lower.includes('ryż')) {
            sides.push(item);
        } else {
            mainDishes.push(item);
        }
    });

    if (soup) {
        formatted.push(`**Zupa:** ${soup}`);
    }

    if (mainDishes.length > 0) {
        formatted.push(`**Dania glowne:**`);
        mainDishes.forEach(dish => {
            formatted.push(`  - ${dish}`);
        });
    }

    if (sides.length > 0) {
        formatted.push(`**Dodatki:** ${sides.join(', ')}`);
    }

    return formatted.join('\n') || 'Brak danych';
}

/**
 * Get today's day name in Polish (ASCII)
 * @returns {string} Day name
 */
function getTodayName() {
    const dayIndex = new Date().getDay();
    return DAYS_PL[dayIndex];
}

/**
 * Get today's day display name
 * @returns {string} Day display name
 */
function getTodayDisplayName() {
    const dayIndex = new Date().getDay();
    return DAYS_PL_DISPLAY[dayIndex];
}

/**
 * Create a Discord embed for the menu
 * @param {Object} menu - Menu data
 * @param {string|null} specificDay - Specific day to show, or null for today
 * @returns {EmbedBuilder} Discord embed
 */
function createMenuEmbed(menu, specificDay = null) {
    const embed = new EmbedBuilder()
        .setColor(0x4CAF50)
        .setTitle('Menu Kantyny ZSEiI')
        .setURL(MENU_URL)
        .setTimestamp()
        .setFooter({ text: 'Kantyna ZSEiI Sosnowiec' });

    if (menu.weekRange) {
        embed.setDescription(`Tydzien: ${menu.weekRange}`);
    }

    const dayToShow = specificDay || getTodayName();
    const dayDisplay = specificDay 
        ? DAYS_PL_DISPLAY[DAYS_PL.indexOf(specificDay)]
        : getTodayDisplayName();

    if (dayToShow === 'niedziela' || dayToShow === 'sobota') {
        embed.addFields({
            name: dayDisplay,
            value: 'Kantyna jest nieczynna w weekendy.',
            inline: false
        });
    } else if (menu.days[dayToShow]) {
        const menuText = formatMenuItems(menu.days[dayToShow]);
        embed.addFields({
            name: `Menu na ${dayDisplay}`,
            value: menuText,
            inline: false
        });
    } else {
        embed.addFields({
            name: dayDisplay,
            value: 'Brak danych dla tego dnia.',
            inline: false
        });
    }

    // Add price info
    embed.addFields({
        name: 'Ceny',
        value: '**Szkolne:** II danie 18,50zl | Obiad 20,00zl\n**Studenckie:** II danie 25,00zl | Obiad 27,00zl\n**Goscinne:** II danie 26,00zl | Obiad 29,00zl',
        inline: false
    });

    embed.addFields({
        name: 'Godziny otwarcia',
        value: 'Poniedzialek - Piatek: 12:00 - 16:00',
        inline: false
    });

    return embed;
}

/**
 * Create embed for the full week menu
 * @param {Object} menu - Menu data
 * @returns {EmbedBuilder} Discord embed
 */
function createWeekMenuEmbed(menu) {
    const embed = new EmbedBuilder()
        .setColor(0x2196F3)
        .setTitle('Menu Tygodniowe Kantyny ZSEiI')
        .setURL(MENU_URL)
        .setTimestamp()
        .setFooter({ text: 'Kantyna ZSEiI Sosnowiec' });

    if (menu.weekRange) {
        embed.setDescription(`Tydzien: ${menu.weekRange}`);
    }

    const weekDays = ['poniedzialek', 'wtorek', 'sroda', 'czwartek', 'piatek'];
    const weekDaysDisplay = ['Poniedzialek', 'Wtorek', 'Sroda', 'Czwartek', 'Piatek'];

    weekDays.forEach((day, index) => {
        if (menu.days[day]) {
            const items = menu.days[day];
            // Shorter format for week view
            const shortFormat = items.slice(0, 4).join(', ') || 'Brak danych';
            embed.addFields({
                name: weekDaysDisplay[index],
                value: shortFormat.substring(0, 1024), // Discord field limit
                inline: false
            });
        } else {
            embed.addFields({
                name: weekDaysDisplay[index],
                value: 'Brak danych',
                inline: false
            });
        }
    });

    return embed;
}

// Create Discord client
const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent
    ]
});

client.once('ready', () => {
    console.log(`Bot is ready! Logged in as ${client.user.tag}`);
    console.log(`Invite URL: https://discord.com/api/oauth2/authorize?client_id=${client.user.id}&permissions=2048&scope=bot`);
});

client.on('messageCreate', async (message) => {
    // Ignore bot messages
    if (message.author.bot) return;

    const content = message.content.toLowerCase().trim();

    // Command: !menu or !kantyna - show today's menu
    if (content === '!menu' || content === '!kantyna' || content === '!obiad') {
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

    // Command: !tydzien or !week - show full week menu
    if (content === '!tydzien' || content === '!week' || content === '!menutydzien') {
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

    // Command: !menu <day> - show menu for specific day
    const dayCommands = {
        '!menu poniedzialek': 'poniedzialek',
        '!menu wtorek': 'wtorek',
        '!menu sroda': 'sroda',
        '!menu środa': 'sroda',
        '!menu czwartek': 'czwartek',
        '!menu piatek': 'piatek',
        '!menu piątek': 'piatek'
    };

    for (const [cmd, day] of Object.entries(dayCommands)) {
        if (content === cmd) {
            try {
                await message.channel.send('Pobieram menu...');
                const menu = await scrapeMenu();
                const embed = createMenuEmbed(menu, day);
                await message.channel.send({ embeds: [embed] });
            } catch (error) {
                console.error('Error fetching menu:', error);
                await message.channel.send('Nie udalo sie pobrac menu. Sprobuj ponownie pozniej.');
            }
            break;
        }
    }

    // Command: !help or !pomoc - show help
    if (content === '!help' || content === '!pomoc') {
        const helpEmbed = new EmbedBuilder()
            .setColor(0xFF9800)
            .setTitle('Pomoc - Bot Kantyny ZSEiI')
            .setDescription('Dostepne komendy:')
            .addFields(
                { name: '!menu / !kantyna / !obiad', value: 'Wyswietla menu na dzisiejszy dzien', inline: false },
                { name: '!tydzien / !week', value: 'Wyswietla menu na caly tydzien', inline: false },
                { name: '!menu <dzien>', value: 'Wyswietla menu na wybrany dzien (np. !menu wtorek)', inline: false },
                { name: '!help / !pomoc', value: 'Wyswietla te wiadomosc pomocy', inline: false }
            )
            .setFooter({ text: 'Kantyna ZSEiI Sosnowiec' });

        await message.channel.send({ embeds: [helpEmbed] });
    }
});

// Login to Discord
const token = process.env.DISCORD_TOKEN;
if (!token) {
    console.error('Error: DISCORD_TOKEN not found in environment variables!');
    console.log('Please create a .env file with your Discord bot token:');
    console.log('DISCORD_TOKEN=your_bot_token_here');
    process.exit(1);
}

client.login(token);
