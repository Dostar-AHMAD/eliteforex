import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { MarketScene } from "./scene/market-scene";

/**
 * The 3D shield and candlesticks behind the hero. The 3D code is loaded separately so the text
 * appears first, and it stops drawing whenever the hero is off screen or the tab is hidden.
 */
export default function HeroScene({ className }: { className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotion();
  const [state, setState] = useState<"loading" | "ready" | "failed">("loading");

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
        scene = createMarketScene(el, { still: Boolean(reduced), onReady: () => setState("ready") });
        observer.observe(host);
        document.addEventListener("visibilitychange", update);
        window.addEventListener("pointermove", onPointer, { passive: true });
        window.addEventListener("scroll", onScroll, { passive: true });
        update();
      })
      .catch(() => !cancelled && setState("failed"));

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
    <div className={cn("pointer-events-none overflow-hidden", className)} aria-hidden="true">
      <canvas
        ref={canvas}
        className={cn("block size-full transition-opacity duration-700", state === "ready" ? "opacity-100" : "opacity-0")}
      />
      {state === "failed" && (
        <img src="/logo-mark.png?v=2" alt="" className="absolute left-1/2 top-1/2 h-3/5 -translate-x-1/2 -translate-y-1/2 lg:left-[73%]" />
      )}
    </div>
  );
}
