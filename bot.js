const mineflayer = require('mineflayer');

// Configuration
const CONFIG = {
  server: {
    host: 'poiuyggtrewqasdfghj.aternos.me', // Change this to your server IP
    port: 31749,
    username_prefix: 'Bot_' // Bot usernames will be Bot_1, Bot_2, etc.
  },
  bot_count: 100, // Number of bots to spawn
  spawn_delay: 5000, // Delay between spawning each bot (ms) - IMPORTANT: increase if throttled
  reconnect_delay: 10000, // Initial delay before reconnecting (ms)
  max_reconnect_attempts: 5, // Max reconnection attempts per bot
  movement: {
    enabled: true,
    update_interval: 5000 // Movement update interval (ms)
  }
};

let bots = [];
let bot_count = 0;

class BotManager {
  constructor(config) {
    this.config = config;
    this.bots = [];
    this.log('BotManager initialized with config:', config);
  }

  log(...args) {
    const timestamp = new Date().toLocaleTimeString();
    console.log(`[${timestamp}]`, ...args);
  }

  createBot(index, attempt = 1) {
    return new Promise((resolve, reject) => {
      const username = `${this.config.server.username_prefix}${index}`;

      this.log(`[SPAWN] Creating bot #${index} with username: ${username}${attempt > 1 ? ` (attempt ${attempt})` : ''}`);

      const bot = mineflayer.createBot({
        host: this.config.server.host,
        port: this.config.server.port,
        username: username,
        version: '1.21.2',  // Matches server version 26.1.2
        hideErrors: false
      });

      bot.on('login', () => {
        this.log(`[LOGIN] Bot ${username} successfully logged in`);
      });

      bot.on('spawn', () => {
        this.log(`[SPAWN_OK] Bot ${username} spawned at coordinates: ${Math.round(bot.entity.position.x)}, ${Math.round(bot.entity.position.y)}, ${Math.round(bot.entity.position.z)}`);

        if (this.config.movement.enabled) {
          this.setupMovement(bot, username);
        }
      });

      bot.on('kicked', (reason) => {
        this.log(`[KICKED] Bot ${username} was kicked: ${reason}`);

        // Handle throttle kicks specially
        if (reason && reason.includes('throttled')) {
          if (attempt < this.config.max_reconnect_attempts) {
            const delay = this.config.reconnect_delay * Math.pow(2, attempt - 1);
            this.log(`[THROTTLE] Bot ${username} will retry in ${Math.round(delay / 1000)}s (attempt ${attempt}/${this.config.max_reconnect_attempts})`);

            setTimeout(() => {
              // Remove the failed bot from the array
              this.bots = this.bots.filter(b => b !== bot);
              this.createBot(index, attempt + 1).then(resolve).catch(reject);
            }, delay);
            return;
          }
        }
      });

      bot.on('error', (err) => {
        const errorMsg = err.message || err.toString();

        // Check for throttling error
        if (errorMsg.includes('throttled') || errorMsg.includes('Connection refused')) {
          this.log(`[THROTTLE] Bot ${username} connection throttled, attempting reconnect...`);

          if (attempt < this.config.max_reconnect_attempts) {
            const delay = this.config.reconnect_delay * Math.pow(1.5, attempt - 1);
            this.log(`[RETRY] Bot ${username} will retry in ${Math.round(delay / 1000)}s (attempt ${attempt}/${this.config.max_reconnect_attempts})`);

            setTimeout(() => {
              this.createBot(index, attempt + 1).then(resolve).catch(reject);
            }, delay);
            return;
          } else {
            this.log(`[FAILED] Bot ${username} failed after ${attempt} attempts`);
          }
        }

        this.log(`[ERROR] Bot ${username} encountered error: ${errorMsg}`);
      });

      bot.on('end', (reason) => {
        this.log(`[DISCONNECT] Bot ${username} disconnected: ${reason}`);
      });

      bot.on('chat', (username, message) => {
        this.log(`[CHAT] ${username}: ${message}`);
      });

      bot.on('death', () => {
        this.log(`[DEATH] Bot ${bot.username} died`);
      });

      bot.on('health', () => {
        this.log(`[HEALTH] Bot ${bot.username} health: ${bot.health}/20, food: ${bot.food}/20`);
      });

      // Store the bot
      this.bots.push(bot);
      resolve(bot);
    });
  }

  setupMovement(bot, username) {
    // Random movement intervals
    const moveInterval = setInterval(() => {
      if (bot.entity.position === undefined) return;

      // Random movement direction
      const directions = [
        { x: 1, z: 0 },   // East
        { x: -1, z: 0 },  // West
        { x: 0, z: 1 },   // South
        { x: 0, z: -1 },  // North
        { x: 1, z: 1 },   // Southeast
        { x: -1, z: -1 }  // Northwest
      ];

      const direction = directions[Math.floor(Math.random() * directions.length)];

      // Move in the selected direction
      const newX = bot.entity.position.x + direction.x * 5;
      const newZ = bot.entity.position.z + direction.z * 5;

      bot.pathfinder?.setGoal(new (require('mineflayer-pathfinder')).goals.GoalXZ(newX, newZ));

      this.log(`[MOVE] Bot ${username} moving to ${Math.round(newX)}, ${Math.round(newZ)}`);
    }, this.config.movement.update_interval);

    // Clean up interval on disconnect
    bot.once('end', () => clearInterval(moveInterval));
  }

  async spawnAllBots() {
    this.log(`========================================`);
    this.log(`Starting to spawn ${this.config.bot_count} bots...`);
    this.log(`Server: ${this.config.server.host}:${this.config.server.port}`);
    this.log(`========================================`);

    for (let i = 1; i <= this.config.bot_count; i++) {
      try {
        await this.createBot(i);

        // Delay between spawning bots to avoid overwhelming the server
        if (i < this.config.bot_count) {
          await new Promise(resolve => setTimeout(resolve, this.config.spawn_delay));
        }
      } catch (err) {
        this.log(`[ERROR] Failed to create bot #${i}:`, err.message);
      }
    }

    this.log(`========================================`);
    this.log(`Spawning complete! ${this.bots.length} bots are active.`);
    this.log(`========================================`);

    // Print status every 30 seconds
    setInterval(() => {
      const activeBots = this.bots.filter(b => b.entity).length;
      this.log(`[STATUS] Active bots: ${activeBots}/${this.bots.length}`);
    }, 30000);
  }
}

// Start the bot manager
const manager = new BotManager(CONFIG);
manager.spawnAllBots().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});

// Graceful shutdown
process.on('SIGINT', () => {
  console.log('\n[SHUTDOWN] Closing all bot connections...');
  manager.bots.forEach(bot => {
    try {
      bot.quit();
    } catch (e) {
      // Bot might already be closed
    }
  });
  process.exit(0);
});
