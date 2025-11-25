import dotenv from 'dotenv';
import { TweetGenerator } from './tweetGenerator.js';
import { TwitterClient } from './twitterClient.js';
import { TweetScheduler } from './scheduler.js';

// Load environment variables
dotenv.config();

/**
 * Main application entry point
 */
async function main() {
  console.log('🤖 Twitter Bot with Perplexity API\n');

  // Validate environment variables
  const requiredEnvVars = [
    'TWITTER_API_KEY',
    'TWITTER_API_SECRET',
    'TWITTER_ACCESS_TOKEN',
    'TWITTER_ACCESS_SECRET',
    'PERPLEXITY_API_KEY'
  ];

  const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);
  
  if (missingVars.length > 0) {
    console.error('❌ Missing required environment variables:');
    missingVars.forEach(varName => console.error(`   - ${varName}`));
    console.error('\nPlease create a .env file with all required variables.');
    console.error('See .env.example for reference.\n');
    process.exit(1);
  }

  // Initialize components
  const tweetGenerator = new TweetGenerator(process.env.PERPLEXITY_API_KEY);
  
  const twitterClient = new TwitterClient({
    apiKey: process.env.TWITTER_API_KEY,
    apiSecret: process.env.TWITTER_API_SECRET,
    accessToken: process.env.TWITTER_ACCESS_TOKEN,
    accessSecret: process.env.TWITTER_ACCESS_SECRET,
  });

  // Verify Twitter credentials
  const isValid = await twitterClient.verifyCredentials();
  if (!isValid) {
    console.error('❌ Invalid Twitter credentials. Please check your .env file.');
    process.exit(1);
  }

  // Parse topics from environment variable or use defaults
  const topicsString = process.env.TWEET_TOPIC || 'technology, AI, programming, science, innovation';
  const topics = topicsString.split(',').map(topic => topic.trim());

  // Get interval from environment variable or use default
  const intervalMinutes = parseInt(process.env.TWEET_INTERVAL_MINUTES || '60', 10);

  // Create and start scheduler
  const scheduler = new TweetScheduler(tweetGenerator, twitterClient, topics);
  scheduler.start(intervalMinutes);

  // Handle graceful shutdown
  process.on('SIGINT', () => {
    console.log('\n\n🛑 Shutting down gracefully...');
    scheduler.stop();
    process.exit(0);
  });

  process.on('SIGTERM', () => {
    console.log('\n\n🛑 Shutting down gracefully...');
    scheduler.stop();
    process.exit(0);
  });
}

// Run the application
main().catch(error => {
  console.error('Fatal error:', error);
  process.exit(1);
});
