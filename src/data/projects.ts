// Arabic-Indic title, written as escapes so the source survives any editor
// or transport re-encoding. Renders as the project's real Arabic name:
// "al-musaid al-qanuni al-dhaki" ("The Smart Legal Assistant").
const LEGAL_ASSISTANT_ARABIC_TITLE =
  "\u0627\u0644\u0645\u0633\u0627\u0639\u062F \u0627\u0644\u0642\u0627\u0646\u0648\u0646\u064A \u0627\u0644\u0630\u0643\u064A";

export type Project = {
  title: string;
  arabicTitle?: string;
  status: string;
  description: string;
  stack: string[];
  repo?: string;
  featured?: boolean;
};

export const PROJECTS: Project[] = [
  {
    title: "AI Legal Assistant",
    arabicTitle: LEGAL_ASSISTANT_ARABIC_TITLE,
    status: "In progress \u00B7 Personal / graduation project",
    description:
      "A multi-tenant, Arabic-first assistant for Egyptian law, built RTL from the ground up. Retrieves answers from PDF and DOCX law texts and drafts rental, employment, and NDA contracts. The frontend was generated with opencode and integrated with a custom FastAPI backend.",
    stack: [
      "React",
      "Tailwind CSS",
      "FastAPI",
      "Groq Llama-3.3-70B",
      "RAG",
      "Arabic RTL",
    ],
    repo: "legalAssistant",
    featured: true,
  },
  {
    title: "EgyMate",
    status: "Team project",
    description:
      "A tourism app for exploring Egypt, built with a team. Includes a hieroglyphics decoder for translating ancient symbols into readable text.",
    stack: ["React", "Team project"],
  },
  {
    title: "IMDB Sentiment Analysis",
    status: "Coursework",
    description:
      "Compared Adam against SGD optimizers on a sentiment-classification task over the IMDB dataset, evaluated with confusion matrices and AUC-ROC curves.",
    stack: ["Python", "Model evaluation", "Sentiment analysis"],
  },
];
