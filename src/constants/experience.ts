import { type ExperienceEntry } from "@/types";

export const experiences: ExperienceEntry[] = [
  {
    company: "Kolpo LTD",
    role: "Software Engineer",
    period: "Oct 2026 – Present",
    location: "United Kingdom · Remote",
    current: true,
    summary:
      "I'm part of the engineering team building the company's enterprise applications. I work on the frontend and backend, and on AI agents and knowledge bases when a product needs them.",
    tags: [
      "Next.js",
      "TypeScript",
      "shadcn/ui",
      "Zustand",
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Clerk",
      "Pydantic AI",
      "E2B",
      "Google Cloud Run",
      "Railway",
    ],
    items: [
      {
        title: "System design",
        text: "I help turn a business problem into a clear plan: what to build, how the database should look and how each part fits together.",
      },
      {
        title: "Frontend development",
        text: "I build the screens people use every day with Next.js and shadcn/ui, and manage shared state with Zustand.",
      },
      {
        title: "Backend development",
        text: "I build the APIs behind those screens with FastAPI, store the data in PostgreSQL and use Clerk for sign-in.",
      },
      {
        title: "Agentic chat system",
        text: "I build chat agents that get things done, not just talk. Some use Pydantic AI for tool calling. Others use manual orchestration, where our own code controls each step between the user, the model and the tools.",
      },
      {
        title: "Knowledge base",
        text: "I connect the agent to the company's own content, so its answers come from real information and not guesses.",
      },
      {
        title: "Sandboxed code execution",
        text: "Some questions need real calculation. The agent runs code in an isolated E2B sandbox, then answers with the result.",
      },
      {
        title: "Cloud deployment",
        text: "I take services live on Google Cloud Run and Railway.",
      },
    ],
    link: {
      label: "Company website",
      href: "https://www.kolpo.xyz/",
    },
  },
  {
    company: "AuraDev LTD",
    role: "Software Engineering Intern",
    period: "Jun 2026 – Sep 2026",
    location: "United Kingdom · Remote",
    summary:
      "My first engineering role. I worked on AuraScout, a platform that helps organisations find grants and write proposals with AI, across its Next.js frontend and FastAPI backend.",
    tags: [
      "Next.js",
      "shadcn/ui",
      "Zustand",
      "FastAPI",
      "SQLAlchemy",
      "Alembic",
      "PostgreSQL",
      "Cloudflare R2",
      "Clerk",
      "Plate.js",
    ],
    items: [
      {
        title: "AI proposal writing",
        text: "I worked on a chat that takes users from reading a grant to drafting the proposal. It stops at key steps, so a person approves the work before the AI moves on.",
      },
      {
        title: "Knowledge base",
        text: "I built a simple way for the AI to find the right files. It checks short summaries first, then opens only the documents it needs.",
      },
      {
        title: "Backend development",
        text: "I built APIs with FastAPI and PostgreSQL, with Clerk sign-in and access rules that keep each organisation's data separate.",
      },
      {
        title: "Document editing",
        text: "I added comments to the proposal editor so reviewers could leave feedback in place. I also helped with PDF and Word files and version history.",
      },
    ],
    link: { label: "Company website", href: "https://www.auradev.co.uk/" },
  },
];
