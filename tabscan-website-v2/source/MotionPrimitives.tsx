import {
  animate,
  motion,
  useReducedMotion,
  useScroll,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { ReactNode } from "react";
import { useEffect, useRef, useState } from "react";

/**
 * 1. Animated Ambient Aurora Mesh Backdrop (MotionSites Backgrounds inspired)
 */
export function AuroraMeshBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="animate-aurora-a absolute -top-24 -left-24 h-[460px] w-[460px] rounded-full bg-indigo-400/35 blur-[110px]" />
      <div className="animate-aurora-b absolute top-1/4 -right-24 h-[480px] w-[480px] rounded-full bg-emerald-300/35 blur-[115px]" />
      <div className="animate-aurora-c absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-violet-400/28 blur-[120px]" />
      <div className="animate-aurora-a absolute top-2/3 right-1/4 h-[340px] w-[340px] rounded-full bg-amber-200/38 blur-[100px]" />
    </div>
  );
}

/**
 * 2. Kinetic Blur-to-Sharp Staggered Word Reveal
 */
interface BlurTextRevealProps {
  text: string;
  highlight?: string;
  className?: string;
}

export function BlurTextReveal({
  text,
  highlight,
  className = "",
}: BlurTextRevealProps) {
  const words = text.split(" ");
  const highlightWords = highlight ? highlight.split(" ") : [];

  return (
    <h1 className={className}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.48,
            delay: idx * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mr-[0.26em] inline-block"
        >
          {word}
        </motion.span>
      ))}
      {highlightWords.map((word, idx) => (
        <motion.span
          key={`hl-${word}-${idx}`}
          initial={{ opacity: 0, y: 18, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: 0.52,
            delay: (words.length + idx) * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="mr-[0.26em] inline-block bg-gradient-to-r from-indigo-600 via-violet-600 to-teal-600 bg-clip-text text-transparent"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
}

/**
 * 3. Interactive 3D Perspective Tilt + Specular Light Sheen Glass Card
 */
interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

export function TiltGlassCard({
  children,
  className = "",
  delay = 0,
}: TiltGlassCardProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 22 });

  const sheenBg = useMotionTemplate`radial-gradient(280px circle at ${mouseX}% ${mouseY}%, rgba(255,255,255,0.62), transparent 68%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    mouseX.set(px * 100);
    mouseY.set(py * 100);
    rawRotateX.set((0.5 - py) * 9);
    rawRotateY.set((px - 0.5) * 9);
  };

  const handleMouseLeave = () => {
    rawRotateX.set(0);
    rawRotateY.set(0);
    mouseX.set(50);
    mouseY.set(50);
  };

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      style={{
        rotateX,
        rotateY,
        transformPerspective: 950,
      }}
      whileHover={{ y: -4 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group relative overflow-hidden rounded-[22px] transition-shadow duration-300 ${className}`}
    >
      <motion.div
        aria-hidden="true"
        style={{ background: sheenBg }}
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * 4. Magnetic Spring Pill Button (with Glossy Hover Sheen)
 */
interface MagneticPillButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: "solid" | "outline";
  className?: string;
}

export function MagneticPillButton({
  children,
  onClick,
  variant = "solid",
  className = "",
}: MagneticPillButtonProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const x = useSpring(0, { stiffness: 320, damping: 20 });
  const y = useSpring(0, { stiffness: 320, damping: 20 });

  const onMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * 0.18);
    y.set(dy * 0.22);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  const base =
    variant === "solid"
      ? "bg-[#0A0D14] text-white border border-[#0A0D14] shadow-[0_10px_28px_-8px_rgba(10,13,20,0.45)] hover:bg-[#171c28]"
      : "bg-white/75 text-[#0A0D14] border border-[#0A0D14]/80 backdrop-blur-md hover:bg-white";

  return (
    <motion.button
      ref={ref}
      type="button"
      onClick={onClick}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x, y }}
      whileTap={{ scale: 0.96 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full px-5 py-2.5 text-sm font-semibold transition-colors ${base} ${className}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
      />
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
}

/**
 * 5. Infinite Kinetic Marquee Ticker
 */
interface InfiniteMarqueeProps {
  items: string[];
}

export function InfiniteMarquee({ items }: InfiniteMarqueeProps) {
  const doubled = [...items, ...items];
  return (
    <div className="relative overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
      <div className="animate-marquee flex w-max gap-3">
        {doubled.map((item, idx) => (
          <span
            key={`${item}-${idx}`}
            className="glass-pill-bar inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold text-slate-800 whitespace-nowrap"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500" />
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

/**
 * 6. Animated Spring Score Counter (0-100 Trust Meter)
 */
export function AnimatedScoreCounter({ value }: { value: number }) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const controls = animate(display, value, {
      duration: 0.55,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [value]);

  return <>{display}</>;
}

/**
 * 7. Scroll-Revealed Glass Section Container
 */
export function GlassSectionReveal({
  children,
  className = "",
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <motion.section
      id={id}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/**
 * Gentle section-level parallax. The offset is intentionally small so text
 * stays legible while the page gains the layered scroll rhythm of Motion Sites.
 */
export function ParallaxSection({
  children,
  className = "",
  id,
  offset = 24,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  offset?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    reduceMotion ? [0, 0, 0] : [offset, -offset * 0.35, -offset]
  );

  return (
    <motion.section
      ref={ref}
      id={id}
      style={{ y }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.section>
  );
}

/** A small independent layer for floating device mockups and background shapes. */
export function ParallaxLayer({
  children,
  className = "",
  distance = 18,
}: {
  children: ReactNode;
  className?: string;
  distance?: number;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [distance, -distance]
  );

  return (
    <motion.div ref={ref} style={{ y }} className={className}>
      {children}
    </motion.div>
  );
}

/** Thin progress rail that makes the long page feel like one guided sequence. */
export function ScrollProgressRail() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress, transformOrigin: "0% 50%" }}
      className="fixed top-0 left-0 z-[60] h-1 w-full bg-gradient-to-r from-indigo-600 via-violet-500 to-emerald-400"
    />
  );
}
