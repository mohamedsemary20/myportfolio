import { GraduationCap, MapPin, Sparkles, BookOpen } from "lucide-react";
import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";

const FACTS = [
  { icon: MapPin, label: "Location", value: "Tanta, Egypt" },
  { icon: Sparkles, label: "Focus", value: "Generative & Agentic AI" },
  {
    icon: GraduationCap,
    label: "Education",
    value: "CS, El-Shorouk Academy (in progress)",
  },
  {
    icon: BookOpen,
    label: "Currently learning",
    value: "IBM RAG & Agentic AI, Coursera (in progress)",
  },
];

export function About() {
  return (
    <section id="about" className="py-28 md:py-36">
      <Container className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
        <RevealOnScroll>
          <h2 className="text-balance font-kanit text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Studying agentic systems while shipping them.
          </h2>
          <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ice/70">
            Mohamed is a Computer Science student at El-Shorouk Academy,
            currently working through IBM's ten-course RAG and Agentic AI
            specialization on Coursera: LangChain, LangGraph, CrewAI, vector
            databases, and MCP. He builds full-stack products end to end,
            from FastAPI backends to React interfaces, and ships them in
            Arabic and English alike.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.15}>
          <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl2 border border-ice/10 bg-ice/10 sm:grid-cols-2">
            {FACTS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="bg-charcoal p-6">
                <Icon size={20} className="text-ember" strokeWidth={1.75} />
                <dt className="mt-4 text-xs font-medium uppercase tracking-wide text-ice/45">
                  {label}
                </dt>
                <dd className="mt-1.5 text-base font-medium text-ice/90">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
