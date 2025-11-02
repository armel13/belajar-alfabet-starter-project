# T. Armel Fahlevi - Data Analyst Portfolio

A clean, modern, and minimalistic portfolio website built with Next.js and Tailwind CSS, designed to showcase data analysis skills and projects for job applications.

## 🌟 Features

- **Responsive Design**: Fully responsive across all devices (desktop, tablet, mobile)
- **Modern UI**: Clean and professional design with smooth animations
- **Fast Performance**: Built with Next.js 15 for optimal performance
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Easy to Customize**: Well-structured code with clear comments

## 📄 Pages

1. **Home** - Hero section with introduction and call-to-action buttons
2. **About** - Professional background, skills, and certifications
3. **Projects** - Showcase of 3 data analysis projects
4. **Contact** - Multiple contact methods (Email, LinkedIn, GitHub, WhatsApp)

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Font**: Inter (Google Fonts)

## 🚀 Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn

### Installation

1. Navigate to the project directory:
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

## 📝 Customization Guide

### 1. Personal Information

#### Contact Page (`app/contact/page.tsx`)
Replace the placeholder contact information:

```typescript
const contactMethods = [
  {
    name: "Email",
    value: "your.email@example.com", // ← Change this
    href: "mailto:your.email@example.com", // ← Change this
    // ...
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/your-profile", // ← Change this
    href: "https://linkedin.com/in/your-profile", // ← Change this
    // ...
  },
  {
    name: "GitHub",
    value: "github.com/your-username", // ← Change this
    href: "https://github.com/your-username", // ← Change this
    // ...
  },
  {
    name: "WhatsApp",
    value: "+62 XXX XXXX XXXX", // ← Change this
    href: "https://wa.me/62XXXXXXXXXX", // ← Change this (format: country code + number)
    // ...
  },
];
```

### 2. CV/Resume

1. Create or export your CV as a PDF
2. Name it: `T_Armel_Fahlevi_CV.pdf`
3. Place it in: `public/cv/`
4. Delete the `README.md` file in that directory

### 3. Projects

Edit the projects array in `app/projects/page.tsx`:

```typescript
const projects = [
  {
    id: 1,
    title: "Your Project Title",
    description: "Your project description...",
    technologies: ["Tool1", "Tool2"],
    highlights: [
      "Achievement 1",
      "Achievement 2",
    ],
    category: "Category Name",
  },
  // Add more projects...
];
```

### 4. Skills

Edit the skills array in `app/about/page.tsx`:

```typescript
const skills = [
  {
    name: "Skill Name",
    description: "Description of your proficiency",
    level: "Advanced", // or "Intermediate", "Beginner"
  },
  // Add more skills...
];
```

### 5. About Section

Edit the text content in `app/about/page.tsx` to reflect your personal background and motivations.

### 6. Colors

To change the accent color, edit `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    // Change these color values
    500: '#14b8a6', // Main accent color
    600: '#0d9488', // Darker shade
    // ...
  },
},
```

## 📦 Building for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

## 🚀 Deployment on Vercel

### Option 1: Deploy via Vercel CLI

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

### Option 2: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Vercel will auto-detect Next.js and configure everything
6. Click "Deploy"

### Environment Variables (if needed)

If you add any environment variables later, create a `.env.local` file:

```env
NEXT_PUBLIC_YOUR_VARIABLE=value
```

## 📁 Project Structure

```
portfolio/
├── app/
│   ├── about/
│   │   └── page.tsx          # About page
│   ├── contact/
│   │   └── page.tsx          # Contact page
│   ├── projects/
│   │   └── page.tsx          # Projects page
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── Navigation.tsx        # Navigation bar
│   └── Footer.tsx            # Footer
├── public/
│   └── cv/                   # Place your CV here
├── tailwind.config.ts        # Tailwind configuration
├── tsconfig.json             # TypeScript configuration
├── next.config.ts            # Next.js configuration
└── package.json              # Dependencies
```

## 🎨 Design Philosophy

- **Minimalistic**: Clean design without unnecessary elements
- **Professional**: Suitable for job applications and HR professionals
- **Accessible**: Proper contrast ratios and semantic HTML
- **Fast**: Optimized for performance and SEO

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🤝 Support

If you encounter any issues or have questions, feel free to:
- Check the Next.js documentation: [nextjs.org/docs](https://nextjs.org/docs)
- Check the Tailwind CSS documentation: [tailwindcss.com/docs](https://tailwindcss.com/docs)

## 📄 License

This project is open source and available for personal use.

---

**Built with ❤️ using Next.js and Tailwind CSS**
