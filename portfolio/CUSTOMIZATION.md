# Customization Guide

This guide provides detailed instructions on how to customize your portfolio website.

## 🎯 Quick Start Checklist

Before deploying, update these essential items:

- [ ] Contact information (email, LinkedIn, GitHub, WhatsApp)
- [ ] Add your CV PDF file
- [ ] Update project descriptions (if needed)
- [ ] Update skills list (if needed)
- [ ] Update About section text
- [ ] Change accent color (optional)

---

## 📧 1. Contact Information

**File**: `app/contact/page.tsx`

**Line 2-35**: Update the `contactMethods` array

```typescript
const contactMethods = [
  {
    name: "Email",
    value: "armel.fahlevi@example.com", // ← CHANGE THIS
    href: "mailto:armel.fahlevi@example.com", // ← CHANGE THIS
    icon: "📧",
    description: "Send me an email anytime",
  },
  {
    name: "LinkedIn",
    value: "linkedin.com/in/armel-fahlevi", // ← CHANGE THIS
    href: "https://linkedin.com/in/armel-fahlevi", // ← CHANGE THIS
    icon: "💼",
    description: "Connect with me professionally",
  },
  {
    name: "GitHub",
    value: "github.com/armel-fahlevi", // ← CHANGE THIS
    href: "https://github.com/armel-fahlevi", // ← CHANGE THIS
    icon: "💻",
    description: "Check out my code repositories",
  },
  {
    name: "WhatsApp",
    value: "+62 XXX XXXX XXXX", // ← CHANGE THIS (display format)
    href: "https://wa.me/62XXXXXXXXXX", // ← CHANGE THIS (no spaces, no +)
    icon: "💬",
    description: "Message me directly",
  },
];
```

**WhatsApp Format Example**:
- If your number is: +62 812 3456 7890
- Display value: "+62 812 3456 7890"
- href link: "https://wa.me/6281234567890" (no spaces, no +)

---

## 📄 2. CV/Resume

**Location**: `public/cv/`

**Steps**:
1. Create or export your CV as a PDF
2. Name it exactly: `T_Armel_Fahlevi_CV.pdf`
3. Place it in the `public/cv/` directory
4. Delete the `README.md` file in that directory

**Note**: The CV is referenced in multiple places:
- Home page (Download CV button)
- Projects page (Download CV button)
- Contact page (Download CV button)

All buttons point to: `/cv/T_Armel_Fahlevi_CV.pdf`

---

## 🎨 3. Colors and Branding

**File**: `tailwind.config.ts`

**Lines 9-19**: Update the primary color palette

```typescript
colors: {
  primary: {
    50: '#f0fdfa',   // Lightest
    100: '#ccfbf1',
    200: '#99f6e4',
    300: '#5eead4',
    400: '#2dd4bf',
    500: '#14b8a6',  // Main color (used most)
    600: '#0d9488',  // Darker (hover states)
    700: '#0f766e',
    800: '#115e59',
    900: '#134e4a',  // Darkest
  },
},
```

**Popular Color Alternatives**:

**Blue** (Professional):
```typescript
500: '#3b82f6',
600: '#2563eb',
```

**Purple** (Creative):
```typescript
500: '#8b5cf6',
600: '#7c3aed',
```

**Green** (Growth):
```typescript
500: '#10b981',
600: '#059669',
```

**Orange** (Energetic):
```typescript
500: '#f59e0b',
600: '#d97706',
```

