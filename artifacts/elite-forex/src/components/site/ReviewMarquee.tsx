import { testimonials } from "@/data/content";

function Cards({ hidden }: { hidden?: boolean }) {
  return (
    <div className="flex shrink-0 gap-5 pr-5" aria-hidden={hidden}>
      {testimonials.map((t) => (
        <figure key={t.name} className="panel flex w-[20rem] shrink-0 flex-col rounded-2xl p-6 sm:w-[23rem]">
          <blockquote className="leading-relaxed">“{t.text}”</blockquote>
          <figcaption className="mt-auto flex items-center gap-3 pt-6">
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-2 font-semibold text-accent-ink" aria-hidden="true">{t.avatar}</span>
            <span>
              <span className="block font-semibold">{t.name}</span>
              <span className="text-soft">{t.location.split(",")[0]}, {t.course}</span>
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/** Endless row of reviews; pauses on hover or focus. */
export default function ReviewMarquee() {
  return (
    <div className="marquee-wrap overflow-hidden" tabIndex={0} role="group" aria-label="Student reviews">
      <div className="marquee flex w-max">
        <Cards />
        <Cards hidden />
      </div>
    </div>
  );
}
