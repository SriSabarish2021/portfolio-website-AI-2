# Sri Sabarish — Portfolio Website

A modern, Web 4.0-inspired personal portfolio built with **React + Vite + GSAP** — featuring editorial aesthetics, advanced animations, and full responsiveness.

## ✨ Design Philosophy

- **Aesthetic:** Editorial Ink — Warm Parchment meets Architectural Line-work
- **Palette:** Terracotta · Sage · Cream · Ink (no generic AI blues/purples)
- **Typography:** Syne (display) + DM Sans (body)
- **No Tailwind, No Bootstrap** — pure traditional CSS with CSS variables
- **No AI look** — every design choice is intentional and unique

## 🚀 Tech Stack

- React 18 + Vite 5
- GSAP 3 (ScrollTrigger, Timeline animations)
- React Router DOM v6
- React Icons
- Traditional CSS (CSS Variables, Custom Properties)

## 📦 Features

- ⚡ Page Loader with GSAP progress bar
- 🖱️ Custom cursor with magnetic ring
- 📜 Scroll progress indicator
- 🌙 Dark / Light mode (persisted in localStorage)
- ✍️ Typewriter role animation
- 📊 Count-up stat animations on scroll
- 🎯 GSAP ScrollTrigger for all section reveals
- 🃏 Project cards with hover overlays + filter system
- 📜 Certifications grid with 3D hover
- 📬 Contact form with validation
- 🎨 Floating stat cards on hero
- 📱 Fully responsive (mobile-first breakpoints)
- 🔠 Marquee tech-stack ticker
- 🚀 Deploy-ready for Netlify

## 🛠️ Setup

```bash
# 1. Clone or extract the project
cd sri-sabarish-portfolio

# 2. Install dependencies
npm install

# 3. Start dev server
npm run dev
# → Opens at http://localhost:3000

# 4. Build for production
npm run build

# 5. Preview build
npm run preview
```

## 📁 Project Structure

```
sri-sabarish-portfolio/
├── public/
│   ├── favicon.svg
│   └── netlify.toml          # SPA redirect config
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx           # Typewriter, floating cards, orb bg
│   │   ├── About.jsx          # Count-up stats, sticky image
│   │   ├── Skills.jsx         # Tab-based, animated progress bars
│   │   ├── Projects.jsx       # Filter system, 33 projects
│   │   ├── Certifications.jsx # 12 certs with 3D hover
│   │   ├── Contact.jsx        # Validated form + contact links
│   │   ├── Footer.jsx
│   │   ├── Loader.jsx         # GSAP entrance loader
│   │   ├── CustomCursor.jsx   # Magnetic cursor
│   │   └── ScrollProgress.jsx
│   ├── data/
│   │   └── portfolio.js       # All your data (projects, skills, certs)
│   ├── styles/
│   │   ├── global.css         # Design tokens + CSS variables
│   │   ├── Navbar.css
│   │   ├── Hero.css
│   │   ├── About.css
│   │   ├── Skills.css
│   │   ├── Projects.css
│   │   ├── Certifications.css
│   │   ├── Contact.css
│   │   └── Footer.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── vite.config.js
├── package.json
└── .gitignore
```

## 🌐 Deploying to Netlify

1. Push to GitHub
2. Connect repo on [netlify.com](https://netlify.com)
3. Set build command: `npm run build`
4. Set publish directory: `dist`
5. Deploy!

The `netlify.toml` in `/public` handles SPA routing automatically.

## 🎨 Customisation

All personal data lives in `src/data/portfolio.js` — update:
- `personalInfo` — name, bio, contact, resume link
- `projects` — add/remove/edit project entries
- `certifications` — add new certs
- `skills` — adjust percentages and categories

Color palette lives in `src/styles/global.css` under `:root { }`.

---

Built by Claude for Sri Sabarish N • Chennai, India
