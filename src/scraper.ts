import axios from 'axios';
import * as cheerio from 'cheerio';
import { Menu } from './types';
import { MENU_URL } from './constants';

/**
 * Scrape the canteen menu from the school website
 * @returns Menu data organized by day
 */
export async function scrapeMenu(): Promise<Menu> {
    try {
        const response = await axios.get(MENU_URL, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
            }
        });

        const $ = cheerio.load(response.data);
        const menu: Menu = {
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

        let currentDays: string[] = [];
        let menuItems: Record<string, string[]> = {};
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
