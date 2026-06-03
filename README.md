# Jai Adhithya K - Personal Portfolio

A modern, premium portfolio website showcasing AI & Data Science engineering skills, projects, and achievements.

## 🚀 Tech Stack

- **Framework:** Next.js 15
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Typography:** Inter (Google Fonts)

## ✨ Features

- 🌙 Dark mode by default with glassmorphism effects
- 🎨 Gradient color scheme with smooth animations
- 📱 Fully responsive design (mobile, tablet, desktop)
- ⚡ Fast loading with Next.js optimizations
- 🎯 SEO optimized
- ♿ Accessibility compliant
- 🎭 Smooth scroll and section transitions
- 📊 Interactive skill progress bars
- 🏆 Animated achievement cards
- 💼 Detailed project showcases
- 📧 Functional contact form
- 🔝 Back-to-top button
- 🎬 Loading screen animation
- 🌊 Animated background effects

## 📂 Project Structure

```
portfolio/
├── page.tsx              # Main page component
├── layout.tsx            # Root layout with metadata
├── globals.css           # Global styles and Tailwind directives
├── Hero.tsx              # Hero section with typing animation
├── About.tsx             # About section with highlights
├── Education.tsx         # Education timeline
├── Skills.tsx            # Skills with progress bars
├── Projects.tsx          # Project showcase cards
├── Achievements.tsx      # Awards and competitions
├── Certifications.tsx    # Professional certifications
├── CodingProfiles.tsx    # Coding platform statistics
├── Contact.tsx           # Contact form and info
├── Navbar.tsx            # Navigation bar
├── BackToTop.tsx         # Scroll to top button
├── AnimatedBackground.tsx # Background animations
├── LoadingScreen.tsx     # Initial loading screen
├── package.json          # Dependencies
├── tsconfig.json         # TypeScript configuration
├── tailwind.config.ts    # Tailwind CSS configuration
├── postcss.config.js     # PostCSS configuration
└── next.config.js        # Next.js configuration
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18.x or higher
- npm or yarn package manager

### Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```

3. **Open Browser**
   Navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
npm start
```

## 🌐 Deployment to Vercel

### Method 1: Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

### Method 2: GitHub Integration (Recommended)

1. Push code to GitHub repository
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure settings
6. Click "Deploy"

Your site will be live at `https://your-project-name.vercel.app`

### Custom Domain (Optional)

1. Go to Project Settings in Vercel Dashboard
2. Navigate to "Domains"
3. Add your custom domain
4. Update DNS records as instructed

## 📝 Content Customization

All content is extracted from `resume.md` and professionally rewritten. To update:

1. **Personal Information:** Update contact details in `Contact.tsx` and `Hero.tsx`
2. **Projects:** Modify project data in `Projects.tsx`
3. **Skills:** Update skill categories and levels in `Skills.tsx`
4. **Achievements:** Edit achievements array in `Achievements.tsx`
5. **Coding Profiles:** Update statistics in `CodingProfiles.tsx`

## 🎨 Color Customization

Edit `tailwind.config.ts` to change the color scheme:

```typescript
colors: {
  primary: "#3b82f6",    // Blue
  secondary: "#8b5cf6",  // Purple
  accent: "#06b6d4",     // Cyan
}
```

## 🔧 Future Improvements

- [ ] Add blog section for technical articles
- [ ] Integrate real-time LeetCode API for live stats
- [ ] Add dark/light mode toggle
- [ ] Implement project filtering by technology
- [ ] Add animated page transitions
- [ ] Include testimonials section
- [ ] Add analytics integration (Google Analytics/Vercel Analytics)
- [ ] Create PDF resume auto-generator
- [ ] Add multilingual support
- [ ] Implement progressive web app (PWA) features

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for personal use.

## 👤 Author

**Jai Adhithya K**
- Email: jaiadhithya.k2024aids@sece.ac.in
- LinkedIn: [jai-adhithya-65b983328](https://www.linkedin.com/in/jai-adhithya-65b983328/)
- GitHub: [adhithya2525](https://github.com/adhithya2525)

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
