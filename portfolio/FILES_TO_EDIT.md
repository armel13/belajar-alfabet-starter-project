# Files You Need to Edit

This guide shows exactly which files to edit for customization.

## Priority 1: MUST EDIT (Before Deployment)

### 1. Contact Information
**File**: `/app/contact/page.tsx`

**What to change**: Lines 4-9

```typescript
const contactInfo = {
  email: 'armel.fahlevi@example.com',        // ← CHANGE THIS
  linkedin: 'https://linkedin.com/in/...',   // ← CHANGE THIS
  github: 'https://github.com/...',          // ← CHANGE THIS
  whatsapp: 'https://wa.me/6281234567890',  // ← CHANGE THIS
};
```

### 2. Resume/CV
**File**: `/public/resume.pdf`

**What to do**: Delete the placeholder and add your actual PDF resume

---

## Priority 2: SHOULD EDIT (For Personalization)

### 3. Projects
**File**: `/app/projects/page.tsx`

**What to change**: Lines 2-44 (the projects array)

```typescript
const projects = [
  {
    id: 1,
    title: 'Your Real Project Name',              // ← CHANGE
    category: 'Tools Used',                       // ← CHANGE
    description: 'Your project description...',   // ← CHANGE
    tools: ['Tool1', 'Tool2'],                   // ← CHANGE
    highlights: [
      'Achievement 1',                            // ← CHANGE
      'Achievement 2',                            // ← CHANGE
    ],
  },
  // Add more projects...
];
```

### 4. About Page - Skills
**File**: `/app/about/page.tsx`

**What to change**: Lines 2-7 (skills array)

```typescript
const skills = [
  { name: 'Python', level: 85 },    // ← CHANGE name and level
  { name: 'SQL', level: 80 },       // ← CHANGE name and level
  { name: 'Excel', level: 90 },     // ← CHANGE name and level
  { name: 'Power BI', level: 75 },  // ← CHANGE name and level
  // Add more skills...
];
```

### 5. About Page - Background Text
**File**: `/app/about/page.tsx`

**What to change**: Lines 18-33 (Professional Background section)

```typescript
<p>
  I am T. Armel Fahlevi, a dedicated Data Analyst...  // ← CHANGE
</p>
```

---

## Priority 3: OPTIONAL (Nice to Have)

### 6. Home Page Headline
**File**: `/app/page.tsx`

**What to change**: Line 18

```typescript
Hi, I&apos;m <span className="text-teal-600">T. Armel Fahlevi</span>
// ← Change name if different
```

### 7. Navigation Brand Name
**File**: `/components/Navigation.tsx`

**What to change**: Line 24

```typescript
T. Armel Fahlevi  // ← Change to your name
```

### 8. Page Title & SEO
**File**: `/app/layout.tsx`

**What to change**: Lines 11-13

```typescript
export const metadata: Metadata = {
  title: "T. Armel Fahlevi - Data Analyst Portfolio",  // ← CHANGE
  description: "Professional portfolio of...",          // ← CHANGE
};
```

---

## Files You DON'T Need to Edit

These files work perfectly as-is:

- ✅ `/app/globals.css` - Styling (unless changing colors)
- ✅ `/components/Navigation.tsx` - Navigation (works automatically)
- ✅ `package.json` - Dependencies (no changes needed)
- ✅ `next.config.ts` - Configuration (optimized)
- ✅ `tailwind.config.ts` - Tailwind setup (ready to go)
- ✅ `tsconfig.json` - TypeScript config (optimized)

---

## Quick Edit Checklist

Use this when customizing:

```
□ /app/contact/page.tsx        → Update all 4 contact methods
□ /public/resume.pdf           → Replace with your CV
□ /app/projects/page.tsx       → Add your real projects
□ /app/about/page.tsx          → Update skills (lines 2-7)
□ /app/about/page.tsx          → Update background (lines 18-33)
□ /app/page.tsx                → Update name (line 18)
□ /components/Navigation.tsx   → Update brand name (line 24)
□ /app/layout.tsx              → Update title & description (lines 11-13)
```

---

## How to Edit Files

### Option 1: Visual Studio Code (Recommended)
```bash
code .
```

### Option 2: Any Text Editor
Open the files in your preferred text editor (Sublime, Atom, etc.)

### Option 3: Online Editor
Use GitHub's web editor if deploying from GitHub

---

## Finding Line Numbers

Most code editors show line numbers on the left side:

```
1  | export default function Contact() {
2  |   const contactInfo = {
3  |     email: 'your.email@example.com',  ← This is line 3
4  |     linkedin: '...',
```

---

## Testing Your Changes

After editing:

1. **Save all files**
2. **Run locally**:
   ```bash
   npm run dev
   ```
3. **Visit**: http://localhost:3000
4. **Check your changes** on each page
5. **Test links and buttons**

---

## Common Mistakes to Avoid

❌ **Don't remove quotes**: `email: your@email.com` → Wrong
✅ **Keep quotes**: `email: 'your@email.com'` → Correct

❌ **Don't break syntax**: Missing commas, brackets
✅ **Maintain structure**: Follow the existing pattern

❌ **Don't forget to save**: Changes won't appear
✅ **Save files**: Ctrl+S (Windows) or Cmd+S (Mac)

---

## Need More Help?

- **Customization**: See [INSTRUCTIONS.md](./INSTRUCTIONS.md)
- **Deployment**: See [DEPLOY.md](./DEPLOY.md)
- **Quick Start**: See [QUICKSTART.md](./QUICKSTART.md)
- **Checklist**: See [CHECKLIST.md](./CHECKLIST.md)

---

**Remember**: You can always update and redeploy. Start with the Priority 1 files!
