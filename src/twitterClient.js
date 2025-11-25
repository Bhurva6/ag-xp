import { TwitterApi } from 'twitter-api-v2';

/**
 * Twitter client wrapper for posting tweets
 */
export class TwitterClient {
  constructor(credentials) {
    this.client = new TwitterApi({
      appKey: credentials.apiKey,
      appSecret: credentials.apiSecret,
      accessToken: credentials.accessToken,
      accessSecret: credentials.accessSecret,
    });

    // Use v2 API for posting
    this.rwClient = this.client.readWrite;
  }

  /**
   * Post a tweet
   * @param {string} text - The tweet text to post
   * @returns {Promise<Object>} Tweet response object
   */
  async postTweet(text) {
    try {
      const tweet = await this.rwClient.v2.tweet(text);
      console.log('✅ Tweet posted successfully!');
      console.log(`Tweet ID: ${tweet.data.id}`);
      console.log(`Tweet text: ${text}`);
      return tweet;
    } catch (error) {
      console.error('Error posting tweet:', error);
      throw new Error('Failed to post tweet');
    }
  }

  /**
   * Verify credentials
   * @returns {Promise<boolean>} True if credentials are valid
   */
  async verifyCredentials() {
    try {
      const user = await this.rwClient.v2.me();
      console.log(`✅ Authenticated as: @${user.data.username}`);
      return true;
    } catch (error) {
      console.error('❌ Failed to verify Twitter credentials:', error.message);
      
      if (error.code === 403) {
        console.error('\n📋 Common solutions for 403 error:');
        console.error('1. Check your app has "Read and Write" permissions at:');
        console.error('   https://developer.twitter.com/en/portal/dashboard');
        console.error('2. Make sure you have Elevated API access (Free tier works too)');
        console.error('3. After changing permissions, regenerate your Access Token & Secret');
        console.error('4. Verify all 4 credentials are correct in your .env file');
        console.error('5. Make sure there are no extra spaces in your .env file\n');
      }
      
      if (error.data) {
        console.error('Error details:', JSON.stringify(error.data, null, 2));
      }
      
      return false;
    }
  }
}
