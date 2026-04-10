# Mineflayer Bot Farm

A multi-bot Minecraft bot system using mineflayer that spawns 100+ bots on a cracked server with automatic movement and logging.

## Features

- Spawn 100+ bots simultaneously
- Join cracked servers (no authentication required)
- Automatic bot movement with random directions
- Comprehensive logging to console/cmd
- Event tracking (login, spawn, disconnect, death, etc.)
- Status monitoring
- Graceful shutdown with Ctrl+C

## Installation

1. **Install Node.js** (v14 or higher)
   - Download from: https://nodejs.org/

2. **Install dependencies:**
   ```bash
   npm install
   ```

## Configuration

Edit the `CONFIG` object in `bot.js`:

```javascript
const CONFIG = {
  server: {
    host: 'localhost',        // Your server IP
    port: 25565,             // Server port
    username_prefix: 'Bot_'  // Bot names will be Bot_1, Bot_2, etc.
  },
  bot_count: 100,            // Number of bots to spawn
  spawn_delay: 500,          // Delay between spawning bots (milliseconds)
  movement: {
    enabled: true,           // Enable automatic movement
    update_interval: 5000    // How often bots move (milliseconds)
  }
};
```

## Usage

1. **Start the bot farm:**
   ```bash
   npm start
   ```
   Or:
   ```bash
   node bot.js
   ```

2. **Monitor the logs:**
   - The console will display real-time logs for all bot actions
   - Status updates every 30 seconds
   - Each event is timestamped

3. **Stop the bots:**
   - Press `Ctrl+C` to gracefully shut down all bots

## Log Events

- `[SPAWN]` - Bot creation initiated
- `[LOGIN]` - Bot logged into account
- `[SPAWN_OK]` - Bot spawned in the world
- `[MOVE]` - Bot movement event
- `[CHAT]` - Chat messages received
- `[DEATH]` - Bot died
- `[HEALTH]` - Health/food updates
- `[KICKED]` - Bot was kicked from server
- `[DISCONNECT]` - Bot disconnected
- `[ERROR]` - Error occurred
- `[STATUS]` - Periodic status check

## Examples

### Connect to a local server
```javascript
const CONFIG = {
  server: {
    host: '127.0.0.1',
    port: 25565,
    ...
  },
  bot_count: 50
};
```

### Connect to a remote server
```javascript
const CONFIG = {
  server: {
    host: 'myserver.com',
    port: 25565,
    ...
  },
  bot_count: 100
};
```

### Disable automatic movement
```javascript
const CONFIG = {
  ...
  movement: {
    enabled: false
  }
};
```

## Performance Tips

- Start with fewer bots (20-30) to test connectivity
- Gradually increase `bot_count` if your hardware can handle it
- Increase `spawn_delay` if you get timeout errors
- Decrease `spawn_delay` if you want faster spawning
- Server must allow online mode = false for cracked servers

## Troubleshooting

**Bots can't connect:**
- Make sure the server IP and port are correct
- Verify the server is running and accepting connections
- Check if the server requires authentication (online-mode=false in server.properties)

**Slow bot spawning:**
- Increase `spawn_delay` value
- Check your internet connection
- Your server might be rate-limiting connections

**Bots disconnect immediately:**
- Check server logs for Why bots were kicked
- Verify server has enough player slots
- Make sure server allows cracked accounts

## License

MIT
