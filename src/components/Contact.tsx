import { Mail } from "lucide-react";
import { SITE_CONFIG } from "../config/site";
import { Container } from "./Container";
import { MagneticButton } from "./MagneticButton";
import { RevealOnScroll } from "./RevealOnScroll";

export function Contact() {
  return (
    <section id="contact" className="relative overflow-hidden py-32 md:py-44">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-gradient opacity-[0.12] blur-[160px]"
      />

      <Container className="relative text-center">
        <RevealOnScroll className="mx-auto flex max-w-2xl flex-col items-center">
          <h2 className="text-balance font-kanit text-5xl font-extrabold leading-[1.05] tracking-tighter sm:text-6xl lg:text-7xl">
            Let's build the <span className="gradient-text">next thing.</span>
          </h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-ice/70">
            Open to full-stack and agentic AI work, freelance or full-time.
            One email away.
          </p>

          <div className="mt-10">
            <MagneticButton
              href={`mailto:${SITE_CONFIG.email}`}
              icon={<Mail size={18} />}
            >
              Email Mohamed
            </MagneticButton>
          </div>

          <div className="mt-8 flex items-center gap-5">
            <a
              href={SITE_CONFIG.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-ice/20 text-ice/70 opacity-70 transition-opacity hover:opacity-100"
            >
              <img src="https://cdn.simpleicons.org/linkedin/D7E2EA" alt="" className="h-[19px] w-[19px]" />
            </a>
            <a
              href={SITE_CONFIG.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="grid h-11 w-11 place-items-center rounded-full border border-ice/20 text-ice/70 opacity-70 transition-opacity hover:opacity-100"
            >
              <img src="https://cdn.simpleicons.org/github/D7E2EA" alt="" className="h-[19px] w-[19px]" />
            </a>
          </div>

          <p className="mt-10 text-sm text-ice/45">
            Based in {SITE_CONFIG.location}
            {SITE_CONFIG.showPhone ? ` · ${SITE_CONFIG.phone}` : ""}
          </p>
        </RevealOnScroll>
      </Container>
    </section>
  );
}