Use a color picker tool like [coolors.co](https://coolors.co) to generate palettes.

---

## 💼 4. Projects

**File**: `app/projects/page.tsx`

**Lines 2-50**: Update the `projects` array

```typescript
const projects = [
  {
    id: 1,
    title: "Your Project Title", // ← Project name
    description: "Detailed description of what you did...", // ← Full description
    technologies: ["Python", "SQL", "Tool3"], // ← Tools used
    highlights: [
      "Key achievement 1", // ← Important results
      "Key achievement 2",
      "Key achievement 3",
    ],
    category: "Data Analysis", // ← Project category
  },
  // Add more projects by copying this structure
];
```

**Tips**:
- Keep descriptions concise but informative (2-3 sentences)
- Use specific numbers in highlights (e.g., "Analyzed 50,000+ records")
- List 2-4 technologies per project
- Include 3-4 highlights per project

---

## 🛠️ 5. Skills

**File**: `app/about/page.tsx`

**Lines 2-23**: Update the `skills` array

```typescript
const skills = [
  {
    name: "Python", // ← Skill name
    description: "Data analysis, visualization, and automation", // ← What you do with it
    level: "Advanced", // ← Your proficiency level
  },
  // Add more skills...
];
```

**Proficiency Levels**:
- **Advanced**: Expert level, use daily, can teach others
- **Intermediate**: Comfortable using, some experience
- **Beginner**: Basic knowledge, learning

**Adding New Skills**:
Just copy the structure and add more objects to the array.

---

## ✍️ 6. About Section Text

**File**: `app/about/page.tsx`

**Update these sections**:

### Professional Background (Lines 30-45)
Replace the paragraphs with your own background story.

### Why Data Analysis (Lines 60-100)
Update the three motivations with your personal reasons.

**Current structure**:
- 🔍 Curiosity
- 🧠 Logic & Problem-Solving
- 📊 Impact on Decision-Making

You can keep these or change them to your own motivations.

---

## 🏠 7. Home Page

**File**: `app/page.tsx`

### Headline (Line 18)
```typescript
<span className="text-primary-600">T. Armel Fahlevi</span>
```
Change the name if needed.

### Subheadline (Line 21)
```typescript
A Data Analyst who transforms data into meaningful insights
```
Customize your professional tagline.

### Description (Line 26)
```typescript
Passionate, detail-oriented, and driven by curiosity to discover stories behind data.
```
Update with your personal description.

### Quick Stats (Lines 45-57)
Update the numbers to reflect your actual experience:
```typescript
<div className="text-3xl font-bold text-primary-600 mb-2">4+</div>
<div className="text-sm text-gray-600 font-medium">Core Skills</div>
```

---

## 🎓 8. Certifications

**File**: `app/about/page.tsx`

**Lines 130-150**: Update the certification section

```typescript
<h3 className="text-xl font-semibold text-gray-900 mb-2">
  Data Analyst Certificate // ← Certificate name
</h3>
<p className="text-primary-600 font-medium mb-2">
  Dicoding Indonesia // ← Issuing organization
</p>
<p className="text-gray-600">
  Comprehensive certification covering... // ← Description
</p>
```

**Adding More Certificates**:
Copy the entire `<div className="bg-white rounded-lg...">` block and paste it below.

---

## 🔤 9. Fonts

**File**: `app/layout.tsx`

**Line 3**: Change the font import

```typescript
import { Inter } from "next/font/google";
```

**Available Google Fonts**:
- `Poppins` - Modern and friendly
- `Roboto` - Clean and professional
- `Open Sans` - Highly readable
- `Montserrat` - Geometric and modern
- `Lato` - Warm and stable

**Example**:
```typescript
import { Poppins } from "next/font/google";

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"]
});
```

Then update line 32:
```typescript
<body className={poppins.className}>
```

---

## 📱 10. Navigation

**File**: `components/Navigation.tsx`

**Lines 10-15**: Update navigation links

```typescript
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];
```

**Adding New Pages**:
1. Add link to this array
2. Create new page in `app/your-page/page.tsx`

---

## 🔍 11. SEO and Metadata

**File**: `app/layout.tsx`

**Lines 9-18**: Update metadata

```typescript
export const metadata: Metadata = {
  title: "T. Armel Fahlevi - Data Analyst Portfolio", // ← Browser tab title
  description: "Professional portfolio of T. Armel Fahlevi...", // ← Search engine description
  keywords: ["Data Analyst", "Portfolio", "Python", "SQL"], // ← SEO keywords
  authors: [{ name: "T. Armel Fahlevi" }], // ← Your name
};
```

---

## 🎭 12. Footer

**File**: `components/Footer.tsx`

**Line 9**: Update copyright text

```typescript
<p className="text-sm text-gray-600">
  © {currentYear} T. Armel Fahlevi. All rights reserved.
</p>
```

---

## 🧪 Testing Your Changes

After making changes:

1. **Save all files**

2. **Test locally**:
   ```bash
   npm run build
   ```

3. **Check for errors** in the terminal

4. **Preview** (optional):
   ```bash
   npm start
   ```
   Open http://localhost:3000

5. **Deploy** when ready

---

## 💡 Tips

1. **Keep it professional**: This is for job applications
2. **Be specific**: Use numbers and concrete examples
3. **Proofread**: Check for typos and grammar
4. **Test links**: Make sure all contact links work
5. **Mobile check**: View on different screen sizes
6. **Update regularly**: Keep projects and skills current

---

## 🆘 Need Help?

- **Syntax errors**: Check for missing commas, quotes, or brackets
- **Build fails**: Read error messages carefully
- **Styling issues**: Check Tailwind CSS classes
- **Can't find file**: Use exact paths shown in this guide

---

**Happy customizing! 🎨**
