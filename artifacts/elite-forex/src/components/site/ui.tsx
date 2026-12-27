import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, animate, motion, useInView, useReducedMotion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, CalendarCheck, Navigation, Plus } from "lucide-react";
import { brand } from "@/data/content";
import { useDemo } from "@/lib/demo-context";
import { cn } from "@/lib/utils";

export const EASE = [0.16, 1, 0.3, 1] as const;

export function whatsappUrl(message?: string) {
  const number = brand.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
}

export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1240px] px-5 sm:px-8", className)}>{children}</div>;
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={cn("size-5", className)} aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

const buttonStyles = {
  solid: "btn-solid text-on-accent shadow-[0_8px_30px_-10px_rgb(var(--glow)/0.7)]",
  outline: "border border-edge bg-surface text-ink hover:border-accent-ink hover:text-accent-ink",
};

const buttonBase =
  "group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-lg px-6 py-3 text-center font-semibold transition-colors duration-200";

/** Opens the demo class popup. */
export function DemoButton({
  course,
  variant = "solid",
  className,
  children = "Book a demo class",
}: {
  course?: string;
  variant?: keyof typeof buttonStyles;
  className?: string;
  children?: ReactNode;
}) {
  const openDemo = useDemo();
  return (
    <button type="button" onClick={() => openDemo(course)} className={cn(buttonBase, buttonStyles[variant], className)}>
      <CalendarCheck className="size-5 shrink-0" aria-hidden="true" />
      {children}
    </button>
  );
}

export function Button({
  href,
  variant = "solid",
  icon,
  className,
  children,
}: {
  href: string;
  variant?: keyof typeof buttonStyles;
  icon?: "arrow" | "whatsapp" | "directions";
  className?: string;
  children: ReactNode;
}) {
  const classes = cn(buttonBase, buttonStyles[variant], className);
  const content = (
    <>
      {icon === "whatsapp" && <WhatsAppIcon className="shrink-0" />}
      {icon === "directions" && <Navigation className="size-5 shrink-0" aria-hidden="true" />}
      {children}
      {icon === "arrow" && (
        <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
      )}
    </>
  );
  if (href.startsWith("/")) return <Link href={href} className={classes}>{content}</Link>;
  const external = href.startsWith("http");
  return (
    <a href={href} className={classes} {...(external && { target: "_blank", rel: "noopener noreferrer" })}>
      {content}
    </a>
  );
}

/** Highlighted words inside a heading. */
export function Accent({ children }: { children: ReactNode }) {
  return <span className="accent-text">{children}</span>;
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex min-h-9 items-center rounded-full border-2 border-tag-ring bg-surface px-4 py-1 text-sm font-medium text-ink">
      {children}
    </span>
  );
}

export function SectionHeading({ tag, title, text }: { tag: string; title: ReactNode; text?: string }) {
  return (
    <Reveal className="mx-auto mb-12 max-w-3xl text-center">
      <Tag>{tag}</Tag>
      <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-[2.6rem]">{title}</h2>
      {text && <p className="mx-auto mt-4 max-w-[60ch] text-lg leading-relaxed text-soft">{text}</p>}
    </Reveal>
  );
}

/** Tips up into place the first time it is scrolled into view. */
export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 36, rotateX: 14, transformPerspective: 1100 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, transformPerspective: 1100 }}
      viewport={{ once: true, margin: "0px 0px -60px 0px" }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Mentor portrait, uncovered from the bottom up. The wrapper is what gets observed:
 * a fully clipped element never counts as being in view.
 */
export function Portrait({ className }: { className?: string }) {
  return (
    <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
      <motion.img
        src="/mentor.jpg"
        width={1000}
        height={1093}
        alt={`${brand.owner}, ${brand.title}`}
        variants={{
          hidden: { clipPath: "inset(100% 0% 0% 0% round 16px)" },
          show: { clipPath: "inset(0% 0% 0% 0% round 16px)" },
        }}
        transition={{ duration: 1.1, ease: EASE }}
        className={cn("w-full object-cover object-top", className)}
      />
    </motion.div>
  );
}

/** Headline whose lines slide up from behind a mask on page load. */
export function MaskedHeadline({ lines, className }: { lines: ReactNode[]; className?: string }) {
  return (
    <h1 className={className}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.14em] block overflow-hidden pb-[0.14em]">
          <motion.span
            className="block"
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 0.95, delay: 0.08 + i * 0.1, ease: EASE }}
          >
            {line}{" "}
          </motion.span>
        </span>
      ))}
    </h1>
  );
}

