const mineflayer = require('mineflayer');

const server = {
  host: 'poiuyggtrewqasdfghj.aternos.me',
  port: 31749
};

console.log(`\n[TEST] Attempting connection with version bypass\n`);

const bot = mineflayer.createBot({
  host: server.host,
  port: server.port,
  username: 'TestBot_Bypass',
  version: '1.21.2',  // Closest version that connects
  // Don't enforce version check
  hideErrors: false,
  checkTimeoutInterval: 30 * 1000,
  shouldAuth: true
});

let eventsFired = [];

const timeout = setTimeout(() => {
  console.log('[TIMEOUT] No response after 10 seconds');
  eventsFired.forEach((e, i) => console.log(`  ${i + 1}. ${e}`));
  try { bot.quit(); } catch (e) {}
  process.exit(1);
}, 10000);

const logEvent = (name, data) => {
  const msg = `[${name}] ${typeof data === 'string' ? data : JSON.stringify(data).substring(0, 100)}`;
  console.log(msg);
  eventsFired.push(msg);
};

bot.on('login', () => {
  clearTimeout(timeout);
  logEvent('LOGIN', 'Bot logged in successfully!');
  console.log(`\n✓✓✓ SUCCESS!`);
  console.log(`    Version 1.21.2 works for this server!`);
  try { bot.quit(); } catch (e) {}
  process.exit(0);
});

bot.on('spawn', () => {
  logEvent('SPAWN', 'Bot spawned in world');
});

bot.on('kicked', (reason) => {
  clearTimeout(timeout);
  logEvent('KICKED', reason);
  console.log(`\n✗ Bot was kicked`);
  try { bot.quit(); } catch (e) {}
  process.exit(1);
});

bot.on('error', (err) => {
  clearTimeout(timeout);
  logEvent('ERROR', err.message);
  console.log(`\n✗ Connection error`);
  try { bot.quit(); } catch (e) {}
  process.exit(1);
});

bot.on('end', (reason) => {
  clearTimeout(timeout);
  logEvent('END', reason);
  console.log(`\n✗ Connection closed`);
  process.exit(1);
});
