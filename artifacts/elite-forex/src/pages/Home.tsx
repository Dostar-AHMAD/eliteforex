import { motion } from "framer-motion";
import { Brain, Check, Clock, Eye, GraduationCap, Layers, LineChart, MonitorPlay, ShieldCheck, UserRound, X } from "lucide-react";
import { brand, faqs, highlights } from "@/data/content";
import { Aurora, RotatingWords, Tilt, TopicTicker } from "@/components/site/motion";
import HomeVideo from "@/components/site/HomeVideo";
import HeroScene from "@/components/site/HeroScene";
import LessonChart from "@/components/site/LessonChart";
import Programs from "@/components/site/Programs";
import ReviewMarquee from "@/components/site/ReviewMarquee";
import {
  Accent, Accordion, Button, ClosingCta, Container, CountUp, DemoButton, EASE, MaskedHeadline, Portrait, Reveal, SectionHeading, Tag, usePageTitle, whatsappUrl,
} from "@/components/site/ui";

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 18 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, delay, ease: EASE },
});

const features = [
  { icon: MonitorPlay, title: "Real account trading", text: "Watch live trades executed on real accounts, with the reasoning behind each one." },
  { icon: LineChart, title: "Complete price action", text: "Read charts without indicators, using pure price movement." },
  { icon: Layers, title: "Supply, demand and smart money", text: "Find the zones where institutions trade and learn to plan around them." },
  { icon: Brain, title: "Trading psychology", text: "Build the mindset, discipline and emotional control that trading asks for." },
  { icon: UserRound, title: "One-to-one sessions", text: "Personal coaching shaped around your goals and your pace." },
];

const reasons = [
  { icon: MonitorPlay, title: "Live market trading", text: "Learn from authentic market experience, not theory alone." },
  { icon: GraduationCap, title: "Structured curriculum", text: "A step-by-step path from the basics to Smart Money Concepts." },
  { icon: UserRound, title: "Personal mentorship", text: "Direct access to your mentor for answers and feedback." },
  { icon: Clock, title: "Flexible schedules", text: "Session times that fit around your work or studies." },
  { icon: ShieldCheck, title: "Risk comes first", text: "Decide what you can afford to lose before every trade." },
  { icon: Eye, title: "Honest teaching", text: "No profit guarantees. We tell you about the risks as well." },
];

const without = ["Copying setups from random videos", "Changing strategy after every loss", "Entering trades with no stop loss", "No one to review your mistakes"];
const withUs = ["One curriculum, taught in order", "A trading plan you understand", "Risk decided before you enter", "A mentor who gives you feedback"];

function PlanCard({ title, items, good }: { title: string; items: string[]; good?: boolean }) {
  const Icon = good ? Check : X;
  return (
    <Reveal delay={good ? 0.1 : 0} className={`panel rounded-2xl p-5 sm:p-7 ${good ? "glow-panel" : ""}`}>
      <h3 className="text-xl font-semibold">{title}</h3>
      <ul className="mt-5 space-y-3">
        {items.map((item, i) => (
          <motion.li
            key={item}
            initial={{ opacity: 0, x: good ? 24 : -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 + i * 0.08, ease: EASE }}
            className="flex items-center gap-3 rounded-lg border border-line bg-page px-4 py-3"
          >
            <Icon className={`size-5 shrink-0 ${good ? "text-accent-ink" : "text-soft"}`} aria-hidden="true" />
            {item}
          </motion.li>
        ))}
      </ul>
    </Reveal>
  );
}