/** Counts up to values such as "500+" or "4.9/5"; anything after the number is kept as is. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const reduced = useReducedMotion();
  const [, digits = "0", suffix = ""] = value.match(/^([\d.]+)(.*)$/) ?? [];
  const decimals = digits.split(".")[1]?.length ?? 0;
  const [shown, setShown] = useState(reduced ? digits : (0).toFixed(decimals));

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, Number(digits), {
      duration: 1.4,
      ease: EASE,
      onUpdate: (v) => setShown(v.toFixed(decimals)),
    });
    return () => controls.stop();
  }, [inView, reduced, digits, decimals]);

  return (
    <span ref={ref} className="tabular-nums">
      <span className="sr-only">{value}</span>
      <span aria-hidden="true">{shown}{suffix}</span>
    </span>
  );
}

export function Accordion({ items }: { items: { question: string; answer: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((item, i) => {
        const isOpen = open === i;
        const id = item.question.toLowerCase().replace(/[^a-z0-9]+/g, "-");
        return (
          <div key={item.question} className={cn("panel overflow-hidden rounded-xl", isOpen && "border-accent-ink")}>
            <h3>
              <button
                type="button"
                id={`${id}-button`}
                aria-expanded={isOpen}
                aria-controls={`${id}-panel`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-6 px-5 py-4 text-left text-lg font-medium transition-colors hover:text-accent-ink"
              >
                {item.question}
                <Plus
                  aria-hidden="true"
                  className={cn("size-5 shrink-0 text-accent-ink transition-transform duration-300", isOpen && "rotate-45")}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${id}-panel`}
                  role="region"
                  aria-labelledby={`${id}-button`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-[65ch] px-5 pb-5 leading-relaxed text-soft">{item.answer}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function usePageTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${brand.name}` : brand.name;
  }, [title]);
}

/** Navy header for inner pages, with a price line that draws itself across the band. */
export function PageHero({ pageTitle, lines, intro }: { pageTitle: string; lines: string[]; intro: string }) {
  usePageTitle(pageTitle);
  const path = "M0 190 L110 150 L190 172 L330 96 L420 134 L560 70 L650 112 L800 38 L880 74 L1000 8";
  return (
    <section className="relative overflow-hidden glow-top bg-deep text-ink">
      <svg
        viewBox="0 0 1000 200"
        preserveAspectRatio="none"
        className="absolute inset-x-0 bottom-0 h-1/5 w-full lg:left-1/2 lg:h-4/5 lg:w-1/2"
        aria-hidden="true"
      >
        <motion.path
          d={`${path} L1000 200 L0 200 Z`}
          fill="var(--surface-2)"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.75 }}
          transition={{ duration: 1.2, delay: 0.7 }}
        />
        <motion.path
          d={path}
          fill="none"
          stroke="var(--candle-up)"
          strokeOpacity={0.55}
          strokeWidth={2}
          vectorEffect="non-scaling-stroke"
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={{ clipPath: "inset(0 0% 0 0)" }}
          transition={{ duration: 1.8, delay: 0.2, ease: EASE }}
        />
      </svg>
      <Container className="relative pb-24 pt-20 sm:pb-32 sm:pt-28">
        <MaskedHeadline lines={lines} className="text-[clamp(2.5rem,6vw,4.75rem)] font-bold leading-[1.04]" />
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: EASE }}
          className="mt-6 max-w-[52ch] text-lg leading-relaxed text-soft"
        >
          {intro}
        </motion.p>
      </Container>
    </section>
  );
}

export function ClosingCta({
  title = "Ready to start learning?",
  text = "Send us a message on WhatsApp. We will answer your questions and help you choose the right program.",
  message = "Hi, I'd like to enroll in Elite Forex Institution",
  secondary = { label: "View courses", href: "/courses" },
}: {
  title?: string;
  text?: string;
  message?: string;
  secondary?: { label: string; href: string };
}) {
  return (
    <section className="bg-page py-16 sm:py-24">
      <Container>
        <Reveal className="glow-panel glow-top rounded-3xl bg-surface px-6 py-14 text-center sm:px-12 sm:py-20">
          <h2 className="mx-auto max-w-[22ch] text-3xl font-semibold leading-tight sm:text-5xl">{title}</h2>
          <p className="mx-auto mt-5 max-w-[52ch] text-lg leading-relaxed text-soft">{text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <DemoButton />
            <Button href={whatsappUrl(message)} variant="outline" icon="whatsapp">Message us</Button>
            <Button href={secondary.href} variant="outline">{secondary.label}</Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
