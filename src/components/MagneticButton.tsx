import { useRef, type ReactNode, type MouseEvent } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";

// Shape lock: every interactive control on the page is full-pill.
// Cards and plates use the 40/50/60px radius system instead (see Container
// usage in section components). Never mix the two.
type MagneticButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "ghost";
  external?: boolean;
  icon?: ReactNode;
  onClick?: (e: MouseEvent) => void;
  className?: string;
};

export function MagneticButton({
  href,
  children,
  variant = "primary",
  external,
  icon,
  onClick,
  className = "",
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.2 });

  function handleMouseMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduce || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * 0.3);
    y.set((e.clientY - (rect.top + rect.height / 2)) * 0.4);
  }

  function handleMouseLeave() {
    x.set(0);
    y.set(0);
  }

  const base =
    "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-tight whitespace-nowrap transition-colors duration-200";
  // High-contrast, WCAG-safe combinations only: solid ice on charcoal, or an
  // ice ring on charcoal. The magenta-to-ember gradient is reserved for text
  // accents and glows, never for button fill under small button text.
  const styles =
    variant === "primary"
      ? "bg-ice text-charcoal hover:bg-white"
      : "border border-ice/30 text-ice hover:border-ice/70 hover:bg-ice/5";

  return (
    <motion.a
      ref={ref}
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: springX, y: springY }}
      whileTap={reduce ? undefined : { scale: 0.96 }}
      className={`${base} ${styles} ${className}`}
    >
      {children}
      {icon}
    </motion.a>
  );
}
