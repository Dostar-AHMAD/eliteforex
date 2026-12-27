import { BadgeCheck } from "lucide-react";
import { Link } from "wouter";
import Programs from "@/components/site/Programs";
import { Accordion, ClosingCta, Container, PageHero, Reveal } from "@/components/site/ui";

const questions = [
  { question: "How do I enroll?", answer: "Message us on WhatsApp or fill out our contact form. We'll guide you through enrollment and help you pick the right package." },
  { question: "Is there a trial class?", answer: "Yes. Press “Book a demo class” and send us your name, contact number and city. If you decide not to continue after the demo, you can ask for a refund before your regular classes start." },
  { question: "Are the classes online or in-person?", answer: "We offer both in-person sessions at our Lahore campus and online sessions via video call for students outside Lahore." },
  { question: "What happens after I enroll?", answer: "You'll be added to our student group, given access to study materials, and assigned to your session schedule within 24 hours." },
];

export default function Courses() {
  return (
    <>
      <PageHero
        pageTitle="Courses"
        lines={["Three programs,", "one curriculum"]}
        intro="Every program teaches the same core skills and includes real account trading. What changes is the schedule and how much time you get with your mentor."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <Programs />
          <Reveal className="mt-14 flex flex-col gap-5 border-y border-line py-8 sm:flex-row sm:gap-7">
            <BadgeCheck className="size-10 shrink-0 text-accent-ink" aria-hidden="true" />
            <div>
              <h2 className="text-2xl font-bold">Try a demo class first</h2>
              <p className="mt-2 max-w-[70ch] text-lg leading-relaxed text-soft">
                If you decide not to continue after your demo class, you can ask for a refund before your regular classes start.
                Once they have started, fees are non-refundable.{" "}
                <Link href="/terms" className="text-ink underline decoration-edge underline-offset-4 hover:text-accent-ink">Read the refund policy</Link>
              </p>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="bg-surface py-20 sm:py-28">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <Reveal><h2 className="max-w-[12ch] text-4xl font-bold leading-[1.08] sm:text-5xl">Enrolling</h2></Reveal>
          <Accordion items={questions} />
        </Container>
      </section>

      <ClosingCta
        title="Not sure which one to pick?"
        text="Tell us your experience and your schedule, and we will suggest a program. We reply within 24 hours."
        message="Hi, I have questions about the courses at Elite Forex Institution"
        secondary={{ label: "Contact form", href: "/contact" }}
      />
    </>
  );
}
