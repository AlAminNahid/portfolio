import { type Project } from "@/types";

export const projects: Project[] = [
  {
    title: "Trailnotes",
    category: "Frontend",
    summary:
      "A free study site for developers who don't know what to learn next. Pick a subject, follow the roadmap from the first topic to the last, and read short, simple notes along the way.",
    highlights: [
      "7 roadmaps, from programming basics and DSA to system design, databases and AI engineering",
      "More than 350 notes in plain language with examples, each linked to the next one",
      "Search across topics and practice problems from any page with Cmd or Ctrl + K",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "shadcn/ui",
      "Markdown",
    ],
    links: [
      { label: "Live site", href: "https://trailnotes-roadmap.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AlAminNahid/Trailnotes" },
    ],
  },
  {
    title: "Relgari",
    category: "Full-stack",
    summary:
      "A train ticket site modelled on Bangladesh Railway, in Bangla and English. It searches real trains, holds exact seats, takes a demo payment, issues QR e-tickets and keeps a fair waiting room when a train is busy. No real tickets are sold and no money moves.",
    highlights: [
      "Waiting room per train and date: 150 people at a time, with a visible place in line that survives a refresh",
      "Tickets released in batches every 2 days at 5 PM, with each station getting its own share of seats",
      "Seat map for S_Chair, Snigdha and AC (day seats and night berths), updated every 3 seconds from a cheap version check",
      "Seats held for 5 minutes under a database lock, so the same seat can never be sold twice",
      "Cancel only the seats you do not need and keep the rest, with the fee and refund shown first",
      "QR e-tickets that anyone can verify, showing only the passenger's initials",
      "Argon2id passwords, encrypted NID, hashed session tokens, and per-visitor rate limits behind a signed proxy",
      "Real data: 225 stations and 122 intercity trains, with times in 12-hour Bangladesh style",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Zod",
      "shadcn/ui",
      "Tailwind CSS",
    ],
    links: [
      { label: "Live site", href: "https://relgari.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AlAminNahid/relgari" },
    ],
  },
  {
    title: "Nirapod Fine",
    category: "AI + Full-stack",
    role: "Thesis project · Co-developed",
    summary:
      "A web app that checks Bangladeshi traffic fine receipts against Road Transport Act 2018 rules. An AI model reads the receipt and writes the explanation; a deterministic rule engine makes every legal decision.",
    highlights: [
      "AI reads a receipt photo or PDF and the user reviews every field before analysis",
      "A plain-Python rule engine picks the section, checks the fine amount and chooses the result",
      "42 offence rules and 15 exception rules stored in PostgreSQL as versioned datasets",
      "A hash of each result is recorded on a smart contract so it can be verified later",
      "FastAPI backend with Clerk sign-in and a Next.js frontend",
    ],
    tags: [
      "Next.js",
      "FastAPI",
      "PostgreSQL",
      "SQLAlchemy",
      "Alembic",
      "Clerk",
      "Hardhat",
      "Solidity",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/AxisAkash/Nirapod_Fine.." },
    ],
  },
  {
    title: "AI Chat",
    category: "AI + Full-stack",
    summary:
      "Nova, a multi-conversation AI chat app. It talks to Google Gemini from the server, saves every conversation in PostgreSQL, and lets you pick up any chat where you left off.",
    highlights: [
      "Gemini is called only from a server-side API route, so the API key never reaches the browser",
      "Every conversation is saved in PostgreSQL on Neon through Prisma, with its messages kept as one JSON list",
      "New chats are titled from the first message; the sidebar reopens or deletes any past conversation",
      "Replies render through a Markdown renderer written from scratch, with code blocks you can copy in one click",
      "A system prompt keeps answers concise and asks for missing facts instead of inventing them",
      "Request bodies are validated before anything reaches Gemini or the database",
      "Starter suggestions, a typing indicator, and Enter to send with Shift + Enter for a new line",
      "Works on phones with a slide-out sidebar, and follows the system's light or dark setting",
    ],
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "Gemini API",
      "Prisma",
      "PostgreSQL",
      "Neon",
      "Tailwind CSS",
    ],
    links: [
      { label: "Live site", href: "https://ai-nova-chat.vercel.app/" },
      { label: "GitHub", href: "https://github.com/AlAminNahid/ai-chat" },
    ],
  },
  {
    title: "Bilimbi Studio",
    category: "Marketing website",
    featured: false,
    summary:
      "A marketing website for a small software studio in Dhaka, built with Next.js and deployed on Vercel.",
    highlights: [
      "Two-tier design tokens: brand primitives and semantic roles, with hand-written CSS",
      "All copy lives in typed constants, not inside components",
      "Validated contact-form API using Zod and an external email service",
      "Deployed on Vercel with preview deployments on pull requests",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod"],
    links: [
      { label: "Live site", href: "https://bilimbi-studio.is-a.dev" },
      {
        label: "GitHub",
        href: "https://github.com/AlAminNahid/bilimbi_studio",
      },
    ],
  },
  {
    title: "MessMaster",
    category: "Mobile + Backend",
    summary:
      "An Android app for running a shared mess: the meals each member eats, the bazar and utility costs, notices and the monthly meal rate. A Kotlin app talks to a NestJS and PostgreSQL API.",
    highlights: [
      "Create a mess and become its manager, or join one with its name and password or an invite from the manager",
      "Managers record daily meals, bazar expenses and utility costs; members see their own meals and bills",
      "Meal rate worked out each month as total expense over total meals, counted in Bangladesh time",
      "Notices for manager announcements and shopping requests from any member",
      "Manager tools to remove members, hand over ownership, change the mess password and view a monthly sheet",
      "Short-lived access tokens with hashed refresh tokens in cookies, role guards and per-client rate limits",
      "TypeORM migrations for the PostgreSQL schema",
      "Android client in Kotlin and XML using MVVM, Retrofit and coroutines",
    ],
    tags: [
      "Kotlin",
      "Android",
      "Retrofit",
      "NestJS",
      "TypeScript",
      "PostgreSQL",
      "TypeORM",
      "JWT",
    ],
    links: [
      {
        label: "GitHub (App)",
        href: "https://github.com/AlAminNahid/MessMasterApp",
      },
      {
        label: "GitHub (API)",
        href: "https://github.com/AlAminNahid/MessMasterApp_Backend",
      },
    ],
  },
];
