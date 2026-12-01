import { type Education } from "@/types";

export const aboutGreeting = "Hi, I'm Nahid.";

export const aboutStatement = {
  before: "I care about understanding the problem ",
  emphasis: "before",
  after: " writing the code, and about code other engineers can read.",
} as const;

export const aboutParagraphs: readonly string[] = [
  "I'm a software engineer at the start of my career, working on full-stack and AI-powered applications. I graduated in Computer Science & Engineering from AIUB, started as an intern in June 2026 and now work full-time as a Software Engineer.",
  "I'm still learning a lot, especially backend architecture and how to make AI features reliable. Alongside product work, I've co-authored two research papers.",
];

export const education: Education = {
  degree: "B.Sc. in Computer Science and Engineering",
  school: "American International University-Bangladesh (AIUB)",
  period: "2022 – 2026",
  grade: "3.66",
  scale: "/ 4.00 CGPA",
};