export default function Home() {
  usePageTitle();
  return (
    <>
      <section className="relative isolate flex flex-col overflow-hidden bg-deep">
        <Container className="flex flex-col justify-center pt-14 sm:pt-20 lg:min-h-[min(calc(100svh-72px),860px)] lg:py-14">
          <div className="lg:max-w-[36rem]">
            <motion.div {...rise(0)} className="mb-6 flex flex-wrap gap-2">
              <Tag>In Lahore and online</Tag>
              <Tag>Group and one-to-one</Tag>
            </motion.div>
            <MaskedHeadline
              lines={["Master the", <RotatingWords key="words" words={["Forex Markets", "Gold Market", "Currency Pairs"]} />, "with Precision"]}
              className="text-[clamp(2.6rem,5vw,4.4rem)] font-bold leading-[1.12]"
            />
            <motion.p {...rise(0.35)} className="mt-6 max-w-[46ch] text-lg leading-relaxed text-soft">
              Learn forex the right way with {brand.owner}: structured lessons, real account practice and personal mentorship.
            </motion.p>
            <motion.div {...rise(0.45)} className="mt-8 flex flex-wrap gap-3">
              <DemoButton />
              <Button href="/courses" variant="outline" icon="arrow">Explore courses</Button>
            </motion.div>
            <motion.dl {...rise(0.55)} className="mt-10 grid grid-cols-3 gap-5 border-t border-line pt-7">
              {highlights.slice(0, 3).map((h) => (
                <div key={h.label} className="flex flex-col-reverse justify-end">
                  <dt className="text-soft">{h.label}</dt>
                  <dd className="display text-3xl font-bold"><CountUp value={h.number} /></dd>
                </div>
              ))}
            </motion.dl>
          </div>
        </Container>
        <HeroScene className="relative -z-20 h-[24rem] sm:h-[30rem] lg:absolute lg:inset-0 lg:h-auto" />
        <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-[62%] bg-gradient-to-r from-deep from-35% via-deep/80 via-65% to-transparent lg:block" />
      </section>

      <TopicTicker topics={["Price action", "Smart money", "Supply and demand", "Market structure", "Risk management", "Trading psychology", "Fundamentals", "Live sessions"]} />

      <section className="relative isolate overflow-hidden py-20 sm:py-24">
        <Aurora />
        <Container className="grid items-center gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
          <Reveal>
            <Tag>Inside a lesson</Tag>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">See the chart <Accent>the way we teach it</Accent></h2>
            <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-soft">
              Every candle is part of a story. Pick a concept and watch the same chart explained three ways: where the trend turned,
              where buyers stepped in, and how much to risk.
            </p>
            <Button href="/services" variant="outline" icon="arrow" className="mt-8">What you will learn</Button>
          </Reveal>
          <Reveal delay={0.1} className="min-w-0">
            <Tilt className="beam glow-panel rounded-3xl bg-surface p-5 sm:p-7">
              <LessonChart />
            </Tilt>
          </Reveal>
        </Container>
      </section>

      <section className="overflow-x-clip bg-deep py-20 sm:py-24">
        <Container>
          <SectionHeading
            tag="What we teach"
            title={<>Learn with <Accent>mentorship and live trading</Accent></>}
            text="Join live sessions where charts, trade ideas and decisions are explained as the market moves."
          />
          <div className="grid gap-8 lg:grid-cols-[1fr_22rem] lg:gap-10">
            <ul className="grid gap-3">
              {features.map((f, i) => (
                <li key={f.title}>
                  <Reveal delay={i * 0.05} className="panel panel-hover flex h-full items-center gap-5 rounded-xl p-5">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-accent-fill text-on-accent"><f.icon className="size-5" aria-hidden="true" /></span>
                    <div>
                      <h3 className="text-lg font-medium">{f.title}</h3>
                      <p className="text-soft">{f.text}</p>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
            <Reveal className="-mx-5 max-lg:order-first sm:-mx-8 lg:mx-0">
              <HomeVideo />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="glow-side py-20 sm:py-24">
        <Container>
          <SectionHeading tag="Our courses" title={<>Professional <Accent>trading programs</Accent></>} text="Same core skills in every program. Choose the schedule and the level of support you want." />
          <Programs />
        </Container>
      </section>

      <section className="glow-top bg-deep py-20 sm:py-24">
        <Container className="grid items-center gap-8 lg:grid-cols-[1.2fr_1fr] lg:gap-x-20">
          <Reveal className="lg:self-end">
            <Tag>Meet your mentor</Tag>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">Learn from <Accent>{brand.owner}</Accent></h2>
            <p className="mt-6 max-w-[56ch] text-lg leading-relaxed text-soft">
              {brand.owner} is a {brand.title.toLowerCase()} based in Lahore. He built his approach in live market conditions, and he
              teaches the same way: how to plan a trade, control the risk and stay disciplined when it goes against you.
            </p>
            <p className="mt-4 max-w-[56ch] text-lg leading-relaxed text-soft">You get direct access to him for answers and feedback while you learn.</p>
          </Reveal>
          <div className="min-w-0 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <Tilt className="glow-panel relative mx-auto w-full max-w-md rounded-2xl bg-surface p-2">
              <Portrait />
              <div className="absolute inset-x-5 bottom-5 rounded-xl border border-line bg-page/90 px-5 py-3">
                <p className="display font-semibold">{brand.owner}</p>
                <p className="text-soft">{brand.title}</p>
              </div>
            </Tilt>
          </div>
          <Reveal className="flex gap-2 sm:justify-center sm:gap-3 lg:justify-start lg:self-start">
            <Button href={whatsappUrl("Hi, I'd like to book a consultation")} icon="whatsapp" className="flex-1 gap-2 whitespace-nowrap px-3 text-sm sm:flex-none sm:px-6 sm:text-base">Book a consultation</Button>
            <Button href="/about" variant="outline" icon="arrow" className="gap-2 whitespace-nowrap px-3 text-sm sm:px-6 sm:text-base">About us</Button>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container>
          <SectionHeading tag="Why choose us" title={<>The <Accent>Elite advantage</Accent></>} />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {reasons.map((r, i) => (
              <li key={r.title}>
                <Reveal delay={(i % 3) * 0.08} className="panel panel-hover flex h-full gap-5 rounded-xl p-6">
                  <span className="grid size-14 shrink-0 place-items-center rounded-xl border border-line bg-surface-2 text-accent-ink"><r.icon className="size-6" aria-hidden="true" /></span>
                  <div>
                    <h3 className="text-lg font-semibold">{r.title}</h3>
                    <p className="mt-1 leading-relaxed text-soft">{r.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="glow-side overflow-hidden bg-deep py-20 sm:py-24">
        <Container>
          <SectionHeading tag="The difference" title={<>Stop guessing, <Accent>start planning</Accent></>} />
          <div className="grid gap-6 lg:grid-cols-2">
            <PlanCard title="Learning alone" items={without} />
            <PlanCard title={`With ${brand.name}`} items={withUs} good />
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-24">
        <Container><SectionHeading tag="Testimonials" title={<>What our <Accent>students say</Accent></>} /></Container>
        <ReviewMarquee />
      </section>

      <section className="bg-deep py-20 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Tag>FAQ</Tag>
            <h2 className="mt-5 text-3xl font-semibold leading-tight sm:text-5xl">Still have questions? <Accent>We have answers</Accent></h2>
            <Button href="/faq" variant="outline" icon="arrow" className="mt-8">See all questions</Button>
          </Reveal>
          <Accordion
            items={faqs.filter((f) =>
              ["Do I need prior trading experience?", "Can I trade part-time?", "What trading platforms do you support?", "Is there any risk involved?", "Do you guarantee profits?"].includes(f.question),
            )}
          />
        </Container>
      </section>

      <ClosingCta />
    </>
  );
}
