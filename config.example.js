// Server Configuration Template
// Copy these settings and modify them in bot.js

module.exports = {
  server: {
    host: 'localhost',        // Change to your server IP (e.g., '192.168.1.100' or 'play.myserver.com')
    port: 25565,              // Default Minecraft port is 25565
    username_prefix: 'Bot_'   // Bots will be named Bot_1, Bot_2, Bot_3, etc.
  },

  bot_count: 100,             // Total number of bots to spawn (100+)

  spawn_delay: 500,           // Milliseconds to wait between spawning each bot
                              // Lower = faster spawning but more server strain
                              // Higher = slower spawning but more stable
                              // Recommendation: 300-800ms

  movement: {
    enabled: true,            // Enable automatic movement
    update_interval: 5000     // Milliseconds between movement updates (5000ms = 5 seconds)
                              // Bots will randomly move every 5 seconds
  },

  logging: {
    enabled: true,            // Enable console logging
    level: 'info'             // 'debug', 'info', 'warn', 'error'
  }
};
