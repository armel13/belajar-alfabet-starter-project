# Deployment Guide for Vercel

This guide will help you deploy your portfolio website to Vercel.

## Prerequisites

- A GitHub account
- A Vercel account (sign up at [vercel.com](https://vercel.com))
- Git installed on your computer

## Step 1: Prepare Your Repository

1. **Initialize Git** (if not already done):
   ```bash
   cd portfolio
   git init
   ```

2. **Add all files**:
   ```bash
   git add .
   ```

3. **Commit your changes**:
   ```bash
   git commit -m "Initial commit: Portfolio website"
   ```

4. **Create a GitHub repository**:
   - Go to [github.com](https://github.com)
   - Click "New repository"
   - Name it (e.g., "portfolio" or "data-analyst-portfolio")
   - Don't initialize with README (you already have one)
   - Click "Create repository"

5. **Push to GitHub**:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git branch -M main
   git push -u origin main
   ```

## Step 2: Deploy to Vercel

### Option A: Deploy via Vercel Dashboard (Recommended)

1. **Go to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Sign in or create an account

2. **Import Project**:
   - Click "Add New..." → "Project"
   - Click "Import Git Repository"
   - Select your GitHub repository

3. **Configure Project**:
   - **Framework Preset**: Next.js (auto-detected)
   - **Root Directory**: `./` (leave as default)
   - **Build Command**: `npm run build` (auto-filled)
   - **Output Directory**: `.next` (auto-filled)
   - **Install Command**: `npm install` (auto-filled)

4. **Deploy**:
   - Click "Deploy"
   - Wait 1-2 minutes for deployment to complete
   - Your site will be live at: `https://your-project-name.vercel.app`

### Option B: Deploy via Vercel CLI

1. **Install Vercel CLI**:
   ```bash
   npm install -g vercel
   ```

2. **Login to Vercel**:
   ```bash
   vercel login
   ```

3. **Deploy**:
   ```bash
   cd portfolio
   vercel
   ```

4. **Follow the prompts**:
   - Set up and deploy? **Y**
   - Which scope? Select your account
   - Link to existing project? **N**
   - What's your project's name? Enter a name
   - In which directory is your code located? **./`**
   - Want to override settings? **N**

5. **Production Deployment**:
   ```bash
   vercel --prod
   ```

## Step 3: Custom Domain (Optional)

1. **In Vercel Dashboard**:
   - Go to your project
   - Click "Settings" → "Domains"
   - Add your custom domain
   - Follow DNS configuration instructions

## Step 4: Update Contact Information

Before deploying, make sure to update:

1. **Contact details** in `app/contact/page.tsx`:
   - Email address
   - LinkedIn URL
   - GitHub URL
   - WhatsApp number

2. **CV file** in `public/cv/`:
   - Add your actual CV PDF
   - Name it: `T_Armel_Fahlevi_CV.pdf`

## Automatic Deployments

Once connected to GitHub, Vercel will automatically:
- Deploy every push to the `main` branch
- Create preview deployments for pull requests
- Show deployment status in GitHub

## Environment Variables (If Needed)

If you add environment variables later:

1. **In Vercel Dashboard**:
   - Go to your project
   - Click "Settings" → "Environment Variables"
   - Add your variables
   - Redeploy for changes to take effect

2. **In your code**:
   - Use `process.env.NEXT_PUBLIC_YOUR_VARIABLE`
   - Variables starting with `NEXT_PUBLIC_` are exposed to the browser

## Troubleshooting

### Build Fails

1. **Check build logs** in Vercel dashboard
2. **Test locally**:
   ```bash
   npm run build
   ```
3. **Common issues**:
   - Missing dependencies: Run `npm install`
   - TypeScript errors: Check your code
   - Environment variables: Add them in Vercel settings

### Site Not Updating

1. **Clear cache**: Redeploy from Vercel dashboard
2. **Check deployment status**: Ensure deployment succeeded
3. **Hard refresh browser**: Ctrl+Shift+R (Windows) or Cmd+Shift+R (Mac)

### 404 Errors

- Ensure all pages are in the correct directories
- Check that file names are lowercase
- Verify routes in navigation links

## Performance Optimization

Your site is already optimized, but you can:

1. **Add images**: Use Next.js `<Image>` component
2. **Enable analytics**: Add Vercel Analytics
3. **Monitor performance**: Use Vercel Speed Insights

## Updating Your Site

1. **Make changes locally**
2. **Test**:
   ```bash
   npm run build
   npm start
   ```
3. **Commit and push**:
   ```bash
   git add .
   git commit -m "Update: description of changes"
   git push
   ```
4. **Vercel auto-deploys** your changes

## Support

- **Vercel Docs**: [vercel.com/docs](https://vercel.com/docs)
- **Next.js Docs**: [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel Support**: [vercel.com/support](https://vercel.com/support)

---

**Your portfolio is now live! 🎉**

Share your URL with potential employers and on your resume.
