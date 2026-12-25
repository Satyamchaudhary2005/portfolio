import type { TechIconName } from "@/components/TechIcon"

export const profile = {
  name: "Satyam Chaudhary",
  firstName: "Satyam",
  lastName: "Chaudhary",
  role: "Full Stack Developer",
  email: "satyamchaudhary1811@gmail.com",
  phone: "+91 85277 65735",
  phoneHref: "tel:+918527765735",
  linkedin: "https://www.linkedin.com/in/satyam-chaudhary-b3218237a",
  github: "https://github.com/Satyamchaudhary2005",
  resume: "/resume/Satyam-Chaudhary.pdf",
} as const

export const navItems = [
  { id: "about", label: "About", index: "001" },
  { id: "stack", label: "Stack", index: "002" },
  { id: "work", label: "Work", index: "003" },
  { id: "journey", label: "Journey", index: "004" },
  { id: "contact", label: "Contact", index: "005" },
] as const

export const heroRotating = [
  "scalable platforms.",
  "clean REST APIs.",
  "products that ship.",
]

export const heroCode = [
  {
    prompt: true,
    content: [
      { text: "satyam@dev", tone: "brand" },
      { text: " ~ % ", tone: "muted" },
      { text: "whoami", tone: "default" },
    ],
  },
  {
    prompt: false,
    content: [{ text: "full-stack-developer", tone: "string" }],
  },
  {
    prompt: true,
    content: [
      { text: "satyam@dev", tone: "brand" },
      { text: " ~ % ", tone: "muted" },
      { text: "cat stack.json", tone: "default" },
    ],
  },
  {
    prompt: false,
    content: [{ text: "{", tone: "muted" }],
  },
  {
    prompt: false,
    content: [
      { text: '  "core": ', tone: "key" },
      { text: '["JavaScript", "Node.js", "Python"]', tone: "string" },
      { text: ",", tone: "muted" },
    ],
  },
  {
    prompt: false,
    content: [
      { text: '  "data": ', tone: "key" },
      { text: '["MongoDB", "PostgreSQL", "MySQL"]', tone: "string" },
      { text: ",", tone: "muted" },
    ],
  },
  {
    prompt: false,
    content: [
      { text: '  "focus": ', tone: "key" },
      { text: '"scalable systems, clean APIs"', tone: "string" },
    ],
  },
  {
    prompt: false,
    content: [{ text: "}", tone: "muted" }],
  },
  {
    prompt: true,
    content: [
      { text: "satyam@dev", tone: "brand" },
      { text: " ~ % ", tone: "muted" },
      { text: "ship --production", tone: "default" },
    ],
  },
] as const

export const stats = [
  {
    value: 5,
    suffix: "+",
    label: "Full-stack projects shipped",
    detail: "From live SaaS to real-time bots",
  },
  {
    value: 10000,
    suffix: "+",
    label: "Pet records handled",
    detail: "Indexed MongoDB queries under 200ms",
  },
  {
    value: 500,
    suffix: "+",
    label: "Concurrent donors supported",
    detail: "Rate-limited APIs during peak campaigns",
  },
  {
    value: 35,
    suffix: "%",
    label: "Higher user engagement",
    detail: "Driven by gamification and leaderboards",
  },
] as const

export type Skill = {
  name: string
  icon: TechIconName
}

export const coreOrbitInner: Skill[] = [
  { name: "Docker", icon: "docker" },
  { name: "Git", icon: "git" },
  { name: "MySQL", icon: "mysql" },
]

export const coreOrbitOuter: Skill[] = [
  { name: "JavaScript", icon: "js" },
  { name: "React", icon: "react" },
  { name: "Node.js", icon: "node" },
  { name: "Python", icon: "python" },
  { name: "MongoDB", icon: "mongo" },
  { name: "PostgreSQL", icon: "postgres" },
]

export const databases = [
  {
    name: "MongoDB",
    icon: "mongo" as TechIconName,
    kind: "NoSQL · Document store",
    note: "Indexed schemas, 10,000+ records, sub-200ms responses.",
  },
  {
    name: "PostgreSQL",
    icon: "postgres" as TechIconName,
    kind: "Relational · SQL",
    note: "Structured modelling with strong consistency.",
  },
  {
    name: "MySQL",
    icon: "mysql" as TechIconName,
    kind: "Relational · SQL",
    note: "Classic relational storage and SQL management.",
  },
]

