import dotenv from 'dotenv';
import { TwitterApi } from 'twitter-api-v2';

dotenv.config();

console.log('🔍 Testing Twitter API Credentials\n');

// Check if credentials exist
console.log('Checking environment variables...');
const creds = {
  'TWITTER_API_KEY': process.env.TWITTER_API_KEY,
  'TWITTER_API_SECRET': process.env.TWITTER_API_SECRET,
  'TWITTER_ACCESS_TOKEN': process.env.TWITTER_ACCESS_TOKEN,
  'TWITTER_ACCESS_SECRET': process.env.TWITTER_ACCESS_SECRET,
};

let allPresent = true;
for (const [key, value] of Object.entries(creds)) {
  if (!value) {
    console.log(`❌ ${key} is missing`);
    allPresent = false;
  } else {
    console.log(`✅ ${key} is set (${value.substring(0, 10)}...)`);
  }
}

if (!allPresent) {
  console.log('\n❌ Some credentials are missing. Please check your .env file.');
  process.exit(1);
}

console.log('\n📡 Testing connection to Twitter API...\n');

try {
  const client = new TwitterApi({
    appKey: process.env.TWITTER_API_KEY,
    appSecret: process.env.TWITTER_API_SECRET,
    accessToken: process.env.TWITTER_ACCESS_TOKEN,
    accessSecret: process.env.TWITTER_ACCESS_SECRET,
  });

  const rwClient = client.readWrite;

  // Test v2 endpoint
  console.log('Testing with Twitter API v2...');
  const user = await rwClient.v2.me();
  console.log(`✅ Success! Authenticated as: @${user.data.username}`);
  console.log(`User ID: ${user.data.id}`);
  console.log(`\n🎉 Your credentials are working correctly!`);
  
} catch (error) {
  console.error('❌ Authentication failed:', error.message);
  
  if (error.code === 403) {
    console.error('\n📋 403 Forbidden - This usually means:');
    console.error('═'.repeat(60));
    console.error('1. Your app does not have the correct permissions');
    console.error('   → Go to: https://developer.twitter.com/en/portal/dashboard');
    console.error('   → Select your app → Settings → User authentication settings');
    console.error('   → Set permissions to "Read and Write"');
    console.error('   → IMPORTANT: After changing permissions, you MUST regenerate');
    console.error('     your Access Token and Access Token Secret!');
    console.error('');
    console.error('2. You need Elevated API access');
    console.error('   → Go to: https://developer.twitter.com/en/portal/petition/essential/basic-info');
    console.error('   → Apply for Elevated access (usually approved instantly)');
    console.error('');
    console.error('3. Your credentials might be invalid');
    console.error('   → Regenerate all tokens in the Twitter Developer Portal');
    console.error('   → Update your .env file with the new values');
  } else if (error.code === 401) {
    console.error('\n📋 401 Unauthorized - Your credentials are incorrect');
    console.error('═'.repeat(60));
    console.error('→ Double-check all 4 values in your .env file');
    console.error('→ Make sure there are no extra spaces or quotes');
    console.error('→ Regenerate credentials if needed');
  }
  
  if (error.data) {
    console.error('\nDetailed error:');
    console.error(JSON.stringify(error.data, null, 2));
  }
  
  process.exit(1);
}
