import { lazy, Suspense } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownRight } from "lucide-react";
import { Container } from "./Container";
import { MagneticButton } from "./MagneticButton";
import { useMediaQuery } from "../hooks/useMediaQuery";

// Three.js + fiber + drei are a heavy chunk. The viewer only ever renders
// on desktop widths (see isDesktop below), so it is code-split and never
// fetched by phone or tablet visitors.
const Model3D = lazy(() =>
  import("./Model3D").then((mod) => ({ default: mod.Model3D }))
);

function ModelSkeleton() {
  return (
    <div className="h-[420px] w-full animate-pulse rounded-xl4 border border-ice/10 bg-white/[0.02] xl:h-[480px]" />
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const isDesktop = useMediaQuery("(min-width: 1024px)");

  return (
    <section
      id="top"
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24"
    >
      {/* Ambient brand glow, decorative only, kept off scrolling containers */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-accent-gradient opacity-20 blur-[140px]"
      />

      <Container className="relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.h1
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance font-kanit text-5xl font-extrabold leading-[1.05] tracking-tighter sm:text-6xl md:text-7xl lg:text-8xl"
          >
            Full-stack builds.
            <br />
            <span className="gradient-text">Agentic AI</span>, shipped end to end.
          </motion.h1>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="mt-7 max-w-[46ch] text-lg leading-relaxed text-ice/75"
          >
            Backend, AI system, frontend, deployment, one person, proven by
            an Arabic-first Egyptian-law legal assistant.
          </motion.p>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mt-10"
          >
            <MagneticButton href="#work" icon={<ArrowDownRight size={18} />}>
              See the Work
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative hidden lg:block"
        >
          {isDesktop && (
            <Suspense fallback={<ModelSkeleton />}>
              <Model3D />
            </Suspense>
          )}
          <p className="mt-3 text-center text-xs text-ice/35">
            3D model: Personal Computer by Juan Foo, CC BY 4.0
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
