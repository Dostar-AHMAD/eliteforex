import { MapPin } from "lucide-react";
import { brand, highlights, values } from "@/data/content";
import { Button, ClosingCta, Container, CountUp, PageHero, Portrait, Reveal } from "@/components/site/ui";

const foundation = [
  {
    title: "Our mission",
    text: "To provide high quality forex education that helps every student trade with skill, discipline and confidence.",
  },
  {
    title: "Our vision",
    text: "To be Pakistan's most trusted forex education institution, known for disciplined and ethically grounded traders.",
  },
  {
    title: "Our promise",
    text: "Every student receives genuine mentorship, real market insight and the tools they need to keep improving.",
  },
];

export default function About() {
  return (
    <>
      <PageHero
        pageTitle="About"
        lines={["Built by a trader,", "for traders"]}
        intro="Elite Forex Institution exists to make serious forex education accessible to aspiring traders across Pakistan."
      />

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-20">
          <Reveal>
            <h2 className="text-4xl font-bold leading-[1.08] sm:text-5xl">{brand.owner}</h2>
            <p className="mt-2 text-lg font-semibold text-accent-ink">{brand.title}</p>
            <div className="mt-8 max-w-[62ch] space-y-5 text-lg leading-relaxed text-soft">
              <p>
                {brand.owner} founded the institution after more than three years of hands-on work in the forex market. He
                developed his strategies from the ground up, in real conditions, through discipline and smart money
                principles.
              </p>
              <p>
                He created this platform to share what he uses himself: applicable trading knowledge rather than theory on its
                own.
              </p>
              <p>
                Today the institution has trained hundreds of students, helping them develop the skills and mindset to
                approach global markets with confidence.
              </p>
            </div>
            <p className="mt-8 flex max-w-[46ch] gap-3 border-t border-line pt-6">
              <MapPin className="mt-0.5 size-5 shrink-0 text-accent-ink" aria-hidden="true" />
              <a href={brand.mapUrl} target="_blank" rel="noopener noreferrer" className="underline decoration-edge underline-offset-4 hover:text-accent-ink">{brand.location}</a>
            </p>
            <Button href={brand.directionsUrl} variant="outline" icon="directions" className="mt-5">Get directions</Button>
          </Reveal>
          <Portrait />
        </Container>
      </section>

      <section className="bg-surface-2 py-16 text-ink">
        <Container>
          <dl className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-4">
            {highlights.map((h) => (
              <div key={h.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-soft">{h.label}</dt>
                <dd className="display text-5xl font-bold text-accent-ink"><CountUp value={h.number} /></dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-3">
            {foundation.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.1}>
                <h2 className="text-2xl font-bold">{item.title}</h2>
                <p className="mt-3 text-lg leading-relaxed text-soft">{item.text}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
            <Reveal><h2 className="max-w-[12ch] text-4xl font-bold leading-[1.08] sm:text-5xl">What we hold ourselves to</h2></Reveal>
            <ul className="border-t border-line">
              {values.map((v) => (
                <li key={v.title} className="border-b border-line">
                  <Reveal className="grid gap-x-8 gap-y-2 py-7 sm:grid-cols-[13rem_1fr]">
                    <h3 className="flex items-center gap-3 self-start text-xl font-bold">
                      <v.icon className="size-6 text-accent-ink" aria-hidden="true" />
                      {v.title}
                    </h3>
                    <p className="text-lg leading-relaxed text-soft">{v.description}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <ClosingCta title="Come and see how we teach" />
    </>
  );
}
