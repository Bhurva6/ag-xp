# Deployment Guide - Twitter Bot

Since your corporate network blocks Twitter API access, here are your options to run this bot:

## Option 1: Run on Personal Network ✅ (Recommended)

1. Switch to your personal WiFi or mobile hotspot
2. Run the bot normally:
```bash
npm start
```

## Option 2: Deploy to Cloud (For 24/7 Operation)

### A. Deploy to Heroku (Free Tier Available)

1. Install Heroku CLI:
```bash
brew install heroku/brew/heroku
```

2. Login to Heroku:
```bash
heroku login
```

3. Create a new Heroku app:
```bash
heroku create twitter-bot-app
```

4. Set environment variables:
```bash
heroku config:set TWITTER_API_KEY=your_key
heroku config:set TWITTER_API_SECRET=your_secret
heroku config:set TWITTER_ACCESS_TOKEN=your_token
heroku config:set TWITTER_ACCESS_SECRET=your_secret
heroku config:set PERPLEXITY_API_KEY=your_key
heroku config:set TWEET_INTERVAL_MINUTES=60
```

5. Create a `Procfile`:
```
worker: node src/index.js
```

6. Deploy:
```bash
git init
git add .
git commit -m "Initial commit"
git push heroku main
heroku ps:scale worker=1
```

### B. Deploy to Railway.app (Easier)

1. Go to https://railway.app/
2. Sign up with GitHub
3. Click "New Project" → "Deploy from GitHub repo"
4. Select your repository
5. Add environment variables in the Railway dashboard
6. Deploy automatically

### C. Deploy to DigitalOcean App Platform

1. Go to https://cloud.digitalocean.com/apps
2. Click "Create App"
3. Connect your GitHub repository
4. Add environment variables
5. Deploy

### D. Deploy to AWS EC2

1. Launch a free-tier EC2 instance
2. SSH into the instance
3. Install Node.js
4. Clone your repository
5. Install dependencies: `npm install`
6. Run with PM2 for auto-restart:
```bash
npm install -g pm2
pm2 start src/index.js --name twitter-bot
pm2 save
pm2 startup
```

## Option 3: Run on Personal Computer

1. Ensure you're on a non-corporate network
2. Keep your computer running
3. Use PM2 to keep it running:
```bash
npm install -g pm2
pm2 start src/index.js --name twitter-bot
pm2 save
```

## Option 4: Use VPN (If Allowed)

If you have a personal VPN service:
1. Connect to VPN
2. Run the bot normally

## Recommended: Cloud Deployment for 24/7 Operation

For the best experience, deploy to Railway.app or Heroku so your bot runs 24/7 without keeping your computer on.

### Quick Railway.app Setup:

1. Push your code to GitHub
2. Go to https://railway.app
3. Connect GitHub account
4. Import repository
5. Add environment variables from your `.env` file
6. Click Deploy

Your bot will run continuously in the cloud!