export const skillGroups: {
  id: string
  title: string
  kicker: string
  icon: TechIconName
  skills: Skill[]
}[] = [
  {
    id: "languages",
    title: "Languages",
    kicker: "What I think in",
    icon: "braces",
    skills: [
      { name: "JavaScript", icon: "js" },
      { name: "Python", icon: "python" },
      { name: "SQL", icon: "sql" },
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    kicker: "What people touch",
    icon: "react",
    skills: [
      { name: "React", icon: "react" },
      { name: "HTML5", icon: "html" },
      { name: "CSS3", icon: "css" },
      { name: "Responsive Design", icon: "responsive" },
      { name: "Bootstrap", icon: "bootstrap" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    kicker: "What runs the logic",
    icon: "node",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "Django", icon: "django" },
      { name: "REST APIs", icon: "rest" },
      { name: "Authentication", icon: "auth" },
      { name: "JWT", icon: "jwt" },
    ],
  },
]

export const toolsAndLibraries: Skill[] = [
  { name: "Pandas", icon: "pandas" },
  { name: "NumPy", icon: "numpy" },
  { name: "Discord.js", icon: "discord" },
  { name: "Razorpay API", icon: "razorpay" },
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Docker", icon: "docker" },
  { name: "VS Code", icon: "vscode" },
  { name: "Postman", icon: "postman" },
]

export type PreviewKey = "tournax" | "donation" | "collab" | "bot" | "pets"

export type Project = {
  id: string
  index: string
  title: string
  category: string
  timeframe: string
  year: string
  tagline: string
  summary: string
  bullets: string[]
  stack: string[]
  metrics: { value: string; label: string }[]
  previewKey: PreviewKey
  screenshot?: string
  windowLabel: string
  liveUrl?: string
  liveLabel?: string
  highlights: string[]
}

export const projects: Project[] = [
  {
    id: "tournax",
    index: "01",
    title: "TournaX",
    category: "SaaS · Tournament Platform",
    timeframe: "Apr 2026 – Jun 2026",
    year: "2026",
    tagline: "Live SaaS tournament management, from registration to final score.",
    summary:
      "A live SaaS platform that takes tournament organizers from team registration to fixture generation, multi-stage brackets, real-time score updates, and final results — deployed to production with a responsive interface, error monitoring, and a CI/CD pipeline.",
    bullets: [
      "Developed and deployed a live SaaS tournament management platform at TournaX.fun for a company, handling 200+ tournament registrations.",
      "Built an organizer dashboard with match management, multi-stage bracket generation, and real-time score updates.",
      "Designed REST APIs with JWT authentication supporting team registration, fixture generation, and result tracking.",
      "Deployed to production with responsive design, error monitoring, and a CI/CD pipeline for continuous delivery.",
    ],
    stack: ["Node.js", "MongoDB", "JavaScript", "HTML", "CSS"],
    metrics: [
      { value: "200+", label: "tournament registrations" },
      { value: "Live", label: "deployed at TournaX.fun" },
      { value: "CI/CD", label: "error monitoring & delivery" },
    ],
    previewKey: "tournax",
    screenshot: "/screenshots/tournax.webp",
    windowLabel: "tournax.fun",
    liveUrl: "https://tournax.fun",
    liveLabel: "Visit TournaX.fun",
    highlights: ["Live in production", "Multi-stage brackets", "Real-time scores"],
  },
  {
    id: "donation",
    index: "02",
    title: "Donation Platform",
    category: "Fintech · Crowdfunding",
    timeframe: "Jul 2025 – Dec 2025",
    year: "2025",
    tagline: "Crowdfunding with real payments and an organizer's analytics cockpit.",
    summary:
      "A crowdfunding platform with Razorpay-backed donations, campaign management, and an admin dashboard that turns campaign performance, donor demographics, and fund disbursement into decisions — built to hold up under peak campaign traffic.",
    bullets: [
      "Developed a crowdfunding platform with secure authentication, campaign management, and payment gateway integration supporting real-time transactions.",
      "Built an admin dashboard with analytics on campaign performance, donor demographics, and fund disbursement tracking.",
      "Designed RESTful APIs with rate limiting and input sanitization, serving 500+ concurrent users during peak campaigns.",
      "Implemented a responsive UI with campaign progress bars, donation tiers, and social sharing features.",
    ],
    stack: ["Node.js", "MongoDB", "JavaScript", "Razorpay API", "HTML", "CSS"],
    metrics: [
      { value: "500+", label: "concurrent users at peak" },
      { value: "Real-time", label: "Razorpay transactions" },
      { value: "REST", label: "rate-limited & sanitized" },
    ],
    previewKey: "donation",
    screenshot: "/screenshots/donation-platform.webp",
    windowLabel: "project-showcase/donation-platform",
    liveUrl: "https://project-showcase-yf95p93mtni.qoder.website/donation-platform/index.html",
    liveLabel: "Open DonationMart",
    highlights: ["Razorpay integration", "Admin analytics", "Donation tiers"],
  },
  {
    id: "collab-learn",
    index: "03",
    title: "Collab Learn",
    category: "EdTech · Community",
    timeframe: "Jan 2026 – May 2026",
    year: "2026",
    tagline: "A collaborative learning hub where curiosity earns points.",
    summary:
      "An EdTech community where students ask doubts, answer peers, and share notes — powered by full-text search, peer moderation, and a gamification layer that lifted engagement by 35%.",
    bullets: [
      "Built an EdTech platform enabling students to ask doubts, answer peer questions, and share notes, fostering collaborative learning.",
      "Implemented gamification with reward points, leaderboards, and achievement badges, increasing user engagement by 35%.",
      "Designed a scalable architecture with full-text search across 5,000+ Q&A entries and AI-ready content tagging.",
      "Developed community moderation tools including flagging, upvoting, and user reputation scoring.",
    ],
    stack: ["Node.js", "MongoDB", "JavaScript", "HTML", "CSS"],
    metrics: [
      { value: "5,000+", label: "Q&A entries indexed" },
      { value: "+35%", label: "user engagement" },
      { value: "Full-text", label: "search + AI-ready tags" },
    ],
    previewKey: "collab",
    screenshot: "/screenshots/collab-learn.webp",
    windowLabel: "project-showcase/collab-learn",
    liveUrl: "https://project-showcase-yf95p93mtni.qoder.website/collab-learn/index.html",
    liveLabel: "Open Collab Learn",
    highlights: ["Gamification", "Full-text search", "Peer moderation"],
  },
  {
    id: "all-rounder",
    index: "04",
    title: "All Rounder",
    category: "Bot · Automation",
    timeframe: "2025",
    year: "2025",
    tagline: "One production-grade Discord bot to moderate, manage, and play.",
    summary:
      "A production-grade Discord bot that handles moderation, support tickets, music playback, and auto-moderation across 100+ concurrent guilds — with an event-driven core and rate-limit-aware request queuing.",
    bullets: [
      "Engineered a production-grade Discord bot with 15+ commands including moderation, ticket management, music playback, and auto-moderation.",
      "Integrated the Discord API with an event-driven architecture handling 100+ concurrent guilds with rate-limit-aware request queuing.",
      "Implemented a ticketing system with persistent database storage, logging pipeline, and role-based access control.",
      "Designed a modular command handler enabling rapid feature expansion without code duplication.",
    ],
    stack: ["Node.js", "JavaScript", "Discord.js", "MongoDB"],
    metrics: [
      { value: "15+", label: "commands" },
      { value: "100+", label: "concurrent guilds" },
      { value: "Modular", label: "command handler" },
    ],
    previewKey: "bot",
    windowLabel: "~/projects/all-rounder-bot",
    highlights: ["Ticketing system", "Auto-moderation", "Music playback"],
  },
  {
    id: "pet-adoption",
    index: "05",
    title: "Pet Adoption",
    category: "Marketplace · Social Good",
    timeframe: "Jan 2025 – May 2025",
    year: "2025",
    tagline: "A faster way to find the right pet, powered by indexed search.",
    summary:
      "A full-stack adoption marketplace with role-based access and filtered browsing by breed, age, and location. Indexed MongoDB queries keep 10,000+ pet records responding in under 200ms.",
    bullets: [
      "Built a full-stack pet adoption platform with user authentication, role-based access, and a responsive UI enabling seamless browsing across devices.",
      "Developed CRUD operations for pet listings with advanced search and filtering by breed, age, and location, reducing lookup time by 40%.",
      "Designed a MongoDB schema with optimized indexed queries, supporting 10,000+ pet records with sub-200ms response times.",
      "Implemented secure session-based authentication and input validation to prevent common web vulnerabilities.",
    ],
    stack: ["Node.js", "MongoDB", "JavaScript", "HTML", "CSS", "Bootstrap"],
    metrics: [
      { value: "10,000+", label: "pet records" },
      { value: "<200ms", label: "query response time" },
      { value: "−40%", label: "listing lookup time" },
    ],
    previewKey: "pets",
    screenshot: "/screenshots/pet-adoption.webp",
    windowLabel: "project-showcase/pet-adoption",
    liveUrl: "https://project-showcase-yf95p93mtni.qoder.website/pet-adoption/index.html",
    liveLabel: "Open Pet Adoption",
    highlights: ["Indexed search", "Role-based access", "Secure sessions"],
  },
]

export const journey = [
  {
    year: "2026",
    title: "Shipped to production.",
    description:
      "Turned two ambitious builds into real products — including a live SaaS platform running on the open web.",
    items: [
      {
        title: "TournaX",
        meta: "Apr 2026 – Jun 2026",
        text: "Launched a live SaaS tournament platform at TournaX.fun — 200+ registrations, multi-stage brackets, real-time score updates, and a CI/CD pipeline with error monitoring.",
        tags: ["Live SaaS", "REST APIs", "CI/CD"],
      },
      {
        title: "Collab Learn Platform",
        meta: "Jan 2026 – May 2026",
        text: "Built a gamified EdTech community with full-text search across 5,000+ Q&A entries, leaderboards, badges, and moderation tools.",
        tags: ["EdTech", "Gamification", "+35% engagement"],
      },
    ],
  },
  {
    year: "2025",
    title: "Went full-stack. Shipped real products.",
    description:
      "Built products end to end, learned to design for concurrency and scale, and put them in front of real users.",
    items: [
      {
        title: "Donation Platform",
        meta: "Jul 2025 – Dec 2025",
        text: "Shipped a crowdfunding platform with Razorpay payments, an admin analytics dashboard, and APIs serving 500+ concurrent users.",
        tags: ["Fintech", "Razorpay", "500+ concurrent users"],
      },
      {
        title: "All Rounder Discord Bot",
        meta: "2025",
        text: "Engineered a production-grade bot with 15+ commands, persistent ticketing, and an event-driven architecture across 100+ guilds.",
        tags: ["Discord.js", "Automation", "100+ guilds"],
      },
      {
        title: "Pet Adoption Website",
        meta: "Jan 2025 – May 2025",
        text: "Built an adoption marketplace with indexed MongoDB queries, supporting 10,000+ pet records with sub-200ms responses.",
        tags: ["MongoDB", "Sub-200ms", "−40% lookup time"],
      },
      {
        title: "MUIT Hackathon 2025",
        meta: "Hackathon",
        text: "Participated in MUIT Hackathon 2025.",
        tags: ["Hackathon", "Participant"],
      },
    ],
  },
  {
    year: "2024",
    title: "Started showing up.",
    description:
      "Got into the room, built under pressure, and started turning theory into working software.",
    items: [
      {
        title: "Smart India Hackathon 2024",
        meta: "Hackathon",
        text: "Participated in Smart India Hackathon 2024.",
        tags: ["Hackathon", "Participant"],
      },
    ],
  },
] as const

export const education = [
  {
    degree: "B.Tech in Computer Science & Engineering",
    school: "Aravali College of Engineering and Management",
    status: "Pursuing",
  },
  {
    degree: "Senior Secondary (12th)",
    school: "DAV Public School",
    status: "Completed",
  },
  {
    degree: "Secondary (10th)",
    school: "DAV Public School",
    status: "Completed",
  },
]

export const certifications = [
  "Certification Course on Artificial Intelligence — Infosys Foundation",
  "Deloitte Australia Cyber Job Simulation — Forage",
  "Full Stack Developer Certification — OneRoadmap",
]

export const achievements = [
  "Smart India Hackathon 2024 — Participant",
  "MUIT Hackathon 2025 — Participant",
]

export const languages = [
  { language: "English", level: "Professional Working Proficiency" },
  { language: "Hindi", level: "Native or Bilingual Proficiency" },
  { language: "Maithili", level: "Native or Bilingual Proficiency" },
]

export const marqueeHero = [
  "Full Stack Developer",
  "Node.js",
  "React",
  "Python",
  "MongoDB",
  "REST APIs",
  "Docker",
  "Problem Solver",
]

export const marqueeManifesto = [
  "Build fast",
  "Ship clean",
  "Scale smart",
  "Solve real problems",
]
