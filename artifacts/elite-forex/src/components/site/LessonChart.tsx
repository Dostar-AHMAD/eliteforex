import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "./ui";

/*
 * A scripted price story, not market data: a downtrend, a base (demand zone),
 * a break of structure, a return to the zone, then a move higher.
 */
const closes = [
  60, 57, 59, 53, 49, 52, 46, 42, 44, 39, 35, 37, 34, 36, 35, 41, 48, 55, 59, 57, 61, 57, 52, 47, 42, 38, 41, 47, 53, 51, 57,
  63, 61, 67, 73,
];
const wicks = [1.6, 2.4, 1.1, 2.9, 1.4, 2.1, 1.8];
const candles = closes.map((close, i) => {
  const open = i === 0 ? 63 : closes[i - 1];
  return {
    open,
    close,
    high: Math.max(open, close) + wicks[i % 7],
    low: Math.min(open, close) - wicks[(i + 3) % 7] * 0.8,
    up: close >= open,
  };
});

const W = 700;
const H = 420;
const TOP = 80;
const BOTTOM = 26;
const STEP = W / (candles.length + 1);
const x = (i: number) => STEP * (i + 1);
const y = (price: number) => ((TOP - price) / (TOP - BOTTOM)) * H;
const pct = (value: number, total: number) => `${(value / total) * 100}%`;

const lessons = [
  {
    tab: "Structure",
    text: "Price closes above the last lower high. That break is the first sign the downtrend is over.",
  },
  {
    tab: "Supply & demand",
    text: "The quiet base before a strong move marks a demand zone. Watch how price reacts when it returns.",
  },
  {
    tab: "Risk",
    text: "The stop goes below the zone and the target sits three times further away. You know the cost of being wrong before you enter.",
  },
];

function Label({ left, top, className, children }: { left: number; top: number; className?: string; children: string }) {
  return (
    <motion.span
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: 0.35 }}
      style={{ left: pct(left, W), top: pct(top, H) }}
      className={cn("absolute whitespace-nowrap rounded bg-page/85 px-1.5 py-0.5 text-xs font-semibold sm:text-sm", className)}
    >
      {children}
    </motion.span>
  );
}

