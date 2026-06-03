# 🚀 Deploy to Netlify - Step by Step Guide

## Prerequisites
- GitHub account
- Netlify account (free) - Sign up at https://netlify.com

## Method 1: Deploy via GitHub (Recommended)

### Step 1: Push to GitHub

1. **Initialize Git** (if not already done):
```bash
cd c:\project\portfolio
git init
```

2. **Add all files**:
```bash
git add .
```

3. **Commit**:
```bash
git commit -m "Initial commit: Portfolio website"
```

4. **Create GitHub Repository**:
   - Go to https://github.com/new
   - Name: `portfolio` or `jai-adhithya-portfolio`
   - Set to Public
   - Don't initialize with README
   - Click "Create repository"

5. **Push to GitHub**:
```bash
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git branch -M main
git push -u origin main
```

### Step 2: Deploy on Netlify

1. **Login to Netlify**:
   - Go to https://app.netlify.com
   - Sign up/Login with GitHub

2. **Import Project**:
   - Click "Add new site" → "Import an existing project"
   - Click "Deploy with GitHub"
   - Authorize Netlify to access your repositories
   - Select your portfolio repository

3. **Configure Build Settings**:
   Netlify will auto-detect Next.js. Verify these settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `.next`
   - **Branch to deploy**: `main`

4. **Deploy**:
   - Click "Deploy site"
   - Wait 3-5 minutes for deployment

5. **Your Site is Live!**
   - URL will be: `https://random-name-123.netlify.app`
   - Click on the URL to view your portfolio

### Step 3: Customize Domain (Optional)

1. **Change Site Name**:
   - Go to Site Settings → General
   - Click "Change site name"
   - Enter: `jai-adhithya` or `jaiadhithya-portfolio`
   - Your URL becomes: `https://jai-adhithya.netlify.app`

2. **Add Custom Domain** (if you own one):
   - Go to Site Settings → Domain management
   - Click "Add custom domain"
   - Follow DNS configuration instructions

## Method 2: Deploy via Netlify CLI

### Step 1: Install Netlify CLI
```bash
npm install -g netlify-cli
```

### Step 2: Login
```bash
netlify login
```

### Step 3: Initialize Site
```bash
cd c:\project\portfolio
netlify init
```

Follow the prompts:
- Create & configure a new site
- Choose your team
- Enter site name
- Build command: `npm run build`
- Publish directory: `.next`

### Step 4: Deploy
```bash
netlify deploy --prod
```

## Method 3: Drag and Drop (Quick Test)

1. **Build locally**:
```bash
npm run build
```

2. **Go to Netlify**:
   - Visit https://app.netlify.com/drop
   - Drag the `.next` folder onto the page
   - Wait for upload and deployment

**Note**: This method won't support continuous deployment.

## Environment Variables (If Needed Later)

If you add API keys or secrets:

1. Go to Site Settings → Environment variables
2. Click "Add a variable"
3. Enter key and value
4. Redeploy site

## Continuous Deployment

Once connected to GitHub:
- Every push to `main` branch automatically deploys
- Pull requests create preview deployments
- Easy rollback to previous deployments

## Troubleshooting

### Build Fails
**Check**:
- Build logs in Netlify dashboard
- Ensure all dependencies are in package.json
- Test build locally: `npm run build`

### Site Loads but No Styles
**Fix**:
- Clear cache and redeploy in Netlify
- Verify tailwind.config.ts paths are correct

### 404 Errors on Refresh
**Fix**: Already configured in netlify.toml with Next.js plugin

## Post-Deployment Checklist

- [ ] Site loads correctly
- [ ] All sections visible with styling
- [ ] Navigation works
- [ ] Animations play smoothly
- [ ] Contact form works
- [ ] Links open correctly
- [ ] Mobile responsive (test on phone)
- [ ] Change site name to something memorable

## Share Your Portfolio

### Update LinkedIn
- Profile → Contact Info → Website
- Add: `https://your-site.netlify.app`

### Update GitHub Profile
- Settings → Public profile → Website
- Add portfolio URL

### Add to Resume
```
Portfolio: https://jai-adhithya.netlify.app
```

### Share on Social Media
```
Excited to share my new portfolio! 🚀
Built with Next.js, TypeScript, and Tailwind CSS.
Check it out: https://your-site.netlify.app

#WebDevelopment #Portfolio #NextJS #AI #DataScience
```

## Your Live URLs

After deployment, you'll have:
- **Netlify URL**: `https://your-site-name.netlify.app`
- **GitHub Repo**: `https://github.com/YOUR_USERNAME/YOUR_REPO`

## Monitoring & Analytics

### Netlify Analytics (Paid)
- Go to Site Settings → Analytics
- Enable for detailed visitor stats

### Free Alternative - Google Analytics
1. Get tracking ID from analytics.google.com
2. Add to environment variables
3. Update layout.tsx to include script

## Updating Your Portfolio

### Make Changes
1. Edit files locally
2. Test: `npm run dev`
3. Commit: `git add . && git commit -m "Update projects"`
4. Push: `git push`
5. Netlify auto-deploys in 2-3 minutes

## Cost

**Free Forever** includes:
- ✅ 100GB bandwidth/month
- ✅ Unlimited sites
- ✅ Continuous deployment
- ✅ HTTPS included
- ✅ Custom domain support

## Support Resources

- **Netlify Docs**: https://docs.netlify.com
- **Next.js on Netlify**: https://docs.netlify.com/frameworks/next-js/
- **Community Support**: https://answers.netlify.com

---

## Quick Command Reference

```bash
# Build locally
npm run build

# Deploy to Netlify (CLI)
netlify deploy --prod

# Check deployment status
netlify status

# Open site in browser
netlify open:site

# View logs
netlify logs
```

---

**Your portfolio is now ready to be deployed and shared with recruiters! 🎉**

Estimated deployment time: 5-10 minutes including GitHub setup.
