import cron from 'node-cron';

/**
 * Scheduler for automating tweet posting
 */
export class TweetScheduler {
  constructor(tweetGenerator, twitterClient, topics) {
    this.tweetGenerator = tweetGenerator;
    this.twitterClient = twitterClient;
    this.topics = topics;
    this.task = null;
  }

  /**
   * Start the scheduler with specified interval
   * @param {number} intervalMinutes - Interval in minutes between tweets
   */
  start(intervalMinutes = 60) {
    // Convert minutes to cron expression
    const cronExpression = `*/${intervalMinutes} * * * *`;
    
    console.log(`🚀 Starting tweet scheduler...`);
    console.log(`📅 Tweets will be posted every ${intervalMinutes} minute(s)`);
    console.log(`🎯 Topics: ${this.topics.join(', ')}`);
    
    // Post first tweet immediately
    this.postScheduledTweet();
    
    // Schedule recurring tweets
    this.task = cron.schedule(cronExpression, async () => {
      await this.postScheduledTweet();
    });

    console.log('✅ Scheduler started successfully!\n');
  }

  /**
   * Post a scheduled tweet
   */
  async postScheduledTweet() {
    try {
      console.log(`\n⏰ ${new Date().toLocaleString()} - Generating new tweet...`);
      
      const tweetText = await this.tweetGenerator.generateRandomTweet(this.topics);
      console.log(`📝 Generated: "${tweetText}"`);
      
      await this.twitterClient.postTweet(tweetText);
      
    } catch (error) {
      console.error('❌ Failed to post scheduled tweet:', error.message);
    }
  }

  /**
   * Stop the scheduler
   */
  stop() {
    if (this.task) {
      this.task.stop();
      console.log('⏹️  Scheduler stopped');
    }
  }

  /**
   * Post a single tweet immediately (outside of schedule)
   * @param {string} topic - Optional specific topic
   */
  async postNow(topic = null) {
    try {
      const tweetText = topic 
        ? await this.tweetGenerator.generateTweet(topic)
        : await this.tweetGenerator.generateRandomTweet(this.topics);
      
      await this.twitterClient.postTweet(tweetText);
      return tweetText;
    } catch (error) {
      console.error('Failed to post tweet now:', error.message);
      throw error;
    }
  }
}