export default function LessonChart() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.3 });
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [touched, setTouched] = useState(false);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setDrawn(true), reduced ? 0 : 1900);
    return () => clearTimeout(t);
  }, [reduced]);

  useEffect(() => {
    if (!drawn || touched || reduced || !inView) return;
    const t = setTimeout(() => setActive((a) => (a + 1) % lessons.length), 5500);
    return () => clearTimeout(t);
  }, [active, drawn, touched, reduced, inView]);

  const zone = { x: x(9.5), y: y(38.5), w: W - x(9.5), h: y(32) - y(38.5) };

  return (
    <div ref={ref}>
      <div className="flex flex-wrap gap-x-6 gap-y-1" role="group" aria-label="Choose a concept to see on the chart">
        {lessons.map((lesson, i) => (
          <button
            key={lesson.tab}
            type="button"
            aria-pressed={active === i}
            onClick={() => {
              setTouched(true);
              setActive(i);
            }}
            className={cn(
              "relative min-h-11 py-2 font-semibold transition-colors",
              active === i ? "text-accent-ink" : "text-soft hover:text-ink",
            )}
          >
            {lesson.tab}
            {active === i && (
              <motion.span layoutId="lesson-underline" className="absolute inset-x-0 bottom-1 h-0.5 bg-accent-fill" />
            )}
          </button>
        ))}
      </div>

      <div className="chart-grid relative mt-3 border-b border-line">
        <svg
          viewBox={`0 0 ${W} ${H}`}
          className="block w-full"
          role="img"
          aria-label="Illustrated candlestick chart showing a downtrend, a demand zone, a break of structure and a move higher"
        >
          <AnimatePresence>
            {drawn && active === 1 && (
              <motion.rect
                key="zone"
                x={zone.x}
                y={zone.y}
                height={zone.h}
                fill="var(--candle-up)"
                initial={{ width: 0, opacity: 0.22 }}
                animate={{ width: zone.w, opacity: 0.22 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: EASE }}
              />
            )}
            {drawn && active === 2 && (
              <motion.g key="risk" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                <motion.rect
                  x={x(25)}
                  width={W - x(25)}
                  initial={{ y: y(39), height: 0 }}
                  animate={{ y: y(66), height: y(39) - y(66) }}
                  transition={{ duration: 0.7, ease: EASE }}
                  fill="var(--candle-up)"
                  opacity={0.18}
                />
                <motion.rect
                  x={x(25)}
                  y={y(39)}
                  width={W - x(25)}
                  initial={{ height: 0 }}
                  animate={{ height: y(30) - y(39) }}
                  transition={{ duration: 0.5, ease: EASE }}
                  fill="var(--candle-down)"
                  opacity={0.32}
                />
                <line x1={x(25)} x2={W} y1={y(39)} y2={y(39)} stroke="var(--ink)" strokeWidth={1.5} />
              </motion.g>
            )}
          </AnimatePresence>

          {candles.map((c, i) => {
            const color = c.up ? "var(--candle-up)" : "var(--candle-down)";
            const bodyTop = y(Math.max(c.open, c.close));
            return (
              <motion.g
                key={i}
                initial={reduced ? false : { opacity: 0, scaleY: 0 }}
                animate={{ opacity: 1, scaleY: 1 }}
                transition={{ duration: 0.45, delay: 0.35 + i * 0.038, ease: EASE }}
                style={{ transformBox: "fill-box", transformOrigin: c.up ? "50% 100%" : "50% 0%" }}
              >
                <line x1={x(i)} x2={x(i)} y1={y(c.high)} y2={y(c.low)} stroke={color} strokeWidth={1.6} />
                <rect
                  x={x(i) - STEP * 0.32}
                  y={bodyTop}
                  width={STEP * 0.64}
                  height={Math.max(3, y(Math.min(c.open, c.close)) - bodyTop)}
                  fill={color}
                  rx={1}
                />
              </motion.g>
            );
          })}

          {drawn && !reduced && (
            <motion.g
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, y: [0, 14, -9, 7, -14, 0] }}
              transition={{ opacity: { duration: 0.4 }, y: { duration: 7, repeat: Infinity, ease: "easeInOut" } }}
            >
              <line x1={0} x2={W} y1={y(73)} y2={y(73)} stroke="var(--candle-up)" strokeWidth={1.2} strokeDasharray="3 6" opacity={0.7} />
              <circle cx={x(candles.length - 1)} cy={y(73)} r={5} fill="var(--ink)" />
              <motion.circle
                cx={x(candles.length - 1)}
                cy={y(73)}
                fill="none"
                stroke="var(--candle-up)"
                strokeWidth={2}
                initial={{ r: 5, opacity: 0.9 }}
                animate={{ r: 20, opacity: 0 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeOut" }}
              />
            </motion.g>
          )}

          <AnimatePresence>
            {drawn && active === 0 && (
              <motion.g key="structure" exit={{ opacity: 0 }}>
                <motion.line
                  x1={x(5)}
                  y1={y(53.6)}
                  y2={y(53.6)}
                  stroke="var(--ink)"
                  strokeWidth={2}
                  strokeDasharray="6 5"
                  initial={{ x2: x(5) }}
                  animate={{ x2: x(17) }}
                  transition={{ duration: 0.7, ease: EASE }}
                />
                <motion.circle
                  cx={x(17)}
                  cy={y(53.6)}
                  fill="none"
                  stroke="var(--ink)"
                  strokeWidth={2}
                  initial={{ r: 0 }}
                  animate={{ r: 15 }}
                  transition={{ duration: 0.5, delay: 0.55, ease: EASE }}
                />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>

        {drawn && active === 0 && <Label left={x(7)} top={y(60.5)}>Break of structure</Label>}
        {drawn && active === 1 && <Label left={x(13)} top={y(31.2)} className="text-accent-ink">Demand zone</Label>}
        {drawn && active === 2 && (
          <>
            <Label left={x(26)} top={y(71.5)} className="-translate-x-full text-accent-ink">Target 3R</Label>
            <Label left={x(24.5)} top={y(33.5)} className="-translate-x-full text-ink">Risk 1R</Label>
          </>
        )}
      </div>

      <div className="mt-4 grid">
        {lessons.map((lesson, i) => (
          <p
            key={lesson.tab}
            aria-hidden={active !== i}
            className={cn(
              "col-start-1 row-start-1 max-w-[58ch] leading-relaxed text-soft transition-opacity duration-500",
              active === i ? "opacity-100" : "opacity-0",
            )}
          >
            {lesson.text}
          </p>
        ))}
      </div>
      <p className="mt-2 text-sm text-soft">Teaching illustration, not live prices or a trade signal.</p>
    </div>
  );
}
