import { services } from "@/data/content";
import LearningPath from "@/components/site/LearningPath";
import { ClosingCta, Container, PageHero, Reveal } from "@/components/site/ui";

const groups = [
  {
    title: "Reading the market",
    names: ["Real Analysis", "Fundamental Analysis", "Complete Price Action", "Supply & Demand", "Smart Money Concept", "Structure Based Trading"],
  },
  { title: "Putting it into practice", names: ["Trading Psychology", "Proven Strategies", "Real Account Trading"] },
  { title: "Learning your way", names: ["Flexible Timings", "One to One Session", "Money Back Guarantee"] },
];

const audience = [
  { title: "Absolute beginners", desc: "No prior knowledge needed. We start from zero and build a strong foundation." },
  { title: "Intermediate traders", desc: "Already trading but not getting results? Work on your strategy and your psychology." },
  { title: "Working professionals", desc: "Flexible session timings let you learn without disrupting your work." },
  { title: "Prop firm aspirants", desc: "Prepare for funded account challenges with a curriculum that covers them." },
  { title: "Investors", desc: "Manage your own capital with proper risk management behind every decision." },
  { title: "Stay-at-home parents", desc: "Study part-time from home, on a schedule that suits your family." },
];

export default function Services() {
  return (
    <>
      <PageHero
        pageTitle="Services"
        lines={["What you will learn,", "and how"]}
        intro="Forex education and mentorship that takes you from the first chart to trading with a plan."
      />

      <section className="bg-surface py-20 sm:py-28">
        <Container className="space-y-20">
          {groups.map((group) => (
            <div key={group.title} className="grid gap-8 lg:grid-cols-[1fr_2.2fr] lg:gap-16">
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <h2 className="max-w-[12ch] text-3xl font-bold leading-tight sm:text-4xl">{group.title}</h2>
              </Reveal>
              <ul className="grid gap-x-10 border-t border-line sm:grid-cols-2">
                {services
                  .filter((s) => group.names.includes(s.title))
                  .map((s) => (
                    <li key={s.title} className="group border-b border-line">
                      <Reveal className="flex gap-4 py-7">
                        <s.icon
                          className="mt-0.5 size-6 shrink-0 text-accent-ink transition-transform duration-300 group-hover:-translate-y-1"
                          aria-hidden="true"
                        />
                        <div>
                          <h3 className="text-xl font-bold">{s.title}</h3>
                          <p className="mt-1.5 leading-relaxed text-soft">{s.description}</p>
                        </div>
                      </Reveal>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal><h2 className="text-4xl font-bold leading-[1.08] sm:text-5xl">Who it suits</h2></Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
            {audience.map((a, i) => (
              <li key={a.title}>
                <Reveal delay={(i % 3) * 0.08}>
                  <h3 className="text-xl font-bold">{a.title}</h3>
                  <p className="mt-2 max-w-[40ch] text-lg leading-relaxed text-soft">{a.desc}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <LearningPath />

      <ClosingCta title="Find the program that fits" />
    </>
  );
}
