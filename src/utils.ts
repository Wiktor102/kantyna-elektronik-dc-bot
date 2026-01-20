import { DAYS_PL, DAYS_PL_DISPLAY } from './constants';

/**
 * Format menu items for display
 * @param items - Array of menu items
 * @returns Formatted menu string
 */
export function formatMenuItems(items: string[]): string {
    if (!items || items.length === 0) {
        return 'Brak danych';
    }

    // Group items: first is usually soup, then main dishes, then sides
    const formatted: string[] = [];
    let soup: string | null = null;
    const mainDishes: string[] = [];
    const sides: string[] = [];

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
 * @returns Day name
 */
export function getTodayName(): string {
    const dayIndex = new Date().getDay();
    return DAYS_PL[dayIndex];
}

/**
 * Get today's day display name
 * @returns Day display name
 */
export function getTodayDisplayName(): string {
    const dayIndex = new Date().getDay();
    return DAYS_PL_DISPLAY[dayIndex];
}
