# ZSEiI Canteen Menu Discord Bot

Discord bot that fetches and displays the school canteen menu from ZSEiI Sosnowiec.

## Setup

### 1. Create a Discord Bot

1. Go to [Discord Developer Portal](https://discord.com/developers/applications)
2. Click "New Application" and give it a name
3. Go to "Bot" section and click "Add Bot"
4. Enable these Privileged Gateway Intents:
   - MESSAGE CONTENT INTENT
5. Copy the bot token

### 2. Configure the Bot

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and add your Discord bot token:
   ```
   DISCORD_TOKEN=your_bot_token_here
   ```

### 3. Install Dependencies

```bash
npm install
```

### 4. Run the Bot

```bash
npm start
```

### 5. Invite the Bot to Your Server

When the bot starts, it will print an invite URL in the console. Use that URL to add the bot to your server.

## Commands

| Command | Description |
|---------|-------------|
| `!menu` / `!kantyna` / `!obiad` | Show today's menu |
| `!tydzien` / `!week` | Show the full week menu |
| `!menu <day>` | Show menu for a specific day (e.g., `!menu wtorek`) |
| `!help` / `!pomoc` | Show help message |

## Features

- Scrapes the menu from https://zse.edu.pl/kantyna/
- Displays soup, main dishes, and sides
- Shows prices for different categories (school, student, guest)
- Shows canteen opening hours
- Supports viewing menu for specific days

## Menu Source

The menu is scraped from the official ZSEiI website: https://zse.edu.pl/kantyna/
