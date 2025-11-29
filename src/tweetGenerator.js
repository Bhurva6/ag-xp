import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Generates tweet content using Google Gemini API
 */
export class TweetGenerator {
  constructor(apiKey) {
    this.genAI = new GoogleGenerativeAI(apiKey);
    this.model = this.genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });
  }

  /**
   * Generate a tweet using Gemini API
   * @param {string} topic - The topic for the tweet
   * @returns {Promise<string>} Generated tweet text
   */
  async generateTweet(topic = 'How to identify and target high-value customer segments, designing repeatable sales and business development channels, strategies for startup traction in competitive markets, the role of founder-led sales in early-stage startups, best practices for building scalable growth systems, value-based pricing models for startups and SMEs, how to set pricing tiers that drive conversion and upsell, the impact of pricing psychology on customer behavior, benchmarking pricing against competitors effectively, common pricing mistakes startups must avoid, essential leadership skills for startup founders and CEOs, transitioning from founder to strategic leader, building emotional resilience as a startup leader, effective communication techniques for startup leadership, delegation and scaling leadership as the team grows, building strategic partnerships to accelerate growth, how to identify and approach high-value partners, creating win-win revenue-sharing models, partner enablement and relationship management best practices, using collaboration to expand distribution channels, the future of startup ecosystems post-2025, impact of AI and automation on business development, emerging SaaS pricing strategies in 2025, role of diversity and inclusion in startup leadership, economic outlook and its effect on startup funding and growth, quotes from top business development experts, lessons learned from successful startup founders, tips for overcoming startup growth challenges, how leadership coaching transformed real startups, encouraging entrepreneurial mindset and innovation.') {
    try {
      const prompt = `You are a seasoned professional VC and CEO. Keep tweets under 280 characters. Make them interesting, factual, trendy, gen z language and engaging. Do not include hashtags unless specifically requested and do not repeat any two tweets.

Create a single engaging tweet about: ${topic}. Make it interesting and under 280 characters.`;

      const result = await this.model.generateContent(prompt);
      const response = await result.response;
      const tweetText = response.text().trim();

      // Ensure tweet is under 280 characters
      if (tweetText.length > 280) {
        return tweetText.substring(0, 277) + '...';
      }

      console.log('✅ Successfully generated tweet with Gemini');
      return tweetText;
    } catch (error) {
      console.error('Error generating tweet with Gemini:', error.message);
      throw new Error('Failed to generate tweet');
    }
  }

  /**
   * Generate a tweet with a random topic from a list
   * @param {string[]} topics - Array of topics to choose from
   * @returns {Promise<string>} Generated tweet text
   */
  async generateRandomTweet(topics) {
    const randomTopic = topics[Math.floor(Math.random() * topics.length)];
    console.log(`Generating tweet about: ${randomTopic}`);
    return this.generateTweet(randomTopic);
  }
}