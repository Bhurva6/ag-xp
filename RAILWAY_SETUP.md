# 🚀 Railway.app Deployment Guide

## Step-by-Step Instructions

### 1. Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `twitter-perplexity-bot` (or any name you prefer)
3. Description: "Automated Twitter bot using Perplexity API"
4. Make it **Private** (recommended to keep your API keys safe)
5. **Do NOT** initialize with README, .gitignore, or license
6. Click "Create repository"

### 2. Push Your Code to GitHub

Run these commands in your terminal:

```bash
# Add GitHub as remote (replace YOUR_USERNAME with your GitHub username)
git remote add origin https://github.com/YOUR_USERNAME/twitter-perplexity-bot.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### 3. Deploy to Railway.app

1. Go to https://railway.app/
2. Click "Login" and sign in with your GitHub account
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose your `twitter-perplexity-bot` repository
6. Railway will automatically detect it's a Node.js project

### 4. Add Environment Variables

After the project is created:

1. Click on your project
2. Go to the "Variables" tab
3. Click "Add Variable" and add each of these:

```
TWITTER_API_KEY=your_twitter_api_key_here
TWITTER_API_SECRET=your_twitter_api_secret_here
TWITTER_ACCESS_TOKEN=your_twitter_access_token_here
TWITTER_ACCESS_SECRET=your_twitter_access_secret_here
PERPLEXITY_API_KEY=your_perplexity_api_key_here
TWEET_INTERVAL_MINUTES=60
TWEET_TOPIC=technology, AI, programming
```

💡 **Tip**: Copy these directly from your `.env` file

### 5. Deploy

1. Railway will automatically deploy your application
2. Wait for the deployment to complete (usually 1-2 minutes)
3. Check the logs to see if it's working:
   - Click "Deployments"
   - Click on the latest deployment
   - View logs to see your bot in action!

### 6. Verify It's Working

In the logs, you should see:
```
🤖 Twitter Bot with Perplexity API
✅ Authenticated as: @your_username
🚀 Starting tweet scheduler...
📅 Tweets will be posted every 60 minute(s)
⏰ Generating new tweet...
📝 Generated: "your tweet content"
✅ Tweet posted successfully!
```

## 🎉 Success!

Your bot is now running 24/7 in the cloud! It will:
- Post a tweet immediately when started
- Continue posting every 60 minutes (or your custom interval)
- Run continuously without needing your computer on

## Managing Your Bot

### View Logs
- Go to Railway dashboard → Your project → Click on deployment → View logs

### Stop the Bot
- Go to Railway dashboard → Your project → Settings → Pause deployment

### Update the Bot
Just push changes to GitHub:
```bash
git add .
git commit -m "Update bot"
git push
```
Railway will automatically redeploy!

### Change Tweet Interval
- Go to Variables tab
- Edit `TWEET_INTERVAL_MINUTES`
- Redeploy (or it will restart automatically)

## Troubleshooting

### Bot not posting?
1. Check logs for errors
2. Verify all environment variables are set correctly
3. Make sure your Twitter API credentials have Read & Write permissions

### Want to change topics?
1. Go to Variables tab
2. Edit `TWEET_TOPIC`
3. Example: `space, science, NASA, astronomy, physics`

## Free Tier Limits

Railway free tier includes:
- $5 of usage per month
- Should be more than enough for this bot
- Approximately 500+ hours of runtime per month

## Cost Estimate

This bot is very lightweight and should cost approximately:
- **$0.50 - $2.00 per month** on Railway's free tier
- Well within the free $5 credit

---

Need help? Check the Railway documentation: https://docs.railway.app/
