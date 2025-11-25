import axios from 'axios';

/**
 * Generates tweet content using Perplexity API
 */
export class TweetGenerator {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.apiUrl = 'https://api.perplexity.ai/chat/completions';
  }

  /**
   * Generate a tweet using Perplexity API
   * @param {string} topic - The topic for the tweet
   * @returns {Promise<string>} Generated tweet text
   */
  async generateTweet(topic = 'Green building materials, sustainability, urban heat islands, eco-friendly architecture, construction, climate change, renewable energy, smart cities, environmental impact, green technology, urban planning, energy efficiency, sustainable development, green infrastructure, eco-conscious design, carbon footprint reduction, green roofs, sustainable urbanism, environmental conservation, green construction practices, cooling technologies, sustainability') {
    // Try multiple model names based on Perplexity's current API (Nov 2025)
    const models = [
      'sonar'
    ];

    for (const model of models) {
      try {
        const response = await axios.post(
          this.apiUrl,
          {
            model: model,
            messages: [
              {
                role: 'system',
                content: 'You are a chopped, smart and really intelligent AI founder who is creating something of his own. You have experience in finance and internation banking as well. You create tweets that are very engaging, informative and trendy. You also give your opinions and view on the latest tech trends that are happening around the world, especially India and San Francisco. Keep tweets under 280 characters. Make them interesting, factual, trendy, gen z language and engaging. Do not include hashtags unless specifically requested and do not repeat any two tweets.'
              },
              {
                role: 'user',
                content: `Create a single engaging tweet about: ${topic}. Make it interesting and under 280 characters.`
              }
            ],
            max_tokens: 100,
            temperature: 0.7,
            top_p: 0.9,
            stream: false
          },
          {
            headers: {
              'Authorization': `Bearer ${this.apiKey}`,
              'Content-Type': 'application/json'
            }
          }
        );

        const tweetText = response.data.choices[0].message.content.trim();
        
        // Ensure tweet is under 280 characters
        if (tweetText.length > 280) {
          return tweetText.substring(0, 277) + '...';
        }
        
        console.log(`✅ Successfully used model: ${model}`);
        return tweetText;
      } catch (error) {
        if (error.response?.data?.error?.type === 'invalid_model') {
          console.log(`❌ Model ${model} not available, trying next...`);
          continue; // Try next model
        }
        // If it's a different error, throw it
        console.error('Error generating tweet with Perplexity:', error.response?.data || error.message);
        throw new Error('Failed to generate tweet');
      }
    }
    
    // If all models failed
    throw new Error('All Perplexity models failed. Please check API documentation for current model names.');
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