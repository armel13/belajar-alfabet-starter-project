# 🚀 Quick Start Guide

Get your portfolio live in 5 simple steps!

---

## Step 1: Update Contact Information ⚡

**File**: `app/contact/page.tsx`

Find and replace these lines (around line 4-30):

```typescript
value: "armel.fahlevi@example.com"     → Your email
value: "linkedin.com/in/armel-fahlevi" → Your LinkedIn
value: "github.com/armel-fahlevi"      → Your GitHub
value: "+62 XXX XXXX XXXX"             → Your WhatsApp
```

**Important**: Also update the `href` values!

---

## Step 2: Add Your CV 📄

1. Export your CV as PDF
2. Name it: `T_Armel_Fahlevi_CV.pdf`
3. Put it in: `public/cv/`
4. Delete the README.md in that folder

---

## Step 3: Test Locally 🧪

```bash
cd portfolio
npm run build
```

✅ Should see: "Compiled successfully"

---

## Step 4: Push to GitHub 📤

```bash
git init
git add .
git commit -m "Initial commit: Portfolio website"
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

---

## Step 5: Deploy to Vercel 🌐

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Select your repository
5. Click "Deploy"
6. Wait 2 minutes
7. **Done!** 🎉

Your site is live at: `https://your-project.vercel.app`

---

## Optional: Customize Further 🎨

Want to change more? See:
- **CUSTOMIZATION.md** - Detailed customization guide
- **README.md** - Full documentation

---

## Need Help? 🆘

**Build fails?**
- Check for typos in contact info
- Make sure all quotes and commas are correct

**Can't push to GitHub?**
- Create repository on GitHub first
- Use correct repository URL

**Deployment issues?**
- Check Vercel dashboard for error logs
- Ensure build passes locally first

---

## What's Next? 📈

After deployment:
- Share your URL on LinkedIn
- Add it to your resume
- Update regularly with new projects
- Monitor with Vercel Analytics (optional)

---

**That's it! Your portfolio is live! 🎊**

*Total time: ~15 minutes*
