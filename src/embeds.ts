import { EmbedBuilder } from 'discord.js';
import { Menu } from './types';
import { MENU_URL, DAYS_PL, DAYS_PL_DISPLAY, WEEK_DAYS, WEEK_DAYS_DISPLAY } from './constants';
import { formatMenuItems, getTodayName, getTodayDisplayName } from './utils';

/**
 * Create a Discord embed for the menu
 * @param menu - Menu data
 * @param specificDay - Specific day to show, or null for today
 * @returns Discord embed
 */
export function createMenuEmbed(menu: Menu, specificDay: string | null = null): EmbedBuilder {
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
        ? DAYS_PL_DISPLAY[DAYS_PL.indexOf(specificDay as typeof DAYS_PL[number])]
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
 * @param menu - Menu data
 * @returns Discord embed
 */
export function createWeekMenuEmbed(menu: Menu): EmbedBuilder {
    const embed = new EmbedBuilder()
        .setColor(0x2196F3)
        .setTitle('Menu Tygodniowe Kantyny ZSEiI')
        .setURL(MENU_URL)
        .setTimestamp()
        .setFooter({ text: 'Kantyna ZSEiI Sosnowiec' });

    if (menu.weekRange) {
        embed.setDescription(`Tydzien: ${menu.weekRange}`);
    }

    WEEK_DAYS.forEach((day, index) => {
        if (menu.days[day]) {
            const items = menu.days[day];
            // Shorter format for week view
            const shortFormat = items.slice(0, 4).join(', ') || 'Brak danych';
            embed.addFields({
                name: WEEK_DAYS_DISPLAY[index],
                value: shortFormat.substring(0, 1024), // Discord field limit
                inline: false
            });
        } else {
            embed.addFields({
                name: WEEK_DAYS_DISPLAY[index],
                value: 'Brak danych',
                inline: false
            });
        }
    });

    return embed;
}

/**
 * Create help embed
 * @returns Discord embed
 */
export function createHelpEmbed(): EmbedBuilder {
    return new EmbedBuilder()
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
}
