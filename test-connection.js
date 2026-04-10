const mineflayer = require('mineflayer');
const net = require('net');
const dns = require('dns').promises;

async function testServerVersionAndConnection() {
  const hostnames = [
    { host: 'huhnsmp.com', port: 25565, name: 'Main port (25565)' },
    { host: 'huhnsmp.com', port: 25560, name: 'Original port (25560)' },
    { host: 'huhnsmp.com', port: 25566, name: 'Alternative port (25566)' },
  ];

  console.log(`\n${'='.repeat(60)}`);
  console.log('MINECRAFT SERVER DIAGNOSTIC TOOL');
  console.log(`${'='.repeat(60)}\n`);

  // Test DNS resolution first
  console.log('[Step 1] DNS Resolution...');
  try {
    const ips = await dns.resolve4('huhnsmp.com');
    console.log(`✓ huhnsmp.com resolves to: ${ips.join(', ')}`);
  } catch (err) {
    console.log(`✗ DNS resolution failed: ${err.message}`);
    return;
  }

  // Test each port
  for (const config of hostnames) {
    console.log(`\n[Step 2.${hostnames.indexOf(config) + 1}] Testing ${config.name}...`);
    await testPort(config.host, config.port, config.name);
  }
}

async function testPort(host, port, name) {
  return new Promise((resolve) => {
    // Raw TCP test
    console.log(`  [TCP] Connecting to ${host}:${port}...`);
    const socket = net.createConnection(port, host);
    let tcpConnected = false;

    socket.on('connect', () => {
      tcpConnected = true;
      console.log(`  ✓ TCP port is open and responding`);
      socket.destroy();
    });

    socket.on('error', (err) => {
      console.log(`  ✗ TCP connection failed: ${err.message}`);
    });

    socket.on('close', () => {
      if (!tcpConnected) return;

      // Try mineflayer connection with different parameters
      setTimeout(() => {
        testMineflayerConnection(host, port, name, resolve);
      }, 500);
    });

    // Timeout for TCP test
    setTimeout(() => {
      if (socket.writable) socket.destroy();
      if (!tcpConnected) {
        console.log(`  ✗ TCP connection timeout`);
        resolve();
      }
    }, 3000);
  });
}

async function testMineflayerConnection(host, port, name, callback) {
  const attempts = [
    { version: 'latest', params: {} },
    { version: '1.21.1', params: {} },
    { version: '1.20.1', params: {} },
    { version: '1.21.4', params: {} },
    { version: null, params: { auth: 'offline' } },
    { version: 'latest', params: { auth: 'offline' } },
  ];

  let successFound = false;

  for (let i = 0; i < attempts.length && !successFound; i++) {
    const attempt = attempts[i];
    const versionStr = attempt.version || 'auto-detect';
    const paramsStr = Object.keys(attempt.params).length > 0 ? `, ${JSON.stringify(attempt.params)}` : '';

    console.log(`  [Mineflayer] Trying version: ${versionStr}${paramsStr}...`);

    try {
      const result = await new Promise((resolve, reject) => {
        const botConfig = {
          host: host,
          port: port,
          username: `TestBot_v${i}`,
          hideErrors: false,
          ...attempt.params
        };

        if (attempt.version) {
          botConfig.version = attempt.version;
        }

        const bot = mineflayer.createBot(botConfig);
        let eventTriggered = false;

        const timeout = setTimeout(() => {
          if (!eventTriggered) {
            try {
              bot.quit();
            } catch (e) {}
            reject(new Error('Timeout'));
          }
        }, 4000);

        bot.on('login', () => {
          eventTriggered = true;
          clearTimeout(timeout);
          console.log(`  ✓✓✓ SUCCESS! Bot logged in with version: ${versionStr}`);
          console.log(`      Protocol version: ${bot.protocolVersion}`);
          console.log(`      Game version: ${bot.version}`);
          successFound = true;
          try {
            bot.quit();
          } catch (e) {}
          resolve('login');
        });

        bot.on('spawn', () => {
          eventTriggered = true;
          console.log(`  ✓✓ Bot spawned in world`);
        });

        bot.on('kicked', (reason) => {
          eventTriggered = true;
          clearTimeout(timeout);
          console.log(`  ⚠ Kicked: ${JSON.stringify(reason)}`);
          try {
            bot.quit();
          } catch (e) {}
          reject(new Error(`Kicked: ${JSON.stringify(reason)}`));
        });

        bot.on('error', (err) => {
          eventTriggered = true;
          clearTimeout(timeout);
          try {
            bot.quit();
          } catch (e) {}
          reject(err);
        });

        bot.on('end', (reason) => {
          if (!eventTriggered) {
            eventTriggered = true;
            clearTimeout(timeout);
            reject(new Error(`Connection closed: ${reason}`));
          }
        });
      });
    } catch (err) {
      // Continue to next attempt
    }
  }

  if (!successFound) {
    console.log(`  ✗ All connection attempts failed for this port`);
  }

  callback();
}

testServerVersionAndConnection().catch(err => {
  console.error('Fatal error:', err);
  process.exit(1);
});
