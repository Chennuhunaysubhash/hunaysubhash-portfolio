# Changelog - Portfolio Updates

## Date: 2026-11-30

---

## 🎯 Skills Section - Dynamic Category Switching

**Files Modified:**
- `src/components/sections/Skills.jsx`
- `src/data/skills.js`
- `src/styles/globals.css`

**Changes:**
- Implemented dynamic category tabs (Backend, Frontend, Database, DevOps & Cloud, AI & GenAI, Tools & Technologies)
- Backend set as default active category on page load
- Only one category displayed at a time with smooth fade transitions (300ms)
- Added AI & GenAI category with 7 skills (TensorFlow, PyTorch, LangChain, OpenAI API, Hugging Face, RAG, Vector DBs)
- Staggered skill card entrance animations (50ms delay each)
- Proficiency bars animate on category switch
- Responsive: tabs show icons only on mobile, grid collapses to single column
- Accessible: proper ARIA roles, keyboard navigation

---

## 📝 Case Studies Merged into Projects

**Files Modified:**
- `src/components/sections/Projects.jsx`
- `src/data/projects.js`
- `src/components/sections/index.js`
- `src/App.jsx`

**Files Removed:**
- `src/components/sections/CaseStudies.jsx`
- `src/data/caseStudies.js`

**Changes:**
- Enhanced 3 featured projects with case study fields:
  - `challenge` - Problem statement
  - `solution` - Technical approach
  - `impact` - Quantified metrics (uptime, latency, scale, cost savings)
- Project modal now shows: Challenge → Solution → Impact → Highlights → Challenges Faced → Learnings
- Removed duplicate Case Studies section
- Bundle size reduced: 67.35kB → 64.11kB

---

## 🎨 UI/UX Improvements

### Section Spacing Reduced
**File:** `src/styles/variables.css` & `src/styles/globals.css`
- `--space-16`: 64px → 40px
- `--space-20`: 80px → 48px  
- `--space-24`: 96px → 56px
- `.section`: 64px → 48px vertical
- `.section--lg`: 96px → 56px vertical
- `.section--xl`: 128px → 72px vertical

### Header-to-Hero Gap
**File:** `src/styles/globals.css`
- Added `padding-top: calc(var(--space-16) + 72px)` to `.hero-section` to account for fixed header

---

## 🏷️ Floating Badges

**Files Modified:**
- `src/App.jsx`
- `src/styles/globals.css`

**Changes:**
- Added two stacked badges in bottom-right corner:
  1. Top: `⌨️ Human Coding + 🤖 AI-Assisted Coding`
  2. Bottom: `65% Java Backend | 35% Frontend`
- Glassmorphism design with backdrop blur
- Hover animation: lift up, border turns primary color
- Hidden on mobile (≤768px)

---

## 🐛 Bug Fixes

### PWA Icon 404 Errors
**Files Modified:**
- `public/manifest.json`
- `vite.config.js`
- `src/App.jsx`
- `index.html`

**Changes:**
- Generated all PWA icons (72, 96, 128, 144, 152, 192, 384, 512px) from favicon.svg
- Fixed manifest icon paths: `/my-portfolio1/assets/images/...` → `/assets/images/...`
- Dynamic base path in vite.config.js:
  - Dev: `/`
  - Prod: `/hunaysubhash-portfolio/`
- Service Worker only registers in production
- Removed duplicate SW registration from index.html

### Service Worker 404
**Files Modified:**
- `src/App.jsx`
- `index.html`

**Changes:**
- SW registration only in production: `import.meta.env.PROD`
- Changed path from `/my-portfolio1/sw.js` to `/sw.js`

---

## 📄 Resume Button Fix

**File:** `src/components/sections/Hero.jsx`

**Change:**
- Updated download path from `/resume.pdf` to `/Hunay_Subhash_Chennu_Java_Full_Stack_Developer_4+_Resume.pdf`
- Matches actual filename in `public/` folder
- Works in both dev and GitHub Pages deployment

---

## 🧹 Code Cleanup

### Removed Vite DevTools Badge
**Files Modified:**
- `vite.config.js`
- `package.json`

**Changes:**
- Removed `devtools: { apply: 'serve' }` config
- Uninstalled `@vitejs/devtools`, `@vitejs/devtools-rolldown`, `@vitejs/devtools-vite`

### Lint Fixes
**File:** `src/components/sections/About.jsx`
- Removed unused imports: `Icon`, `Counter`

### Dev Server Port
**File:** `vite.config.js`
- Changed from 5173 → 5174

---

## 📦 Build & Performance

| Metric | Before | After |
|--------|--------|-------|
| JS Bundle (gzipped) | ~18.2 kB | ~17.7 kB |
| CSS Bundle (gzipped) | ~6.9 kB | ~7.3 kB |
| PWA Icons | Missing | 8 generated |
| 404 Errors | Multiple | 0 |

---

## ✅ Verification

- `npm run build` - ✅ Passes
- `npm run lint` - ✅ Passes (only pre-existing issues)
- Dev server - ✅ No 404s for icons/SW
- Production build - ✅ Correct base paths