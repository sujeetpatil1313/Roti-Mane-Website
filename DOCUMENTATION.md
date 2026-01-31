# 📖 Roti Mane - Team Handover Document

Welcome to the **Roti Mane** website project. This document is the single source of truth for our team. It explains our structure, design rules, and how to build new features.

---

## 1. 🚀 Getting Started (Quick Start)
1. **Install Node.js**: Ensure you have Node.js 18+ installed.
2. **Install Packages**: Run `npm install` in the root folder.
3. **Run Dev Server**: Run `npm run dev` to start the project at `http://localhost:3000`.

---

## 2. 📁 Simple File Structure
We use a simplified structure to avoid duplicate files and confusion.

### 📍 `src/components/`
- **`app.jsx`**: The **Master Wrapper**. Every page lives inside this. It contains the Navbar and Footer.
- **`section/`** (All files here are lowercase):
  - `home.jsx`: The assembly file for the Home page.
  - `navbar.jsx`: Global top navigation.
  - `footer.jsx`: Global bottom footer.
  - `hero.jsx`: Homepage banner section.
  - `about.jsx`: Heritage/Story section.
  - `features.jsx`: "Why Us" section using Lucide icons.
- **`pages/`**: **EMPTY** – Place your sub-page components here (e.g., `MenuDetails.jsx`).

### 📍 `src/app/` (Next.js Routes)
- `layout.jsx`: The root layout file. **Do not change** unless adding global providers.
- `page.jsx`: The Home page entry point.
- `menu/page.jsx`, `about/page.jsx`, `contact/page.jsx`: Individual page routes.

---

## 3. 🎨 Design & Theme Rules
We follow a strict design system to keep the site looking premium.

### 🌈 Colors (Use these Tailwind classes)
- **Primary**: `text-brand-primary` / `bg-brand-primary` (Orange)
- **Secondary**: `text-brand-secondary` (Deep Brown)
- **Gradients**: Use the `.text-gradient` utility class for logos and big headings.

### 🔡 Typography
- **Headings**: Use `font-heading` (Outfit font).
- **Body**: Use `font-sans` (Inter font).
- *Both are automatically applied to standard HTML tags.*

### 🛠️ Configuration (`src/lib/theme.js`)
All global text like the **Phone Number**, **Email**, and **Address** is stored here. **Change it once here** to update it everywhere on the site.

---

## 4. 🛠️ How to Add a New Section
If the client wants a "Testimonials" section on the Home page:
1. Create `src/components/section/testimonials.jsx`.
2. Go to `src/components/section/home.jsx`.
3. Import your new file and call it line by line:
   ```jsx
   import Testimonials from "./testimonials";
   // ...
   <Hero />
   <About />
   <Testimonials /> 
   ```

## 5. 📦 Installed Libraries (Ready to Use)
- **Lucide React**: For icons (`import { IconName } from 'lucide-react'`).
- **Framer Motion**: For animations (`import { motion } from 'framer-motion'`).
- **Standard Next.js Fonts**: `Outfit` & `Inter`.

---
*Stay consistent, keep it simple, and let's build something beautiful!*
