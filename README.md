# Satyam Chaudhary — Portfolio

Personal portfolio of **Satyam Chaudhary**, a Full Stack Developer building scalable web apps, clean REST APIs and products that ship.

A dark, red-accented single-page site built with React 19, TypeScript, Tailwind CSS v4, Motion and Vite — featuring a terminal-style hero, an orbiting tech stack, live project previews with case studies, a journey timeline and a contact section.

**Live:** https://satyam-portfolio-yf95p93mtni.qoder.website
**Resume:** https://satyam-portfolio-yf95p93mtni.qoder.website/resume/Satyam-Chaudhary.pdf

---

## Highlights

- **Hero terminal** — animated `whoami` / `cat stack.json` / `ship --production` session with rotating focus lines
- **About & stats** — animated counters and a short developer story
- **Tech stack** — orbiting core skills, database cards and grouped skill badges
- **Work** — 5 project case studies with live previews, sticky preview panel on desktop, and an accessible modal (focus trap, `Esc` to close) with metrics, stack and demo links
- **Journey** — year-by-year timeline of projects, hackathons and milestones
- **Contact** — email, phone, LinkedIn, GitHub and resume links
- **Motion & polish** — scroll progress, spring-based cursor follower with context labels, marquees, border beams and reduced-motion friendly transitions
- **Responsive** — dedicated mobile layout for the work section, tested from 360px to wide desktop

---

## Featured Projects

| Project | What it does | Stack | Links |
|---|---|---|---|
| **TournaX — SaaS Tournament Platform** | Organizer dashboard, multi-stage bracket generation, real-time score updates and JWT-secured REST APIs; 200+ tournament registrations | Node.js · MongoDB · REST APIs · JWT · CI/CD | [Live](https://tournax.fun) |
| **Collab Learn — EdTech Community** | Gamified learning community with peer Q&A, notes sharing, full-text search across 5,000+ entries, leaderboards & badges (+35% engagement) | Node.js · MongoDB · JavaScript · Full-Text Search | [Live demo](https://project-showcase-yf95p93mtni.qoder.website/collab-learn/index.html) · [Code](https://github.com/Satyamchaudhary2005/Collab-learn) |
| **Donation Platform — Crowdfunding & Payments** | Crowdfunding with Razorpay payments, admin analytics dashboard and rate-limited APIs serving 500+ concurrent users | Node.js · MongoDB · Razorpay API · REST APIs | [Live demo](https://project-showcase-yf95p93mtni.qoder.website/donation-platform/index.html) |
| **Pet Adoption Website — Full-Stack Marketplace** | Role-based adoption marketplace with breed/age/location filters; 10,000+ records served in under 200ms via indexed queries | Node.js · MongoDB · Bootstrap · JavaScript | [Live demo](https://project-showcase-yf95p93mtni.qoder.website/pet-adoption/index.html) · [Code](https://github.com/Satyamchaudhary2005/PET-ADOPTION) |
| **All Rounder — Discord Bot & Automation** | Production-grade bot with 15+ commands, persistent ticketing, auto-moderation and logging across 100+ concurrent guilds | Node.js · Discord.js · MongoDB | [Code](https://github.com/Satyamchaudhary2005/All-Rounder-Discord-Bot) |

---

## Tech Stack

| Layer | Tools |
|---|---|
| Framework | React 19, TypeScript 5.7, Vite 6 |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`), custom CSS in `src/index.css` |
| Animation | Motion (`motion/react`), custom motion components in `src/components/ui` |
| Icons | lucide-react, react-icons |
| Fonts | Syne (display), Inter (body), JetBrains Mono (code) via Fontsource |
| Utilities | clsx, tailwind-merge |

---

## Getting Started

Requires Node.js 20+.

```bash
# install dependencies
npm install

# start the dev server (http://localhost:5173)
npm run dev

# type-check the project
npm run lint

# production build -> dist/
npm run build

# preview the production build locally
npm run preview
```

---

## Project Structure

```
├── public/
│   ├── favicon.svg
│   ├── resume/Satyam-Chaudhary.pdf     # downloadable resume
│   └── screenshots/                    # project preview images (.webp)
├── src/
│   ├── components/
│   │   ├── Hero.tsx, About.tsx, TechStack.tsx
│   │   ├── Projects.tsx, ProjectModal.tsx
│   │   ├── Journey.tsx, Contact.tsx, Footer.tsx, Navbar.tsx
│   │   ├── previews/                   # animated project previews
│   │   └── ui/                         # reusable motion/magic components
│   ├── data/portfolio.ts               # all site content in one place
│   ├── hooks/
│   ├── lib/
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
└── vite.config.ts
```

All copy, projects, skills and journey entries live in `src/data/portfolio.ts`.

---

## Deployment

The site is a static Vite build (`dist/`) and is deployed on Qoder Sites:

- **Production:** https://satyam-portfolio-yf95p93mtni.qoder.website

To deploy your own copy on Vercel:

1. Import this repository on Vercel.
2. Framework preset: **Vite** — Build command `npm run build`, Output directory `dist`.
3. Deploy.

---

## Contact

- **Portfolio:** https://satyam-portfolio-yf95p93mtni.qoder.website
- **LinkedIn:** https://www.linkedin.com/in/satyam-chaudhary-b3218237a
- **GitHub:** https://github.com/Satyamchaudhary2005
- **Email:** satyamchaudhary1811@gmail.com
