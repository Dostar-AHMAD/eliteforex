import { useEffect, useState, type PointerEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { EASE } from "./ui";

/** Two soft pools of light that drift behind a section. The section needs `relative isolate overflow-hidden`. */
export function Aurora() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="aurora aurora-a" />
      <div className="aurora aurora-b" />
    </div>
  );
}

/** Leans toward the mouse in 3D. Touch and reduced-motion users get a still card. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const reduced = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const spring = { stiffness: 140, damping: 18 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-7, 7]), spring);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [6, -6]), spring);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set((e.clientX - box.left) / box.width - 0.5);
    py.set((e.clientY - box.top) / box.height - 0.5);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div className="h-full min-w-0 [perspective:1200px]" onPointerMove={onMove} onPointerLeave={onLeave}>
      <motion.div style={{ rotateX, rotateY }} className={className}>
        {children}
      </motion.div>
    </div>
  );
}

/** Swaps between phrases. Screen readers only hear the first one. */
export function RotatingWords({ words }: { words: string[] }) {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setI((n) => (n + 1) % words.length), 3800);
    return () => clearInterval(t);
  }, [reduced, words.length]);

  return (
    <>
      <span className="sr-only">{words[0]}</span>
      <span aria-hidden="true" className="grid">
        <AnimatePresence initial={false}>
          <motion.span
            key={words[i]}
            initial={{ y: "105%" }}
            animate={{ y: "0%" }}
            exit={{ y: "-115%" }}
            transition={{ duration: 0.75, ease: EASE }}
            className="accent-text col-start-1 row-start-1 w-fit whitespace-nowrap"
          >
            {words[i]}
          </motion.span>
        </AnimatePresence>
      </span>
    </>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 160, damping: 30 });
  return <motion.div style={{ scaleX }} className="accent-bar absolute inset-x-0 -bottom-px h-[3px] origin-left" aria-hidden="true" />;
}

/** Band of topics that slides past under the hero. */
export function TopicTicker({ topics }: { topics: string[] }) {
  const row = (hidden: boolean) => (
    <ul className="flex shrink-0" aria-hidden={hidden}>
      {topics.map((t) => (
        <li key={t} className="display flex items-center whitespace-nowrap text-xl font-semibold sm:text-2xl">
          <span className="px-7">{t}</span>
          <svg viewBox="0 0 12 28" className="h-7 w-3" aria-hidden="true">
            <rect x="5.2" width="1.6" height="28" fill="var(--candle-up)" />
            <rect x="1" y="7" width="10" height="14" rx="1" fill="var(--candle-up)" />
          </svg>
        </li>
      ))}
    </ul>
  );
  return (
    <div className="marquee-wrap overflow-hidden border-y border-line bg-surface py-5">
      <div className="marquee flex w-max">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}

/** Feeds the mouse position to cards so their highlight follows it. */
export function usePointerSpotlight() {
  useEffect(() => {
    const onMove = (e: globalThis.PointerEvent) => {
      const card = (e.target as Element | null)?.closest?.<HTMLElement>(".panel-hover");
      if (!card) return;
      const box = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - box.left}px`);
      card.style.setProperty("--my", `${e.clientY - box.top}px`);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}
