# OrbitCRM — 360° CRM Marketing Website

> **A production-grade marketing website for OrbitCRM**, a unified SaaS platform covering Lead Management, HRMS, Invoicing, and multi-channel Integrations. Built with Next.js 16, TypeScript, Framer Motion, and GSAP.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-black?style=for-the-badge&logo=vercel)](https://orbitcrm.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github)](https://github.com/VanshikaRathore288/JLB)

---

## 🌐 Live Demo

**→ [https://orbitcrm.vercel.app](https://orbitcrm.vercel.app)**

---

## 🎥 Video Walkthrough

**→ [Loom Video Walkthrough](#)** *(link to be added)*

---

## 📋 Project Overview

OrbitCRM is positioned as the **single command center** for modern enterprise sales and operations. The marketing website communicates this promise through a purposeful blend of bold typography, dark-mode aesthetics, and motion design that tells the product story — rather than just stating it.

### Sections Included

| # | Section | Purpose |
|---|---------|---------|
| 1 | **Hero / Banner** | Strong value proposition + dual CTA (Free Trial + Book Demo) |
| 2 | **Features (Sticky Scroll)** | Lead Management, HRMS, Invoicing — each with a live UI mockup |
| 3 | **Integrations Marquee** | Showcases connectors: Facebook, IndiaMART, 99acres, Housing, MagicBricks, JustDial, Zapier, Shopify, WhatsApp Business, Google Ads |
| 4 | **Why Choose Us** | 4 benefit cards + GSAP-animated stats counter |
| 5 | **Testimonials** | 5 customer quotes in a GSAP-powered auto-scrolling marquee |
| 6 | **Contact / Get a Demo** | Functional-feeling demo request form with success state |
| ✨ | **Login Modal** | Framer Motion fade/scale modal — frontend-only, demo-safe |

---

## 🛠 Tech Stack

| Technology | Version | Role |
|-----------|---------|------|
| [Next.js](https://nextjs.org/) | 16.3 | Framework (App Router + SSG) |
| [TypeScript](https://www.typescriptlang.org/) | 5.x | Type safety |
| [Tailwind CSS](https://tailwindcss.com/) | 4.x | Utility-first styling |
| [Framer Motion](https://www.framer.com/motion/) | 12.x | React animation primitives |
| [GSAP](https://greensock.com/gsap/) | 3.15 | ScrollTrigger counters, horizontal marquee |
| [Lucide React](https://lucide.dev/) | 1.x | Icon system |
| [Outfit / Inter](https://fonts.google.com/) | — | Typography (Google Fonts) |

---

## 🎬 Animation Architecture

This project uses **both GSAP and Framer Motion** with intentional separation of concerns:

### Framer Motion (React-native, declarative)
Used for **component-level UI animations** — things tied to React state and lifecycle:

| Animation | Implementation |
|-----------|---------------|
| **Hero entrance** | Staggered `custom` delay variants — text lines, badges, and CTAs reveal sequentially (`delay: i * 0.15`) |
| **Dashboard chart** | `animate={{ height }}` with staggered delays creates a live "data loading" effect |
| **Features sticky panel** | `AnimatePresence` + `opacity/y` swap between 3 UI mockups driven by `IntersectionObserver` |
| **Integrations marquee** | `animate={{ x: ["0%", "-50%"] }}` with `repeat: Infinity, ease: "linear"` |
| **Login modal** | `AnimatePresence` with `scale(0.92→1)` + `y(24→0)` spring — backdrop and card independently animated |
| **Section reveals** | `whileInView` + `viewport={{ once: true, margin: "-100px" }}` across all sections |
| **Testimonials CTA** | `whileInView` reveal with `delay: 0.3` |

### GSAP + ScrollTrigger (Imperative, fine-grained)
Used for **DOM-level, scroll-driven animations** that benefit from GSAP's timeline and tweening power:

| Animation | Implementation |
|-----------|---------------|
| **Stats counter** (`WhyUs`) | `gsap.to()` tweens a numeric object from `0` to target value; `onUpdate` writes formatted text to DOM spans. `ScrollTrigger` fires once when the container reaches 80% of viewport. Counters: `0→99.9%`, `0→10k+`, `0→$2B+`, `0→24/7` |
| **Testimonials marquee** | `gsap.to(track, { xPercent: -50, repeat: -1, ease: "none" })` creates a perfectly seamless loop. `timeScale(0.3)` on `mouseenter` creates a "hover to read" deceleration effect |

---

## 📂 Project Structure

```
crm-saas-website/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind v4 entry + CSS custom properties (brand colors, dark theme)
│   │   ├── layout.tsx           # Root layout — SEO metadata, OG tags, font variables
│   │   └── page.tsx             # Landing page — section composition
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx       # Sticky nav with scroll-aware glass effect + Login button
│   │   │   ├── LoginModal.tsx   # Framer Motion modal — frontend-only, demo-safe
│   │   │   └── Footer.tsx       # Site footer with navigation links
│   │   └── sections/
│   │       ├── Hero.tsx         # Hero with staggered Framer Motion + animated bar chart mockup
│   │       ├── Features.tsx     # Sticky-scroll feature showcase (Lead, HRMS, Invoice mockups)
│   │       ├── Integrations.tsx # Infinite marquee of connector pills
│   │       ├── WhyUs.tsx        # Benefits grid + GSAP ScrollTrigger counter animation
│   │       ├── Testimonials.tsx # GSAP-powered auto-scroll testimonial marquee
│   │       └── Contact.tsx      # Demo request form with simulated success state
│   └── lib/
│       └── utils.ts             # cn() utility (clsx + tailwind-merge)
├── public/                      # Static assets
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/VanshikaRathore288/JLB.git
cd JLB/crm-saas-website

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** to view the site.

### Production Build

```bash
npm run build
npm start
```

---

## 🌍 Deployment

This project is deployed on **Vercel** with zero configuration required.

```
Build Command:   npm run build
Output Dir:      .next
Install Command: npm install
```

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/VanshikaRathore288/JLB)

---

## 🤖 AI Tools Used

| Tool | How it was used |
|------|----------------|
| **Antigravity (Google DeepMind)** | Primary AI coding assistant — architecture, component scaffolding, animation logic, debugging TypeScript errors, refining UI code |
| **Claude Sonnet 4.5** | Copywriting for hero text, feature descriptions, testimonial quotes, README drafting |

---

## 💡 Key Design Decisions

1. **Dark-first design** — The deep `#0a0a0f` background with `brand-500` (`#7c3aed` violet) as the accent creates a premium, trustworthy enterprise feel.

2. **Sticky scroll feature reveal** — Rather than a static feature list, an `IntersectionObserver` tracks which feature section is in viewport and cross-fades the corresponding live UI mockup. This communicates product depth without overwhelming the user.

3. **Realistic dummy data** — All mockup UI elements (Kanban cards, team directory, invoices) use Indian market-familiar names (Riya Sharma, Amit Verma, etc.) and realistic company names — making the product feel battle-tested rather than conceptual.

4. **GSAP for counters, Framer Motion for components** — A deliberate split: GSAP's tweening engine handles raw numeric animations perfectly (counters, marquee physics). Framer Motion handles React-state-driven transitions (modal open/close, feature panel swaps) where its declarative API shines.

5. **Login modal (no auth)** — Since this is a marketing site, not the actual app, the login button opens a cosmetic Framer Motion modal that shows a "This is a demo" message on submit — keeping it honest while feeling complete.

---

## ⏱ Time Breakdown

| Phase | Time |
|-------|------|
| Architecture & design system setup | ~1.5 hrs |
| Hero + Features sections | ~2 hrs |
| Integrations + WhyUs + Contact | ~1.5 hrs |
| GSAP animations (counters + marquee) | ~1 hr |
| Login modal + dummy data polish | ~0.5 hrs |
| Testimonials section | ~0.5 hrs |
| README + deployment prep | ~0.5 hrs |
| **Total** | **~7.5 hrs** |

---

## 📸 Section Screenshots

> *Screenshots from the live deployment — see the [Live Demo](https://orbitcrm.vercel.app) for the full animated experience.*

---

## 📝 License

This project was built as a product design and engineering assignment. Feel free to use it as a reference or starting point.

---

<div align="center">
  <strong>Built with ❤️ and caffeine.</strong><br/>
  <sub>OrbitCRM Marketing Website — 2026</sub>
</div>
