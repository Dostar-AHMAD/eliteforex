import { brand, testimonials } from "@/data/content";
import { ClosingCta, Container, CountUp, PageHero, Reveal } from "@/components/site/ui";

const stats = [
  { num: "500+", label: "Students trained" },
  { num: "4.9/5", label: "Average rating" },
  { num: "95%", label: "Satisfaction rate" },
  { num: "2+", label: "Years teaching and trading" },
];

export default function Testimonials() {
  return (
    <>
      <PageHero
        pageTitle="Testimonials"
        lines={["In our students'", "own words"]}
        intro="What it is like to learn here, from people who have taken our programs. Individual results vary."
      />

      <section className="border-b border-line bg-surface py-14">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-4">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-soft">{s.label}</dt>
                <dd className="display text-4xl font-bold text-ink sm:text-5xl"><CountUp value={s.num} /></dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container className="gap-5 space-y-5 md:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={(i % 3) * 0.08} className="break-inside-avoid">
              <figure className="rounded-2xl border border-line bg-surface p-7">
                <blockquote className="text-lg leading-relaxed">“{t.text}”</blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <span className="block font-bold">{t.name}</span>
                  <span className="text-soft">{t.location.split(",")[0]}, {t.course}</span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <Reveal>
            <figure className="grid items-center gap-8 md:grid-cols-[14rem_1fr] md:gap-14">
              <img src="/profile.jpg" alt="" className="aspect-square w-40 rounded-2xl object-cover object-top md:w-full" />
              <div>
                <blockquote className="max-w-[34ch] text-2xl font-semibold leading-snug sm:text-3xl">
                  “My mission is not just to teach forex. It is to build confident, disciplined and financially independent
                  traders who make their families proud.”
                </blockquote>
                <figcaption className="mt-5 text-soft">{brand.owner}, founder and head mentor</figcaption>
              </div>
            </figure>
          </Reveal>
        </Container>
      </section>

      <ClosingCta title="Start your own story" />
    </>
  );
}
