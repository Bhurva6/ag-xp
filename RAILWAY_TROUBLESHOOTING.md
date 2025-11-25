# 🔧 Railway Deployment Troubleshooting

## Common Issues and Fixes

### Issue: Deployment Crashed

#### ✅ Step 1: Check Railway Logs
1. Go to your Railway project
2. Click on your service
3. Click "**Deployments**" tab
4. Click on the latest deployment
5. Check the logs for errors

#### ✅ Step 2: Verify All Environment Variables
Make sure ALL these variables are set (Railway Dashboard → Variables tab):

```
TWITTER_API_KEY
TWITTER_API_SECRET
TWITTER_ACCESS_TOKEN
TWITTER_ACCESS_SECRET
PERPLEXITY_API_KEY
TWEET_INTERVAL_MINUTES
TWEET_TOPIC
```

**Important:** Check for:
- No extra spaces before or after values
- No quotes around values
- All variables are present

#### ✅ Step 3: Check if Variables Are Visible
In Railway:
1. Go to "Variables" tab
2. You should see all 7 variables listed
3. If any are missing, add them again

#### ✅ Step 4: Latest Code Deployed
The latest push includes fixes. Railway should auto-redeploy when you pushed.

If not:
1. Go to Railway dashboard
2. Click "**Redeploy**" button

### What the Logs Should Show

**Successful deployment:**
```
🤖 Twitter Bot with Perplexity API
✅ Authenticated as: @your_username
🚀 Starting tweet scheduler...
📅 Tweets will be posted every 60 minute(s)
🎯 Topics: technology, AI, programming
✅ Scheduler started successfully!

⏰ 11/6/2025, 3:30:00 PM - Generating new tweet...
📝 Generated: "Your tweet text here"
✅ Tweet posted successfully!
Tweet ID: 1234567890
```

**Failed deployment (missing env vars):**
```
❌ Missing required environment variables:
   - TWITTER_API_KEY
   - PERPLEXITY_API_KEY
```

### Common Error Messages

#### Error: "Missing required environment variables"
**Fix:** Add all environment variables in Railway dashboard

#### Error: "Request failed with code 403"
**Fix:** This means your network is still blocking (shouldn't happen on Railway)

#### Error: "Cannot find module"
**Fix:** Railway needs to install dependencies
- Check that `package.json` exists
- Trigger a redeploy

#### Error: "Port already in use"
**Fix:** This bot doesn't use ports, so this shouldn't happen
- If it does, the configuration is correct now

### Railway-Specific Checks

#### 1. Service Settings
- Go to Settings tab
- Make sure "Start Command" is set (should auto-detect from railway.json)
- If blank, set it to: `npm start`

#### 2. Build Logs
Check build logs to ensure:
- ✅ Dependencies installed successfully
- ✅ No build errors
- ✅ "Starting application..." appears

#### 3. Restart the Service
If variables were just added:
1. Click on your service
2. Click the "•••" menu (top right)
3. Select "Restart"

### Manual Redeploy Steps

If auto-deploy didn't work:

1. Go to Railway project
2. Click your service
3. Go to "Deployments" tab
4. Click "••• " next to latest deployment
5. Click "Redeploy"

OR

1. Go to Settings
2. Scroll down
3. Click "Redeploy"

### Still Not Working?

#### Check Repository Connection
1. Go to Settings tab in Railway
2. Verify "Source Repo" shows: `Bhurva6/xpzb`
3. Verify "Branch" shows: `main`

#### Force New Deployment
Make a small change and push:
```bash
# Add a comment to README
echo "" >> README.md
git add .
git commit -m "Trigger redeploy"
git push
```

Railway will detect the change and redeploy automatically.

### Expected Behavior

Once deployed successfully:
- ✅ Bot posts first tweet immediately
- ✅ Posts another tweet every 60 minutes
- ✅ Runs 24/7 without stopping
- ✅ Logs show each tweet being generated and posted

### Get Railway Logs

To see what's happening:
1. Railway Dashboard → Your Project
2. Click on your service
3. "View Logs" button (top right)
4. Or click "Deployments" → Latest deployment

### Need More Help?

Share the error logs from Railway and I can help debug further!

Common log locations in Railway:
- **Build Logs**: Shows npm install and build process
- **Deploy Logs**: Shows application startup
- **Runtime Logs**: Shows ongoing bot activity
