import https from 'https';

console.log('🔍 Testing Twitter API connectivity...\n');

const options = {
  hostname: 'api.x.com',
  port: 443,
  path: '/',
  method: 'GET',
  timeout: 5000
};

const req = https.request(options, (res) => {
  console.log(`✅ Successfully connected to Twitter API!`);
  console.log(`Status Code: ${res.statusCode}`);
  console.log('\n🎉 Your network can reach Twitter API.');
});

req.on('error', (error) => {
  console.error(`❌ Cannot reach Twitter API: ${error.message}`);
  console.error('\n📋 This likely means:');
  console.error('   → Your network is blocking Twitter API access');
  console.error('   → Try using a different network (personal WiFi/mobile hotspot)');
  console.error('   → Or use a VPN to bypass network restrictions');
});

req.on('timeout', () => {
  console.error('❌ Connection timeout - Twitter API is not reachable');
  req.destroy();
});

req.end();
