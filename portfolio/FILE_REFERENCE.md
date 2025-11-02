# File Reference Guide 📁

Quick reference for all important files and what they contain.

---

## 📄 Pages

### Home Page
**File**: `app/page.tsx`  
**Contains**:
- Hero section with headline
- Introduction text
- CTA buttons (View Work, Download CV)
- Quick stats
- Brief about section

**Key Lines to Edit**:
- Line 18: Your name
- Line 21: Professional tagline
- Line 26: Personal description
- Lines 45-57: Quick stats numbers

---

### About Page
**File**: `app/about/page.tsx`  
**Contains**:
- Professional background
- Why Data Analysis section
- Skills grid
- Certifications

**Key Sections to Edit**:
- Lines 2-23: Skills array
- Lines 30-45: Professional background text
- Lines 60-100: Why Data Analysis motivations
- Lines 130-150: Certifications

---

### Projects Page
**File**: `app/projects/page.tsx`  
**Contains**:
- Project cards (3 projects)
- Technologies used
- Key highlights
- Project descriptions

**Key Lines to Edit**:
- Lines 2-50: Projects array
- Each project has: title, description, technologies, highlights, category

---

### Contact Page
**File**: `app/contact/page.tsx`  
**Contains**:
- Contact methods (Email, LinkedIn, GitHub, WhatsApp)
- Response time notice
- CV download section

**Key Lines to Edit**:
- Lines 2-35: Contact methods array
- **CRITICAL**: Update both `value` and `href` for each method

---

## 🧩 Components

### Navigation
**File**: `components/Navigation.tsx`  
**Contains**:
- Desktop navigation menu
- Mobile hamburger menu
- Active page highlighting
- Logo/name

**Key Lines to Edit**:
- Line 10-15: Navigation links
- Line 20: Your name in logo

---

### Footer
**File**: `components/Footer.tsx`  
**Contains**:
- Copyright notice
- Built with credits

**Key Lines to Edit**:
- Line 9: Copyright text with your name

---

## ⚙️ Configuration Files

### Tailwind Config
**File**: `tailwind.config.ts`  
**Purpose**: Styling configuration  
**Edit to change**:
- Lines 9-19: Primary color palette
- Line 22: Font family

---

### Next.js Config
**File**: `next.config.ts`  
**Purpose**: Next.js settings  
**Usually don't need to edit**

---

### TypeScript Config
**File**: `tsconfig.json`  
**Purpose**: TypeScript compiler settings  
**Usually don't need to edit**

---

### Package.json
**File**: `package.json`  
**Purpose**: Dependencies and scripts  
**Contains**:
- Project name and version
- Dependencies list
- Build scripts

**Scripts**:
- `npm run dev` - Development server
- `npm run build` - Production build
- `npm start` - Start production server
- `npm run lint` - Run ESLint

---

### ESLint Config
**File**: `.eslintrc.json`  
**Purpose**: Code quality rules  
**Usually don't need to edit**

---

### PostCSS Config
**File**: `postcss.config.mjs`  
**Purpose**: CSS processing  
**Usually don't need to edit**

---

## 🎨 Styles

### Global CSS
**File**: `app/globals.css`  
**Contains**:
- Tailwind imports
- Smooth scroll behavior
- Global styles

**Usually don't need to edit** (Tailwind handles most styling)

---

## 📐 Layout

### Root Layout
**File**: `app/layout.tsx`  
**Contains**:
- HTML structure
- Font configuration
- Navigation and Footer
- SEO metadata

**Key Lines to Edit**:
- Lines 9-18: Metadata (title, description, keywords)
- Line 3: Font import (if changing font)

---

## 📦 Public Assets

### CV Directory
**Location**: `public/cv/`  
**Purpose**: Store your CV PDF  
**Required file**: `T_Armel_Fahlevi_CV.pdf`

---

## 📚 Documentation Files

### README.md
**Purpose**: Main documentation  
**Contains**: Overview, features, installation, customization guide

### QUICK_START.md
**Purpose**: Fast setup guide  
**Contains**: 5-step quick start process

### CUSTOMIZATION.md
**Purpose**: Detailed customization instructions  
**Contains**: Step-by-step guide for all customizations

### DEPLOYMENT.md
**Purpose**: Deployment instructions  
**Contains**: How to deploy to Vercel

### CHECKLIST.md
**Purpose**: Pre-deployment checklist  
**Contains**: All items to verify before going live

### PROJECT_SUMMARY.md
**Purpose**: Project overview  
**Contains**: Complete project information and status

### FILE_REFERENCE.md
**Purpose**: This file  
**Contains**: Quick reference for all files

---

## 🔍 Quick Find

### To Change Contact Info
→ `app/contact/page.tsx` (Lines 2-35)

### To Add CV
→ `public/cv/T_Armel_Fahlevi_CV.pdf`

### To Update Projects
→ `app/projects/page.tsx` (Lines 2-50)

### To Update Skills
→ `app/about/page.tsx` (Lines 2-23)

### To Change Colors
→ `tailwind.config.ts` (Lines 9-19)

### To Update SEO
→ `app/layout.tsx` (Lines 9-18)

### To Change Font
→ `app/layout.tsx` (Line 3)

### To Update Navigation
→ `components/Navigation.tsx` (Lines 10-15)

---

## 📊 File Sizes (Approximate)

- **Pages**: 2-7 KB each
- **Components**: 1-3 KB each
- **Config files**: < 1 KB each
- **Documentation**: 5-15 KB each
- **Total project**: ~150 KB (excluding node_modules)

---

## 🗂️ File Organization

```
portfolio/
│
├── 📄 Documentation (7 files)
│   ├── README.md
│   ├── QUICK_START.md
│   ├── CUSTOMIZATION.md
│   ├── DEPLOYMENT.md
│   ├── CHECKLIST.md
│   ├── PROJECT_SUMMARY.md
│   └── FILE_REFERENCE.md
│
├── 📱 App (4 pages + layout)
│   ├── page.tsx (Home)
│   ├── layout.tsx (Root layout)
│   ├── globals.css (Global styles)
│   ├── about/page.tsx
│   ├── projects/page.tsx
│   └── contact/page.tsx
│
├── 🧩 Components (2 files)
│   ├── Navigation.tsx
│   └── Footer.tsx
│
├── ⚙️ Config (6 files)
│   ├── package.json
│   ├── tsconfig.json
│   ├── tailwind.config.ts
│   ├── next.config.ts
│   ├── postcss.config.mjs
│   └── .eslintrc.json
│
└── 📦 Public
    └── cv/ (Your CV goes here)
```

---

## 💡 Tips

1. **Before editing**: Always read the file first
2. **After editing**: Run `npm run build` to test
3. **Keep backups**: Commit to git frequently
4. **Test changes**: Build locally before deploying
5. **Ask for help**: Check documentation files

---

## 🎯 Most Commonly Edited Files

1. `app/contact/page.tsx` - Contact information
2. `public/cv/` - CV file
3. `app/projects/page.tsx` - Project details
4. `app/about/page.tsx` - Skills and background
5. `tailwind.config.ts` - Colors

---

## 🚫 Files You Should NOT Edit

- `node_modules/` - Dependencies (auto-generated)
- `.next/` - Build output (auto-generated)
- `package-lock.json` - Dependency lock (auto-managed)
- `next-env.d.ts` - TypeScript definitions (auto-generated)

---

## ✅ Files You CAN Edit Safely

- All files in `app/`
- All files in `components/`
- `tailwind.config.ts`
- All documentation files
- `README.md`

---

**Use this reference whenever you need to find or edit something!**
