export type Service = {
  title: string;
  description: string;
  tags: string[];
  size: "large" | "small";
};

export const SERVICES: Service[] = [
  {
    title: "Agentic AI & RAG Systems",
    description:
      "Retrieval-augmented pipelines and multi-step agents that reason over real documents, backed by vector search and evaluated before they ship.",
    tags: ["LangChain", "LangGraph", "CrewAI", "Qdrant", "MCP", "OpenAI", "Groq"],
    size: "large",
  },
  {
    title: "Full-Stack Web Apps",
    description: "React and TypeScript frontends on FastAPI or Node backends, with auth and REST APIs done properly.",
    tags: ["React", "TypeScript", "FastAPI", "Node.js", "PostgreSQL"],
    size: "small",
  },
  {
    title: "Arabic-First Products",
    description: "Bilingual interfaces and true RTL layouts, not a mirrored afterthought.",
    tags: ["Arabic RTL", "Bilingual UI"],
    size: "small",
  },
  {
    title: "AI-Assisted Delivery",
    description: "opencode-generated frontends wired to hand-built backends, with prompt engineering tuned for the task.",
    tags: ["opencode", "Prompt Engineering", "ReportLab"],
    size: "small",
  },
];
