# T. Armel Fahlevi - Data Analyst Portfolio

A modern, clean, and responsive portfolio website built with Next.js and Tailwind CSS.

![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=flat-square&logo=next.js)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38B2AC?style=flat-square&logo=tailwind-css)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=flat-square&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## Features

- **Modern Design**: Clean and minimalistic UI with smooth transitions
- **Fully Responsive**: Optimized for desktop, tablet, and mobile devices
- **Fast Performance**: Built with Next.js for optimal loading speed
- **SEO Optimized**: Proper meta tags and semantic HTML
- **Easy to Customize**: Well-structured code with detailed comments
- **Dark Mode Ready**: Structure supports easy dark mode implementation

## Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) - React framework with App Router
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Fonts**: [Inter](https://fonts.google.com/specimen/Inter) - Clean, modern typography
- **Deployment**: [Vercel](https://vercel.com/) - Optimized hosting platform

## Project Structure

```
portfolio/
├── app/                      # Next.js App Router pages
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Home page
│   ├── globals.css          # Global styles and Tailwind
│   ├── about/
│   │   └── page.tsx         # About page
│   ├── projects/
│   │   └── page.tsx         # Projects showcase
│   └── contact/
│       └── page.tsx         # Contact information
├── components/
│   └── Navigation.tsx       # Responsive navigation bar
├── public/
│   └── resume.pdf           # CV/Resume file
├── INSTRUCTIONS.md          # Detailed customization guide
└── DEPLOY.md               # Vercel deployment guide
```

## Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone or download this repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## Customization

**IMPORTANT**: Before deploying, customize the following:

### 1. Update Contact Information
Edit `/app/contact/page.tsx`:
```typescript
const contactInfo = {
  email: 'your.email@example.com',
  linkedin: 'https://linkedin.com/in/your-profile',
  github: 'https://github.com/your-username',
  whatsapp: 'https://wa.me/6281234567890',
};
```

### 2. Replace Resume/CV
- Add your PDF resume to `/public/resume.pdf`

### 3. Update Projects
Edit `/app/projects/page.tsx` with your actual projects

### 4. Modify Skills
Edit `/app/about/page.tsx` to update your skills and experience

For detailed customization instructions, see **[INSTRUCTIONS.md](./INSTRUCTIONS.md)**

## Deployment

Deploy to Vercel in 3 steps:

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Deploy with one click

For detailed deployment instructions, see **[DEPLOY.md](./DEPLOY.md)**

## Pages Overview

### Home (`/`)
- Hero section with introduction
- Call-to-action buttons (View Work, Download CV)
- Key features showcase
- Smooth scroll animations

### About (`/about`)
- Professional background
- Why Data Analytics section
- Technical skills with progress bars
- Certifications

### Projects (`/projects`)
- Showcase of 3 data analysis projects
- Project details, tools, and highlights
- Call-to-action to contact

### Contact (`/contact`)
- Email, LinkedIn, GitHub, WhatsApp links
- Interactive contact cards
- Professional layout

## Key Features

- **Responsive Navigation**: Mobile-friendly hamburger menu
- **Smooth Scrolling**: Seamless page transitions
- **Accessibility**: Semantic HTML and ARIA labels
- **Performance**: Optimized images and code splitting
- **TypeScript**: Type-safe development
- **Modern Fonts**: Inter font for clean typography

## Performance

This portfolio is optimized for:
- **Fast Loading**: Next.js static generation
- **SEO**: Proper meta tags and structure
- **Mobile**: Responsive design
- **Accessibility**: WCAG compliant

Expected Lighthouse scores:
- Performance: 95+
- Accessibility: 100
- Best Practices: 100
- SEO: 100

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## Contributing

This is a personal portfolio template. Feel free to:
- Fork and customize for your own use
- Report bugs or issues
- Suggest improvements

## License

This project is open source and available under the MIT License.

## Support

For questions or issues:
- Read [INSTRUCTIONS.md](./INSTRUCTIONS.md) for customization help
- Read [DEPLOY.md](./DEPLOY.md) for deployment help
- Check [Next.js Documentation](https://nextjs.org/docs)
- Check [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## Author

**T. Armel Fahlevi**
- Data Analyst
- Passionate about transforming data into insights

---

**Built with** ❤️ **using Next.js and Tailwind CSS**

**Ready to deploy?** See [DEPLOY.md](./DEPLOY.md) for deployment instructions.
