import { type CtaLink } from "@/types";

export const hero = {
  status: "Remote Software Engineer at Kolpo LTD, UK",
  nameLines: ["Al Amin", "Hossain Nahid"],
  intro:
    "I build full-stack SaaS and B2B products with AI agents and RAG built in.",
  introHighlights: ["full-stack SaaS and B2B products", "AI agents", "RAG"],
} as const;

export const ctaLinks: CtaLink[] = [
  { label: "See my projects", href: "#projects", variant: "primary" },
  { label: "Get in touch", href: "#contact", variant: "secondary" },
];
