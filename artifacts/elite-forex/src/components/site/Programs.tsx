import { CalendarDays, Check, Clock } from "lucide-react";
import { packages } from "@/data/content";
import { cn } from "@/lib/utils";
import { Tilt } from "./motion";
import { Button, DemoButton, Reveal, whatsappUrl } from "./ui";

const toNumber = (price: string) => Number(price.replace(/,/g, ""));

const pictures = [
  { src: "/course-basic-photo.jpg", alt: "A class at their desks watching a teacher present charts on a screen" },
  { src: "/course-elite-table.jpg", alt: "Three men with laptops at a round table while one of them explains" },
  { src: "/course-one-to-one-desk.jpg", alt: "A mentor and a student in suits talking across a desk" },
];

/** Each program leads with what it adds to the one before, so the differences are easy to see. */
export default function Programs() {
  return (
    <div className="grid items-stretch gap-6 lg:grid-cols-3">
      {packages.map((pkg, i) => {
        const previous = packages[i - 1];
        const added = previous ? pkg.features.filter((f) => !previous.features.includes(f)) : pkg.features;
        const shared = previous ? previous.features : [];
        const saving = pkg.salePrice && pkg.originalPrice ? toNumber(pkg.originalPrice) - toNumber(pkg.salePrice) : 0;
        return (
          <Reveal key={pkg.name} delay={i * 0.1} className="h-full">
            <Tilt className="h-full">
              <article
                className={cn("group panel panel-hover flex h-full flex-col rounded-2xl p-4", pkg.featured && "beam glow-panel")}
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    {...pictures[i]}
                    width={960}
                    height={540}
                    loading="lazy"
                    className="aspect-video w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col px-2 pb-2 pt-6">
                  <h3 className="text-xl font-semibold">{pkg.name}</h3>
                  <p className="mt-2 flex items-center gap-2 text-soft">
                    <CalendarDays className="size-4 shrink-0" aria-hidden="true" />
                    {pkg.duration.toLowerCase()}
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-soft">
                    <Clock className="size-4 shrink-0" aria-hidden="true" />
                    {pkg.timing.replace(" OR ", " or ")}
                  </p>
                  <div className="mt-5 min-h-[4.75rem]">
                    {pkg.salePrice ? (
                      <>
                        <p className="display text-3xl font-bold tabular-nums text-accent-ink">
                          {pkg.currency} {pkg.salePrice}
                        </p>
                        <p className="mt-1 text-soft">
                          <s>{pkg.originalPrice}</s>, you save {saving.toLocaleString("en-US")}
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="display text-3xl font-bold text-accent-ink">Ask for a price</p>
                        <p className="mt-1 text-soft">Set around your goals and schedule</p>
                      </>
                    )}
                  </div>
                  <p className="mt-5 border-t border-line pt-5 font-semibold">
                    {previous ? `Everything in ${previous.name}, plus:` : "What you get:"}
                  </p>
                  <ul className="mb-7 mt-3 space-y-2">
                    {[...added, ...shared].map((f, n) => (
                      <li key={f} className={cn("flex gap-3", previous && (n < added.length ? "font-semibold" : "text-soft"))}>
                        <Check className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    href={whatsappUrl(`Hi, I'm interested in the ${pkg.name} at Elite Forex Institution`)}
                    variant={pkg.featured ? "solid" : "outline"}
                    icon="whatsapp"
                    className="mt-auto w-full"
                  >
                    {pkg.cta}
                  </Button>
                  <DemoButton course={pkg.name} variant="outline" className="mt-3 w-full border-transparent bg-transparent" />
                </div>
              </article>
            </Tilt>
          </Reveal>
        );
      })}
    </div>
  );
}
