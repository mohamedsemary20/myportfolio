const ROW_1 = [
  "React",
  "TypeScript",
  "Tailwind CSS",
  "Python",
  "FastAPI",
  "Node.js",
  "PostgreSQL",
];

const ROW_2 = [
  "LangChain",
  "LangGraph",
  "CrewAI",
  "RAG",
  "Qdrant",
  "MCP",
  "Groq",
  "OpenAI",
];

function Row({
  items,
  direction,
  variant,
}: {
  items: string[];
  direction: "left" | "right";
  variant: "solid" | "outline";
}) {
  const doubled = [...items, ...items];
  const textClass =
    variant === "solid"
      ? "text-ice"
      : "text-transparent [-webkit-text-stroke:1.5px_#D7E2EA66]";

  return (
    <div className="flex overflow-hidden">
      <div
        className={`marquee-track flex shrink-0 items-center gap-10 pr-10 ${
          direction === "left" ? "animate-marquee-left" : "animate-marquee-right"
        }`}
      >
        {doubled.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10">
            <span
              className={`font-kanit text-4xl font-bold uppercase tracking-tight sm:text-5xl ${textClass}`}
            >
              {item}
            </span>
            <span className="text-2xl text-ice/25" aria-hidden>
              /
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}

export function Marquee() {
  return (
    <section
      aria-label="Core stack"
      className="border-y border-ice/10 py-10"
    >
      <div className="flex flex-col gap-4">
        <Row items={ROW_1} direction="left" variant="solid" />
        <Row items={ROW_2} direction="right" variant="outline" />
      </div>
    </section>
  );
}
