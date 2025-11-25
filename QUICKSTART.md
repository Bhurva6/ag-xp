# 🚀 Quick Start - Deploy to Railway

Follow these steps to get your Twitter bot running on Railway.app:

## ✅ What's Already Done
- ✅ Git repository initialized
- ✅ Code committed
- ✅ Railway configuration created

## 📝 Next Steps (Do These Now)

### Step 1: Create GitHub Repository
1. Go to: https://github.com/new
2. Name: `twitter-perplexity-bot`
3. Make it **Private**
4. Click "Create repository"

### Step 2: Push to GitHub
Replace `YOUR_USERNAME` with your GitHub username:
```bash
git remote add origin https://github.com/Bhurva6/xpzb.git
git push -u origin main
```

### Step 3: Deploy to Railway
1. Visit: https://railway.app/
2. Click "Login" → Sign in with GitHub
3. Click "New Project"
4. Select "Deploy from GitHub repo"
5. Choose `twitter-perplexity-bot`

### Step 4: Add Environment Variables
In Railway dashboard, go to Variables tab and add:

**Replace with your actual API keys:**
```
TWITTER_API_KEY=your_twitter_api_key_here
TWITTER_API_SECRET=your_twitter_api_secret_here
TWITTER_ACCESS_TOKEN=your_twitter_access_token_here
TWITTER_ACCESS_SECRET=your_twitter_access_secret_here
PERPLEXITY_API_KEY=your_perplexity_api_key_here
TWEET_INTERVAL_MINUTES=60
TWEET_TOPIC=technology, AI, programming
```

### Step 5: Watch It Deploy! 🎉
- Railway will automatically deploy
- Check logs to see your bot posting tweets!

---

## 📚 Full Documentation
See `RAILWAY_SETUP.md` for detailed instructions and troubleshooting.

## 🔄 To Update Your Bot Later
```bash
# Make changes to your code
git add .
git commit -m "Your update message"
git push
```
Railway will automatically redeploy!
