# 🚀 Deployment Checklist

## Pre-Deployment

### Local Testing
- [ ] Run `npm install` successfully
- [ ] Run `npm run dev` - site loads at localhost:3000
- [ ] All sections visible and working
- [ ] Navigation menu works (desktop & mobile)
- [ ] Animations play smoothly
- [ ] Contact form opens email client
- [ ] Social media links work
- [ ] Scroll-to-top button appears
- [ ] Loading screen displays then fades
- [ ] Test responsive design (Chrome DevTools)

### Content Verification
- [ ] Name spelled correctly: "Jai Adhithya K"
- [ ] Email: jaiadhithya.k2024aids@sece.ac.in
- [ ] Phone: +91 7010396592
- [ ] LinkedIn: https://www.linkedin.com/in/jai-adhithya-65b983328/
- [ ] GitHub: https://github.com/adhithya2525
- [ ] CGPA: 7.8
- [ ] College: Sri Eswar College of Engineering
- [ ] All project descriptions accurate
- [ ] All achievements listed correctly

### Add Resume PDF
- [ ] Create public folder: `mkdir public`
- [ ] Add your resume as `public/resume.pdf`
- [ ] Verify download button works

### Build Test
- [ ] Run `npm run build` successfully
- [ ] No TypeScript errors
- [ ] No build warnings
- [ ] Run `npm start` - production build works

## Vercel Deployment

### Option A: Vercel CLI
```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel --prod
```

### Option B: GitHub Integration (Recommended)

#### 1. Create GitHub Repository
- [ ] Go to github.com
- [ ] Click "New repository"
- [ ] Name: "portfolio" or "jai-adhithya-portfolio"
- [ ] Set to Public or Private
- [ ] Don't initialize with README (we have one)
- [ ] Click "Create repository"

#### 2. Push Code to GitHub
```bash
# Navigate to project
cd c:\project\portfolio

# Initialize git
git init

# Add all files
git add .

# Commit
git commit -m "Initial commit: Portfolio website"

# Add remote (replace YOUR_USERNAME and YOUR_REPO)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# Rename branch to main
git branch -M main

# Push
git push -u origin main
```

#### 3. Deploy on Vercel
- [ ] Go to https://vercel.com
- [ ] Sign up/Login (use GitHub account)
- [ ] Click "New Project"
- [ ] Click "Import" next to your repository
- [ ] Vercel auto-detects Next.js - no configuration needed
- [ ] Click "Deploy"
- [ ] Wait 2-3 minutes for deployment

## Post-Deployment

### Verify Production Site
- [ ] Site loads correctly
- [ ] All animations work
- [ ] Navigation functions properly
- [ ] Contact form works
- [ ] Resume downloads (if added)
- [ ] Links open correctly
- [ ] Mobile responsive
- [ ] Fast loading speed

### Performance Check
- [ ] Run Google PageSpeed Insights: https://pagespeed.web.dev/
- [ ] Aim for 90+ scores
- [ ] Check mobile & desktop scores

### SEO Verification
- [ ] Google search: `site:your-domain.vercel.app`
- [ ] Check meta description appears
- [ ] Verify title is correct

## Custom Domain (Optional)

### Purchase Domain
- [ ] Buy domain from: Namecheap, GoDaddy, or Google Domains
- [ ] Recommended: jaiadhithya.com or jai-adhithya.dev

### Add to Vercel
- [ ] Go to Vercel Dashboard
- [ ] Select your project
- [ ] Click "Settings" → "Domains"
- [ ] Click "Add"
- [ ] Enter your domain
- [ ] Follow DNS configuration instructions
- [ ] Wait for DNS propagation (can take 24-48 hours)

## Share Your Portfolio

### Update LinkedIn
- [ ] Go to LinkedIn profile
- [ ] Click "Edit intro"
- [ ] Add website URL
- [ ] Post announcement: "Excited to share my new portfolio website!"

### Update GitHub Profile
- [ ] Go to github.com/YOUR_USERNAME
- [ ] Click "Edit profile"
- [ ] Add portfolio URL to website field
- [ ] Pin the repository

### Update Resume
- [ ] Add portfolio URL to resume header
- [ ] Format: "Portfolio: your-url.vercel.app"

### Email Signature
```
Jai Adhithya K
AI & Data Science Engineer
📧 jaiadhithya.k2024aids@sece.ac.in
🌐 your-url.vercel.app
💼 linkedin.com/in/jai-adhithya-65b983328
```

### Apply to Jobs
- [ ] Include portfolio URL in job applications
- [ ] Mention in cover letters
- [ ] Share with recruiters on LinkedIn
- [ ] Add to InternShala/Indeed profiles

## Maintenance

### Regular Updates
- [ ] Update projects as you complete new ones
- [ ] Add new certifications
- [ ] Update coding statistics monthly
- [ ] Add blog posts (future feature)

### Monitor Performance
- [ ] Check Vercel Analytics dashboard weekly
- [ ] Review visitor metrics
- [ ] Track which sections get most attention

### Keep Dependencies Updated
```bash
# Check for updates (every 3 months)
npm outdated

# Update packages
npm update
```

## Troubleshooting

### Build Fails
- Check for TypeScript errors: `npm run build`
- Verify all imports are correct
- Check console for error messages

### Site Not Loading
- Check Vercel deployment logs
- Verify DNS settings (if using custom domain)
- Clear browser cache

### Animations Not Working
- Check browser console for errors
- Verify Framer Motion is installed: `npm list framer-motion`

### Slow Loading
- Optimize images (if added)
- Check Vercel Analytics for issues
- Run Lighthouse audit

## Success Indicators

You're ready when:
✅ Site loads in < 2 seconds
✅ Mobile responsive works perfectly
✅ All links functional
✅ No console errors
✅ 90+ Lighthouse scores
✅ Resume downloadable
✅ Contact form works
✅ Shared on LinkedIn & GitHub

## Important URLs

- **Vercel Dashboard**: https://vercel.com/dashboard
- **GitHub Repo**: https://github.com/YOUR_USERNAME/YOUR_REPO
- **Production Site**: https://your-project.vercel.app
- **PageSpeed Insights**: https://pagespeed.web.dev/
- **GTmetrix**: https://gtmetrix.com/

## Quick Commands Reference

```bash
# Development
npm run dev          # Start dev server
npm run build        # Build for production
npm start            # Start production server
npm run lint         # Run linter

# Deployment
vercel               # Deploy to preview
vercel --prod        # Deploy to production

# Git
git status           # Check changes
git add .            # Stage all changes
git commit -m "msg"  # Commit changes
git push             # Push to GitHub
```

## Support Resources

- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs
- **Tailwind Docs**: https://tailwindcss.com/docs
- **Framer Motion**: https://www.framer.com/motion/

---

**Follow this checklist and your portfolio will be live and impressing recruiters in no time! 🎉**
