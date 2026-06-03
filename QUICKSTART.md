# 🚀 Quick Start Guide

## Prerequisites Check
```bash
node --version  # Should be 18.x or higher
npm --version   # Should be 9.x or higher
```

## Installation Steps

### 1. Navigate to Project Directory
```bash
cd c:\project\portfolio
```

### 2. Install Dependencies
```bash
npm install
```

This will install:
- next (^15.0.0)
- react (^18.3.0)
- react-dom (^18.3.0)
- framer-motion (^11.0.0)
- lucide-react (^0.344.0)
- react-type-animation (^3.2.0)
- typescript (^5.3.0)
- tailwindcss (^3.4.0)
- And all their dependencies

### 3. Run Development Server
```bash
npm run dev
```

The site will be available at: `http://localhost:3000`

### 4. Build for Production
```bash
npm run build
```

### 5. Start Production Server
```bash
npm start
```

## File Structure Verification

Your project should have this structure:
```
portfolio/
├── page.tsx                  # Main home page
├── layout.tsx                # Root layout with SEO
├── globals.css               # Global styles
├── Hero.tsx                  # Hero section
├── About.tsx                 # About section
├── Education.tsx             # Education timeline
├── Skills.tsx                # Skills with progress bars
├── Projects.tsx              # Project showcase
├── Achievements.tsx          # Awards and achievements
├── Certifications.tsx        # Certifications list
├── CodingProfiles.tsx        # Coding platform stats
├── Contact.tsx               # Contact form
├── Navbar.tsx                # Navigation bar
├── BackToTop.tsx             # Scroll to top button
├── AnimatedBackground.tsx    # Background animations
├── LoadingScreen.tsx         # Loading screen
├── package.json              # Dependencies
├── tsconfig.json             # TypeScript config
├── tailwind.config.ts        # Tailwind config
├── postcss.config.js         # PostCSS config
├── next.config.js            # Next.js config
├── .gitignore                # Git ignore rules
├── README.md                 # Documentation
├── ARCHITECTURE.md           # Architecture details
└── resume.md                 # Your resume data
```

## ⚠️ Important Notes

### Component Location
All component files (Hero.tsx, About.tsx, etc.) should be in the root of the portfolio directory, not in subdirectories. This is a simplified structure.

### For Production Use
For a production-ready structure, you should organize as:
```
portfolio/
├── src/
│   ├── app/
│   │   ├── page.tsx
│   │   ├── layout.tsx
│   │   └── globals.css
│   └── components/
│       ├── Hero.tsx
│       ├── About.tsx
│       └── ... (other components)
├── public/
│   └── resume.pdf
└── ... (config files)
```

### Moving to Proper Structure (Optional)

If you want to organize properly:

1. Create folders:
```bash
mkdir src
mkdir src\app
mkdir src\components
mkdir public
```

2. Move files:
- Move `page.tsx`, `layout.tsx`, `globals.css` to `src/app/`
- Move all component files (Hero.tsx, About.tsx, etc.) to `src/components/`
- Add your resume PDF to `public/` as `resume.pdf`

3. Update imports in `page.tsx`:
```typescript
import Hero from '@/components/Hero';
import About from '@/components/About';
// ... etc
```

## Common Issues & Solutions

### Issue: Module not found
**Solution**: Make sure all dependencies are installed:
```bash
npm install
```

### Issue: TypeScript errors
**Solution**: Check that tsconfig.json paths are correct. If using src/ structure, paths should be:
```json
"paths": {
  "@/*": ["./src/*"]
}
```

### Issue: Tailwind styles not working
**Solution**: Ensure globals.css is imported in layout.tsx:
```typescript
import "./globals.css";
```

### Issue: Animations not working
**Solution**: Verify framer-motion is installed:
```bash
npm list framer-motion
```

## Testing Checklist

After running `npm run dev`, verify:

- [ ] Page loads at localhost:3000
- [ ] Loading screen appears then fades
- [ ] Navigation bar is visible
- [ ] All sections render correctly
- [ ] Animations work on scroll
- [ ] Contact form submits (opens email client)
- [ ] Social media links work
- [ ] Back-to-top button appears on scroll
- [ ] Responsive design works (test with browser dev tools)

## Deploy to Vercel

### Method 1: Vercel CLI
```bash
npm i -g vercel
vercel login
vercel --prod
```

### Method 2: GitHub (Recommended)
1. Create GitHub repository
2. Push code:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin YOUR_GITHUB_URL
git push -u origin main
```
3. Go to vercel.com
4. Click "New Project"
5. Import your GitHub repo
6. Click "Deploy"

## Next Steps

1. **Add Resume PDF**: Place your resume.pdf in the `public/` folder
2. **Update Contact Info**: Verify all contact details are correct
3. **Test Thoroughly**: Check all links and functionality
4. **Deploy**: Push to Vercel for production
5. **Share**: Share your portfolio URL with recruiters!

## Getting Help

If you encounter issues:
1. Check the console for error messages
2. Verify all files are in correct locations
3. Ensure Node.js and npm are updated
4. Review the README.md and ARCHITECTURE.md
5. Check Next.js documentation: https://nextjs.org/docs

---

**Your portfolio is ready to impress recruiters! 🎉**
