import { type Education } from "@/types";

export const aboutGreeting = "Hi, I'm Nahid.";

export const aboutStatement = {
  before:
    "I start by understanding what the user needs, then design how it should work ",
  emphasis: "before",
  after:
    " I write any code. I structure that code so the next engineer can read it and build on it.",
} as const;

export const aboutParagraphs: readonly string[] = [
  "I'm a software engineer at the start of my career, working on full-stack SaaS and B2B products, plus AI agents and RAG systems. I graduated in Computer Science & Engineering from AIUB, started as an intern in June 2026 and now work full-time as a Software Engineer.",
  "I'm still learning a lot, especially system design, backend architecture and AI engineering. Alongside product work, I've co-authored two research papers.",
];

export const education: Education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "American International University-Bangladesh (AIUB)",
  period: "2022 – 2026",
  grade: "3.66",
  scale: "/ 4.00 CGPA",
};
