export interface Menu {
    weekRange: string;
    days: Record<string, string[]>;
}

export interface DayCommands {
    [command: string]: string;
}
