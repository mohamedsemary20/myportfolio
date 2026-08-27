import { EXPERIENCE } from "../data/experience";
import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";

export function Experience() {
  return (
    <section id="experience" className="py-28 md:py-36">
      <Container>
        <RevealOnScroll>
          <h2 className="max-w-2xl text-balance font-kanit text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            Teaching it, freelancing it, building it.
          </h2>
        </RevealOnScroll>

        <div className="relative mt-16 border-l border-ice/15 pl-10 sm:pl-14">
          {EXPERIENCE.map((entry, i) => (
            <RevealOnScroll key={entry.role} delay={i * 0.08}>
              <div className="relative grid gap-2 pb-14 last:pb-0 sm:grid-cols-[220px_1fr] sm:gap-8">
                <span
                  aria-hidden
                  className="absolute -left-[45px] top-1.5 h-3 w-3 rounded-full bg-accent-gradient sm:-left-[61px]"
                />
                <div>
                  <p className="text-xl font-semibold text-ice">{entry.role}</p>
                  <p className="mt-1 text-base text-ice/55">{entry.org}</p>
                  <span className="mt-3 inline-block rounded-full bg-ember/10 px-3 py-1 text-xs font-medium text-ember">
                    {entry.period}
                  </span>
                </div>
                <p className="max-w-[60ch] text-base leading-relaxed text-ice/70">
                  {entry.summary}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
