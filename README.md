# OrbitCRM Marketing Website

A premium, production-grade marketing and product website for OrbitCRM, a 360° SaaS platform.

## 🚀 Features

- **Modern Tech Stack**: Built with Next.js 14 (App Router) and TypeScript.
- **Enterprise Design**: Premium dark-mode aesthetic utilizing Tailwind CSS.
- **Advanced Animations**: Powered by Framer Motion for smooth section transitions, hover effects, and a dynamic sticky-scroll features section.
- **Responsive Layout**: Flawless experience across Desktop, Tablet, and Mobile.
- **Performance Optimized**: Built for speed and maximum accessibility.

## 🛠 Tech Stack

- [Next.js 14+](https://nextjs.org/) (App Router)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/) (Icons)

## 📂 Folder Structure

```text
crm-saas-website/
├── src/
│   ├── app/                 # Next.js App Router pages and layouts
│   │   ├── globals.css      # Tailwind CSS entry and global theme variables
│   │   ├── layout.tsx       # Root layout with SEO metadata and Fonts
│   │   └── page.tsx         # Main landing page
│   ├── components/          # Reusable UI components
│   │   ├── layout/          # Header, Footer
│   │   └── sections/        # Hero, Features, Integrations, WhyUs, Contact
│   └── lib/                 # Utilities (cn, tailwind-merge)
```

## 🎬 Animation Implementation

- **Hero Section:** Uses staggered entrance animations (`framer-motion`) to reveal text sequentially, plus a custom-built Tailwind CSS interactive dashboard mockup that animates data charts.
- **Features (Sticky Scroll):** Leverages `IntersectionObserver` coupled with Framer Motion to seamlessly fade between different UI mockups based on scroll position while keeping the visual container pinned.
- **Integrations Marquee:** Utilizes an infinite looping animation in `framer-motion` to smoothly scroll partner logos across the screen.
- **Why Us & Contact:** Implements `whileInView` reveals to animate elements as they enter the viewport.

## 💻 How to Run Locally

1. **Clone the repository** (if applicable) or navigate to the project folder:
   ```bash
   cd crm-saas-website
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🚀 Deployment

This project is optimized for deployment on [Vercel](https://vercel.com).
Simply push the code to a Git repository and import it into Vercel. Next.js will automatically detect the settings and deploy it flawlessly.

- **Build Command**: `npm run build`
- **Install Command**: `npm install`
