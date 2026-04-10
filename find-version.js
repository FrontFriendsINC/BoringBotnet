const mineflayer = require('mineflayer');

const server = {
  host: 'poiuyggtrewqasdfghj.aternos.me',
  port: 31749
};

const versions = ['1.21.3', '1.21.2', '1.21.1', '1.21', '1.20.1', '1.20.4'];

console.log(`\n[TEST] Finding compatible version for ${server.host}:${server.port}\n`);

let versionIndex = 0;

function testNextVersion() {
  if (versionIndex >= versions.length) {
    console.log('✗ All versions failed');
    process.exit(1);
    return;
  }

  const version = versions[versionIndex];
  versionIndex++;

  console.log(`[Trying] Version: ${version}...`);

  const bot = mineflayer.createBot({
    host: server.host,
    port: server.port,
    username: `TestBot_v${versionIndex}`,
    version: version,
    hideErrors: false
  });

  const timeout = setTimeout(() => {
    console.log(`  ✗ Timeout`);
    try { bot.quit(); } catch (e) {}
    testNextVersion();
  }, 5000);

  bot.on('login', () => {
    console.log(`✓✓✓ SUCCESS with version: ${version}`);
    console.log(`    Server version: 26.1.2`);
    console.log(`    Bot logged in successfully!`);
    clearTimeout(timeout);
    try { bot.quit(); } catch (e) {}
    process.exit(0);
  });

  bot.on('spawn', () => {
    console.log(`  ✓ Bot spawned`);
  });

  bot.on('kicked', (reason) => {
    console.log(`  ⚠ Kicked: ${String(reason).substring(0, 50)}`);
    clearTimeout(timeout);
    try { bot.quit(); } catch (e) {}
    testNextVersion();
  });

  bot.on('error', (err) => {
    console.log(`  ✗ Error: ${err.message.substring(0, 60)}`);
    clearTimeout(timeout);
    try { bot.quit(); } catch (e) {}
    testNextVersion();
  });

  bot.on('end', () => {
    clearTimeout(timeout);
    testNextVersion();
  });
}

testNextVersion();
