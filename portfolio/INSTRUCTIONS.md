# T. Armel Fahlevi - Data Analyst Portfolio

A clean, modern, and minimalistic portfolio website built with Next.js and Tailwind CSS.

## 🎯 Features

- **Responsive Design**: Fully responsive and mobile-friendly
- **Modern UI**: Clean and minimalistic design with smooth transitions
- **Fast Performance**: Built with Next.js for optimal loading speed
- **Easy to Customize**: Well-structured code with comments for easy modifications

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with navigation
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── projects/
│   │   └── page.tsx         # Projects page
│   └── contact/
│       └── page.tsx         # Contact page
├── components/
│   └── Navigation.tsx       # Navigation component
├── public/
│   └── resume.pdf           # Your CV/resume file (REPLACE THIS)
└── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Navigate to the portfolio directory:
```bash
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## ✏️ Customization Guide

### 1. Replace Your Resume/CV

Replace the placeholder file in `public/resume.pdf` with your actual PDF resume.

### 2. Update Contact Information

Edit `/app/contact/page.tsx` and replace the placeholder contact information:

```typescript
const contactInfo = {
  email: 'your.email@example.com',           // Your email address
  linkedin: 'https://linkedin.com/in/your-profile',  // Your LinkedIn URL
  github: 'https://github.com/your-username',        // Your GitHub URL
  whatsapp: 'https://wa.me/6281234567890',          // Your WhatsApp link
};
```

### 3. Update Personal Information

**Navigation Brand Name** (`/components/Navigation.tsx`):
- Line 24: Update "T. Armel Fahlevi" to your name

**Page Titles and Content**:
- Home page (`/app/page.tsx`): Update name and descriptions
- About page (`/app/about/page.tsx`): Update your background story
- Projects page (`/app/projects/page.tsx`): Replace with your actual projects
- Contact page (`/app/contact/page.tsx`): Update contact info (see step 2)

### 4. Customize Skills

Edit `/app/about/page.tsx` and modify the skills array:

```typescript
const skills = [
  { name: 'Python', level: 85 },      // Adjust skill name and level (0-100)
  { name: 'SQL', level: 80 },
  { name: 'Excel', level: 90 },
  { name: 'Power BI', level: 75 },
  // Add more skills as needed
];
```

### 5. Update Projects

Edit `/app/projects/page.tsx` and replace the dummy projects with your actual work:

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Project Title',
    category: 'Technology Stack',
    description: 'Detailed project description...',
    tools: ['Tool1', 'Tool2', 'Tool3'],
    highlights: [
      'Achievement 1',
      'Achievement 2',
      'Achievement 3',
    ],
  },
  // Add more projects...
];
```

### 6. Change Color Scheme

The default accent color is teal. To change it:

1. Open any page file (e.g., `/app/page.tsx`)
2. Find and replace color classes:
   - `bg-teal-600` → `bg-blue-600` (or any Tailwind color)
   - `text-teal-600` → `text-blue-600`
   - `hover:bg-teal-700` → `hover:bg-blue-700`
   - etc.

### 7. Update Metadata

Edit `/app/layout.tsx` to update SEO information:

```typescript
export const metadata: Metadata = {
  title: "Your Name - Data Analyst Portfolio",
  description: "Your custom description here.",
};
```

## 📦 Build for Production

To create an optimized production build:

```bash
npm run build
```

To test the production build locally:

```bash
npm start
```

## 🚀 Deploy to Vercel

### Option 1: Using Vercel CLI

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Deploy:
```bash
vercel
```

### Option 2: Using Vercel Dashboard

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket)
2. Go to [vercel.com](https://vercel.com)
3. Click "Add New Project"
4. Import your repository
5. Vercel will automatically detect Next.js and deploy

### Option 3: Using GitHub Integration

1. Push your code to GitHub
2. Connect your GitHub account to Vercel
3. Import the repository
4. Deploy with one click

## 📝 Important Notes

- **Resume**: Remember to replace `public/resume.pdf` with your actual CV
- **Contact Info**: Update all contact information in `/app/contact/page.tsx`
- **Images**: If you want to add profile pictures or project images, place them in the `/public` folder
- **Certificates**: Update the certificates section in `/app/about/page.tsx` with your actual credentials

## 🎨 Customization Tips

1. **Fonts**: The site uses Inter font. To change it, edit `/app/layout.tsx`
2. **Animations**: Smooth scroll is enabled by default via `scroll-smooth` class
3. **Mobile Menu**: The navigation automatically adapts to mobile screens
4. **Dark Mode**: Not implemented by default, but can be added using Tailwind's dark mode feature

## 🔧 Tech Stack

- **Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Deployment**: Optimized for Vercel

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🆘 Troubleshooting

**Issue**: Links not working
- Solution: Make sure you're using Next.js `<Link>` component for internal navigation

**Issue**: Resume download not working
- Solution: Ensure `resume.pdf` exists in the `/public` folder

**Issue**: Styles not applying
- Solution: Run `npm run dev` again or check for Tailwind CSS syntax errors

## 📄 License

This template is free to use for your personal portfolio.

## 🤝 Support

For questions or issues with Next.js, visit:
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

---

**Built with Next.js and Tailwind CSS** | Ready to deploy on Vercel
