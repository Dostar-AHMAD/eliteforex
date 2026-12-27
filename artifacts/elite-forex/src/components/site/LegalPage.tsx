import type { ReactNode } from "react";
import { Container, Reveal, usePageTitle } from "./ui";

export default function LegalPage({ title, notice, sections }: { title: string; notice?: string; sections: { title: string; body: ReactNode; points?: string[] }[] }) {
  usePageTitle(title);
  return (
    <section className="bg-surface py-16 sm:py-24">
      <Container className="max-w-[860px]">
        <Reveal>
          <h1 className="text-4xl font-bold leading-[1.08] sm:text-6xl">{title}</h1>
          {notice && <p className="mt-10 rounded-xl bg-accent-fill p-6 text-lg leading-relaxed text-ink sm:p-8">{notice}</p>}
          <div className="mt-12 space-y-10">
            {sections.map((s) => (
              <div key={s.title}>
                <h2 className="text-2xl font-bold">{s.title}</h2>
                <p className="mt-3 max-w-[68ch] text-lg leading-relaxed text-soft">{s.body}</p>
                {s.points && (
                  <ul className="mt-3 max-w-[68ch] list-disc space-y-2 pl-6 text-lg leading-relaxed text-soft marker:text-accent-ink">
                    {s.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
