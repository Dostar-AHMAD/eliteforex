import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { EASE } from "./ui";
import type { MarketScene } from "./scene/market-scene";

/**
 * The hero portrait in front of moving 3D candlesticks. The 3D code is loaded separately so the text
 * appears first, and it stops drawing whenever the hero is off screen or the tab is hidden.
 */
export default function HeroScene({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const el = canvas.current!;
    const host = el.parentElement!;
    let scene: MarketScene | null = null;
    let cancelled = false;
    let visible = true;

    const update = () => scene?.setRunning(visible && !document.hidden);
    const onPointer = (e: PointerEvent) => {
      if (e.pointerType === "mouse") scene?.setPointer((e.clientX / window.innerWidth) * 2 - 1, 1 - (e.clientY / window.innerHeight) * 2);
    };
    const onScroll = () => {
      const box = host.getBoundingClientRect();
      scene?.setScroll(Math.min(1, Math.max(0, (72 - box.top) / box.height)));
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });

    import("./scene/market-scene")
      .then(({ createMarketScene }) => {
        if (cancelled) return;
        scene = createMarketScene(el, { still: Boolean(reduced), onReady: () => setReady(true) });
        observer.observe(host);
        document.addEventListener("visibilitychange", update);
        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      })
      .catch(() => {}); // the portrait still shows without the 3D backdrop

    return () => {
      cancelled = true;
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("scroll", onScroll);
      scene?.dispose();
    };
  }, [reduced]);

  return (
    <div className={cn("pointer-events-none overflow-hidden", className)}>
      <canvas
        ref={canvas}
        aria-hidden="true"
        className={cn("block size-full transition-opacity duration-700", ready ? "opacity-100" : "opacity-0")}
      />
      <div className="absolute bottom-0 left-1/2 w-[21rem] max-w-[92%] -translate-x-1/2 sm:w-[27rem] lg:left-[calc(50%+min(23.5%,380px))] lg:w-[min(46vw,44rem)]">
        <motion.img
          src="/hero-mentor.webp"
          width={1188}
          height={1192}
          alt="Elite Forex Institution mentor in a black suit"
          fetchPriority="high"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: EASE }}
          className="block h-auto w-full [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
        />
      </div>
    </div>
  );
}
