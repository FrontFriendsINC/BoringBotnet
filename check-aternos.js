const net = require('net');
const dns = require('dns').promises;

async function checkServerStatus() {
  const host = 'poiuyggtrewqasdfghj.aternos.me';
  const port = 31749;

  console.log(`\n[DIAGNOSIS] Checking Aternos server status\n`);
  console.log(`Host: ${host}`);
  console.log(`Port: ${port}\n`);

  // Check DNS
  console.log('[1] DNS Resolution...');
  try {
    const ips = await dns.resolve4(host);
    console.log(`    ✓ Resolves to: ${ips.join(', ')}`);
  } catch (err) {
    console.log(`    ✗ DNS failed: ${err.message}`);
    return;
  }

  // Check TCP connection
  console.log('[2] TCP Connection...');
  try {
    await new Promise((resolve, reject) => {
      const socket = net.createConnection(port, host);
      const timeout = setTimeout(() => {
        socket.destroy();
        reject(new Error('Connection timeout (5s)'));
      }, 5000);

      socket.on('connect', () => {
        clearTimeout(timeout);
        socket.destroy();
        resolve();
      });

      socket.on('error', (err) => {
        clearTimeout(timeout);
        reject(err);
      });
    });
    console.log(`    ✓ Port is open and responding`);
  } catch (err) {
    console.log(`    ✗ No response: ${err.message}`);
    console.log(`    \n⚠️ LIKELY CAUSE: Aternos server is OFFLINE`);
    console.log(`    Aternos servers shut down after inactivity.\n`);
    console.log(`    Solutions:`);
    console.log(`    1. Log in to https://aternos.org/`);
    console.log(`    2. Start the server`);
    console.log(`    3. Wait 30 seconds for it to boot`);
    console.log(`    4. Then run the bot farm\n`);
    return;
  }

  console.log(`\n✓ Server is online and accessible`);
  console.log(`  The version mismatch (26.1.2) is unusual`);
  console.log(`  Possible causes:`);
  console.log(`  - Server just started (version may stabilize)`);
  console.log(`  - Custom server software`);
  console.log(`  - Proxy layer reporting wrong version\n`);
}

checkServerStatus().catch(err => {
  console.error('Error:', err);
  process.exit(1);
});
