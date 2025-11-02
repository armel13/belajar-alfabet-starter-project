# Quick Start Guide

Get your portfolio up and running in 5 minutes!

## Step 1: Install Dependencies

```bash
npm install
```

## Step 2: Customize Your Information

### Update Contact Info (REQUIRED)

Open `/app/contact/page.tsx` and replace:

```typescript
const contactInfo = {
  email: 'your.email@example.com',           // ← Your email
  linkedin: 'https://linkedin.com/in/...',   // ← Your LinkedIn
  github: 'https://github.com/...',          // ← Your GitHub
  whatsapp: 'https://wa.me/...',             // ← Your WhatsApp
};
```

### Add Your Resume (REQUIRED)

Replace `public/resume.pdf` with your actual CV/resume file.

## Step 3: Run Locally

```bash
npm run dev
```

Visit: http://localhost:3000

## Step 4: Deploy to Vercel

### Option A: GitHub + Vercel Dashboard (Easiest)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "My portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Sign in with GitHub
   - Click "Add New Project"
   - Select your repository
   - Click "Deploy"

### Option B: Vercel CLI (Fastest)

```bash
npm install -g vercel
vercel login
vercel
```

## Step 5: Share Your Portfolio

Your site will be live at: `https://your-project.vercel.app`

---

## What to Customize Next

1. **Projects** (`/app/projects/page.tsx`) - Replace dummy projects
2. **About** (`/app/about/page.tsx`) - Update your story and skills
3. **Home** (`/app/page.tsx`) - Personalize the headline

## Need Help?

- **Customization**: See [INSTRUCTIONS.md](./INSTRUCTIONS.md)
- **Deployment**: See [DEPLOY.md](./DEPLOY.md)
- **Issues**: Check the README.md

---

**That's it! Your portfolio is ready to go.**
