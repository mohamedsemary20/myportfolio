export type ExperienceEntry = {
  role: string;
  org: string;
  period: string;
  summary: string;
};

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: "Freelance Developer",
    org: "Independent (Upwork, Contra, Mostaql)",
    period: "Current",
    summary:
      "Full-stack builds and AI agent / RAG integrations for independent clients, owning delivery end to end.",
  },
  {
    role: "Programming Instructor",
    org: "Seniyor (Educational Publishing)",
    period: "Current",
    summary:
      "Teaches programming fundamentals to secondary students, and supports social and e-commerce content: Reels scripts and bilingual product copy.",
  },
  {
    role: "Technical Trainer",
    org: "IEEE",
    period: "Prior",
    summary: "Delivered programming instruction and technical training sessions.",
  },
];
