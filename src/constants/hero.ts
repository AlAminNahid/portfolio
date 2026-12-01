import { type CtaLink } from "@/types";

export const hero = {
  status: "Software Engineer at Kolpo LTD",
  location: "Dhaka, Bangladesh",
  nameLines: ["Al Amin", "Hossain Nahid"],
  intro:
    "I build full-stack products and AI features: agentic chat, tool calling and knowledge retrieval.",
  introHighlights: ["full-stack products", "AI features"],
} as const;

export const ctaLinks: CtaLink[] = [
  { label: "See my projects", href: "#projects", variant: "primary" },
  { label: "Get in touch", href: "#contact", variant: "secondary" },
];
