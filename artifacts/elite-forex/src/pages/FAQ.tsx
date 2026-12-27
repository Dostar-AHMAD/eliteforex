import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { brand, faqs } from "@/data/content";
import { Accordion, ClosingCta, Container, PageHero } from "@/components/site/ui";

export default function FAQ() {
  const [query, setQuery] = useState("");
  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? faqs.filter((f) => `${f.question} ${f.answer}`.toLowerCase().includes(q)) : faqs;
  }, [query]);

  return (
    <>
      <PageHero
        pageTitle="FAQ"
        lines={["Questions,", "answered plainly"]}
        intro="How the courses work, what you need to begin, and the risks you should understand first."
      />
      <section className="bg-surface py-16 sm:py-24">
        <Container className="max-w-[900px]">
          <label htmlFor="faq-search" className="font-semibold">Search questions</label>
          <div className="relative mb-10 mt-2">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-soft" aria-hidden="true" />
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="h-14 w-full rounded-lg border border-edge bg-surface pl-12 pr-4 text-lg"
            />
          </div>
          <p className="sr-only" role="status">{results.length} questions shown</p>
          {results.length > 0 ? (
            <Accordion key={query} items={results} />
          ) : (
            <p className="text-lg text-soft">
              Nothing matches “{query}”. Try another word, or email us at{" "}
              <a href={`mailto:${brand.email}`} className="break-words font-semibold text-accent-ink underline underline-offset-4">{brand.email}</a>.
            </p>
          )}
        </Container>
      </section>
      <ClosingCta
        title="Still have a question?"
        text="Ask us directly. We reply within 24 hours."
        message="Hi, I have a question about Elite Forex Institution"
        secondary={{ label: "Contact form", href: "/contact" }}
      />
    </>
  );
}
