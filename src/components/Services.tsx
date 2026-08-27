import { SERVICES } from "../data/services";
import { Container } from "./Container";
import { RevealOnScroll } from "./RevealOnScroll";

export function Services() {
  const [large, ...rest] = SERVICES;

  return (
    <section id="services" className="bg-white py-28 text-charcoal md:py-36">
      <Container>
        <RevealOnScroll>
          <h2 className="max-w-2xl text-balance font-kanit text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            What Mohamed takes on for clients.
          </h2>
        </RevealOnScroll>

        <div className="mt-14 grid grid-cols-1 gap-5 md:grid-cols-3">
          <RevealOnScroll className="md:col-span-2">
            <article className="flex h-full flex-col justify-between rounded-xl4 bg-accent-gradient p-9">
              <h3 className="max-w-md text-balance font-kanit text-3xl font-bold leading-tight text-charcoal sm:text-4xl">
                {large.title}
              </h3>
              <div>
                <p className="mt-5 max-w-md text-base leading-relaxed text-charcoal/80">
                  {large.description}
                </p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {large.tags.map((tag) => (
                    <li
                      key={tag}
                      className="rounded-full bg-charcoal/10 px-3.5 py-1.5 text-sm font-medium text-charcoal"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </RevealOnScroll>

          {rest.map((service, i) => (
            <RevealOnScroll key={service.title} delay={(i + 1) * 0.1}>
              <article className="flex h-full flex-col justify-between rounded-xl2 border border-charcoal/10 bg-charcoal/[0.03] p-7">
                <h3 className="font-kanit text-xl font-bold leading-snug">
                  {service.title}
                </h3>
                <div>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                    {service.description}
                  </p>
                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full bg-charcoal/10 px-3 py-1 text-xs font-medium text-charcoal/75"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </Container>
    </section>
  );
}
