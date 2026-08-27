import { createRef, useRef, type RefObject } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS, type Project } from "../data/projects";
import { SITE_CONFIG } from "../config/site";
import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";

function useStableRefs<T>(length: number): RefObject<T>[] {
  const bag = useRef<RefObject<T>[] | null>(null);
  if (!bag.current) {
    bag.current = Array.from({ length }, () => createRef<T>()) as RefObject<T>[];
  }
  return bag.current;
}

function repoUrl(project: Project) {
  if (project.repo === "legalAssistant") return SITE_CONFIG.projects.legalAssistant.repo;
  return undefined;
}

function StackCard({
  project,
  index,
  cardRef,
  nextRef,
  isLast,
}: {
  project: Project;
  index: number;
  cardRef: RefObject<HTMLDivElement>;
  nextRef: RefObject<HTMLDivElement>;
  isLast: boolean;
}) {
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: nextRef,
    offset: ["start end", "start start"],
  });
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.92]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);
  const url = repoUrl(project);

  return (
    <div
      ref={cardRef}
      style={{ zIndex: index + 1 }}
      className="sticky top-0 flex min-h-[100dvh] items-center py-20"
    >
      <motion.article
        style={reduce || isLast ? undefined : { scale, opacity }}
        className={`w-full rounded-xl4 border p-9 sm:p-14 ${
          project.featured
            ? "border-transparent bg-accent-gradient text-charcoal"
            : "border-ice/10 bg-charcoal text-ice shadow-[0_1px_0_rgba(215,226,234,0.06)]"
        }`}
      >
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:items-start">
          <div>
            <h3 className="text-balance font-kanit text-3xl font-bold leading-tight sm:text-4xl">
              {project.title}
            </h3>
            <span
              className={`mt-3 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                project.featured
                  ? "bg-charcoal/10 text-charcoal/80"
                  : "bg-ember/10 text-ember"
              }`}
            >
              {project.status}
            </span>
            <p
              className={`mt-5 max-w-[58ch] text-base leading-relaxed ${
                project.featured ? "text-charcoal/80" : "text-ice/70"
              }`}
            >
              {project.description}
            </p>

            <ul className="mt-7 flex flex-wrap gap-2">
              {project.stack.map((tag) => (
                <li
                  key={tag}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-medium ${
                    project.featured
                      ? "bg-charcoal/10 text-charcoal"
                      : "bg-ice/10 text-ice/80"
                  }`}
                >
                  {tag}
                </li>
              ))}
            </ul>

            {url && (
              <a
                href={url}
                target="_blank"
                rel="noreferrer"
                className={`mt-8 inline-flex items-center gap-1.5 rounded-full px-6 py-3 text-sm font-semibold transition-colors ${
                  project.featured
                    ? "bg-charcoal text-ice hover:bg-charcoal/85"
                    : "bg-ice text-charcoal hover:bg-white"
                }`}
              >
                View Repository
                <ArrowUpRight size={16} />
              </a>
            )}
          </div>

          {project.arabicTitle && (
            <p
              dir="rtl"
              lang="ar"
              className={`text-right font-cairo text-3xl font-extrabold leading-snug sm:text-4xl ${
                project.featured ? "text-charcoal" : "gradient-text"
              }`}
            >
              {project.arabicTitle}
            </p>
          )}
        </div>
      </motion.article>
    </div>
  );
}

export function Projects() {
  const cardRefs = useStableRefs<HTMLDivElement>(PROJECTS.length);

  return (
    <section id="work" className="relative py-28 md:pb-10 md:pt-36">
      <Container>
        <RevealOnScroll>
          <h2 className="max-w-2xl text-balance font-kanit text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Selected work.
          </h2>
        </RevealOnScroll>
      </Container>

      <div className="relative mt-4">
        {PROJECTS.map((project, i) => (
          <Container key={project.title}>
            <StackCard
              project={project}
              index={i}
              cardRef={cardRefs[i]}
              nextRef={i < PROJECTS.length - 1 ? cardRefs[i + 1] : cardRefs[i]}
              isLast={i === PROJECTS.length - 1}
            />
          </Container>
        ))}
      </div>
    </section>
  );
}
