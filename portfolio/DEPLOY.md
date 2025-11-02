# Deployment Guide for Vercel

This guide will help you deploy your portfolio website to Vercel in minutes.

## Prerequisites

- A GitHub account (or GitLab/Bitbucket)
- A Vercel account (free tier is sufficient)

## Deployment Steps

### Method 1: Deploy with Vercel Dashboard (Recommended)

1. **Push Your Code to GitHub**

   First, initialize git and push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Data Analyst Portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

2. **Connect to Vercel**

   - Go to [vercel.com](https://vercel.com)
   - Click "Sign Up" (or "Log In" if you have an account)
   - Sign in with your GitHub account
   - Authorize Vercel to access your repositories

3. **Import Your Project**

   - Click "Add New Project" or "Import Project"
   - Select your portfolio repository from the list
   - Vercel will automatically detect it's a Next.js project

4. **Configure Project Settings**

   - **Project Name**: Choose a name (e.g., `armel-portfolio`)
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: Leave as `./` (default)
   - **Build Command**: `npm run build` (default)
   - **Output Directory**: `.next` (default)
   - Click "Deploy"

5. **Wait for Deployment**

   Vercel will build and deploy your site. This takes about 1-2 minutes.

6. **Access Your Live Site**

   Once deployed, you'll get a URL like:
   - `https://your-project-name.vercel.app`
   - You can also add a custom domain later

### Method 2: Deploy with Vercel CLI

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**
   ```bash
   vercel login
   ```

3. **Deploy**
   ```bash
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy: Yes
   - Which scope: Select your account
   - Link to existing project: No
   - Project name: Enter your desired name
   - In which directory: `./` (press Enter)
   - Auto-detected settings: Yes

5. **Production Deployment**
   ```bash
   vercel --prod
   ```

### Method 3: GitHub Actions (Advanced)

Create `.github/workflows/deploy.yml` for automatic deployments on push:

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
```

## Post-Deployment Steps

### 1. Update Your Contact Information

Before sharing your portfolio, make sure to update:
- Email in `/app/contact/page.tsx`
- LinkedIn URL
- GitHub URL
- WhatsApp number

### 2. Add Your Resume

Replace `public/resume.pdf` with your actual CV/resume file.

### 3. Customize Content

- Update your personal information
- Replace dummy projects with real ones
- Update skills and certifications

### 4. Test Your Live Site

Visit your deployed URL and check:
- All pages load correctly
- Navigation works
- Contact links are correct
- Resume downloads properly
- Responsive design on mobile

### 5. Custom Domain (Optional)

To add a custom domain:

1. Go to your Vercel dashboard
2. Select your project
3. Go to "Settings" → "Domains"
4. Add your custom domain
5. Update your DNS settings as instructed by Vercel

Example domains:
- `www.armelfahlevi.com`
- `armel.dev`
- `dataanalyst-armel.com`

## Environment Variables (If Needed)

If you need to add environment variables:

1. Go to Vercel dashboard
2. Select your project
3. Go to "Settings" → "Environment Variables"
4. Add your variables
5. Redeploy

## Automatic Deployments

Once connected to GitHub:

- **Push to main branch** = Automatic production deployment
- **Push to other branches** = Preview deployments
- Each pull request gets its own preview URL

## Troubleshooting

### Build Failed

**Error**: Build fails with TypeScript errors
- **Solution**: Run `npm run build` locally to fix errors first

**Error**: Module not found
- **Solution**: Ensure all dependencies are in `package.json`

### Deployment Issues

**Issue**: Site shows 404
- **Solution**: Check that your pages are in the correct `app/` directory structure

**Issue**: Images not loading
- **Solution**: Ensure images are in `/public` folder and referenced correctly

**Issue**: Styles not applying
- **Solution**: Check Tailwind CSS configuration and `globals.css`

### Performance Optimization

After deployment, you can:

1. **Enable Analytics**: Go to "Analytics" in Vercel dashboard
2. **Check Performance**: Use Lighthouse or PageSpeed Insights
3. **Optimize Images**: Convert to WebP format
4. **Enable Caching**: Vercel handles this automatically for static assets

## Monitoring Your Site

### Vercel Analytics (Free)

- Go to your project dashboard
- Click "Analytics"
- View page views, top pages, and performance metrics

### Performance Monitoring

- Use [PageSpeed Insights](https://pagespeed.web.dev/)
- Check mobile and desktop scores
- Next.js sites typically score 90+ on Vercel

## Updating Your Portfolio

To update your live site:

1. Make changes locally
2. Commit and push to GitHub:
   ```bash
   git add .
   git commit -m "Update portfolio content"
   git push
   ```
3. Vercel automatically deploys the changes
4. Check the live site in 1-2 minutes

## Rollback (If Needed)

If something goes wrong:

1. Go to Vercel dashboard
2. Select your project
3. Go to "Deployments"
4. Find a previous working deployment
5. Click "..." → "Promote to Production"

## Best Practices

1. **Test Locally First**: Always run `npm run build` before pushing
2. **Use Branches**: Create feature branches for major changes
3. **Check Preview URLs**: Review preview deployments before merging
4. **Keep Dependencies Updated**: Run `npm update` regularly
5. **Monitor Performance**: Check analytics and optimize as needed

## Cost

- **Vercel Free Tier**:
  - Unlimited personal projects
  - Automatic HTTPS
  - 100 GB bandwidth/month
  - Serverless functions
  - Perfect for portfolio sites

## Support

- [Vercel Documentation](https://vercel.com/docs)
- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Community](https://github.com/vercel/vercel/discussions)

---

## Quick Reference Commands

```bash
# Run locally
npm run dev          # Start development server
npm run build        # Build for production
npm start            # Run production build locally

# Deploy with Vercel CLI
vercel               # Deploy preview
vercel --prod        # Deploy to production

# Git commands
git add .
git commit -m "Your message"
git push
```

---

**Ready to Deploy?** Follow Method 1 above for the easiest deployment process!
