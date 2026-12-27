import { useEffect, useState } from "react";
import { Play } from "lucide-react";
import { brand } from "@/data/content";

const cover = "group absolute inset-0 block size-full text-left lg:rounded-2xl";

/**
 * Shows the cover picture first, then plays our own video file on the page once someone presses play.
 * Without a file it uses TikTok's player. If neither will play, the cover becomes a link to TikTok.
 */
export default function HomeVideo() {
  const [state, setState] = useState<"cover" | "playing" | "blocked">("cover");
  const { file, id, title, url } = brand.homeVideo;

  useEffect(() => {
    if (state !== "playing" || file) return;
    const onMessage = (e: MessageEvent) => {
      if (e.origin === "https://www.tiktok.com" && e.data?.type === "onPlayerError") setState("blocked");
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [state, file]);

  const picture = (
    <>
      <img
        src="/video-cover.jpg"
        alt=""
        width={720}
        height={1280}
        loading="lazy"
        className="size-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute left-1/2 top-[56%] grid size-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent-fill text-on-accent shadow-xl shadow-black/50 transition-transform duration-300 group-hover:scale-110">
        <Play className="ml-1 size-8 fill-current" aria-hidden="true" />
      </span>
      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-page via-page/85 to-transparent px-5 pb-5 pt-16">
        <span className="display block text-xl font-semibold">{title}</span>
        <span className="text-soft" role="status">
          {state === "blocked" ? "Tap to watch on TikTok" : "90-second video"}
        </span>
      </span>
    </>
  );

  return (
    <div className="glow-panel relative aspect-[9/16] w-full overflow-hidden bg-deep max-lg:border-x-0 sm:max-lg:aspect-[4/5] lg:rounded-2xl">
      {state === "playing" && file && (
        <video
          src={file}
          poster="/video-cover.jpg"
          aria-label={title}
          controls
          autoPlay
          playsInline
          onError={() => setState("blocked")}
          className="absolute inset-0 size-full bg-deep object-contain"
        />
      )}
      {state === "playing" && !file && (
        <iframe
          src={`https://www.tiktok.com/player/v1/${id}?autoplay=1&rel=0&description=0&music_info=0`}
          title={title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      )}
      {state === "cover" && (
        <button type="button" onClick={() => setState("playing")} aria-label={`Play video: ${title}`} className={cover}>
          {picture}
        </button>
      )}
      {state === "blocked" && (
        <a href={url} target="_blank" rel="noopener noreferrer" className={cover}>
          {picture}
        </a>
      )}
    </div>
  );
}
