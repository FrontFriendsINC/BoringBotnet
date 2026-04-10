const mineflayer = require('mineflayer');

const server = {
  host: 'poiuyggtrewqasdfghj.aternos.me',
  port: 31749
};

console.log(`\n[TEST] Connecting to ${server.host}:${server.port}...\n`);

const bot = mineflayer.createBot({
  host: server.host,
  port: server.port,
  username: 'TestBot_Connection',
  // version: '1.21.2',  // Let mineflayer auto-detect
  hideErrors: false
});

const timeout = setTimeout(() => {
  console.log('[TIMEOUT] No response after 10 seconds');
  bot.quit().catch(() => {});
  process.exit(1);
}, 10000);

bot.on('login', () => {
  console.log('✓✓✓ SUCCESS! Bot logged in!');
  console.log(`    Anti-bot protection: NONE or PASSED`);
  console.log(`    Version: ${bot.version}`);
  bot.quit().catch(() => {});
  clearTimeout(timeout);
  process.exit(0);
});

bot.on('spawn', () => {
  console.log('✓✓ Bot spawned in world');
});

bot.on('kicked', (reason) => {
  console.log('✗ Bot was kicked');
  console.log(`   Reason: ${JSON.stringify(reason).substring(0, 200)}`);
  clearTimeout(timeout);
  process.exit(1);
});

bot.on('error', (err) => {
  console.log(`✗ Connection error: ${err.message}`);
  clearTimeout(timeout);
  process.exit(1);
});

bot.on('end', (reason) => {
  console.log(`✗ Connection closed: ${reason}`);
  clearTimeout(timeout);
  process.exit(1);
});
