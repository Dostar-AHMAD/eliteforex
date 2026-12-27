import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { Container, Reveal } from "./ui";

const steps = [
  { title: "Basics of trading", text: "Start from the fundamentals. No previous trading experience is needed." },
  { title: "Fundamental analysis", text: "Understand the economic events and news that move currencies." },
  { title: "Technical analysis", text: "Read price, structure, and supply and demand zones without relying on indicators." },
  { title: "Real account trading", text: "Watch live trades being placed and managed on a real account." },
  { title: "Risk management", text: "Decide what you can afford to lose before you enter, on every trade." },
  { title: "Trading psychology", text: "Build the discipline to follow your plan when money is on the line." },
];

export default function LearningPath() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <section className="bg-surface py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <h2 className="max-w-[14ch] text-4xl font-bold leading-[1.08] sm:text-5xl">Six skills, taught in order</h2>
            <p className="mt-5 max-w-[44ch] text-lg leading-relaxed text-soft">
              Every program covers all six. Each one builds on the last, so you always know why you are taking a trade.
            </p>
          </Reveal>
        </div>
        <ol ref={ref} className="relative">
          <span className="absolute bottom-6 left-[21px] top-6 w-0.5 bg-line" aria-hidden="true" />
          <motion.span
            style={{ scaleY: progress }}
            className="absolute bottom-6 left-[21px] top-6 w-0.5 origin-top bg-accent-fill"
            aria-hidden="true"
          />
          {steps.map((step, i) => (
            <motion.li
              key={step.title}
              initial={{ opacity: 0.25 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -32% 0px" }}
              transition={{ duration: 0.6 }}
              className="relative grid grid-cols-[44px_1fr] gap-5 pb-12 last:pb-0 sm:gap-7"
            >
              <span className="display grid size-11 place-items-center rounded-full bg-surface-2 text-lg font-bold tabular-nums text-ink ring-8 ring-page">
                {i + 1}
              </span>
              <div className="pt-1.5">
                <h3 className="display text-2xl font-bold">{step.title}</h3>
                <p className="mt-2 max-w-[48ch] text-lg leading-relaxed text-soft">{step.text}</p>
              </div>
            </motion.li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
