import { brand } from "@/data/content";
import LegalPage from "@/components/site/LegalPage";

const sections = [
  {
    title: "1. Acceptance of terms",
    body: `By booking a demo class, enrolling in a course or using the services of ${brand.name}, you agree to these terms. If you do not agree with any part of them, please do not enroll or use our services.`,
  },
  {
    title: "2. Educational services only",
    body: `${brand.name} teaches forex trading. We do not give investment or financial advice, manage funds, or trade on your behalf. Trading involves substantial risk, we do not guarantee profits, and you are responsible for your own trading decisions.`,
  },
  {
    title: "3. Demo class",
    body: "You can attend a demo class before your regular classes start, so you can see how we teach and decide whether the program suits you. Demo classes are arranged through WhatsApp.",
  },
  {
    title: "4. Enrollment and fees",
    body: "Your enrollment is confirmed once your fee is paid. It gives you access to the sessions and materials of your chosen program for its stated duration. Your place is personal and cannot be transferred to someone else.",
  },
  {
    title: "5. Refund policy",
    body: "This policy applies to all of our programs, both group and one-to-one.",
    points: [
      "After your demo class: if you decide not to continue, you can ask for a refund of the fee you have paid. You must ask before your first regular class starts.",
      "During the course: once your regular classes have started, the fee is non-refundable. This includes missed classes and leaving the course early.",
      "After the course: no refund is available once the course has ended.",
      `How to ask: message us on WhatsApp at ${brand.phone} or email ${brand.email} with your name, your program and your proof of payment.`,
    ],
  },
  {
    title: "6. Code of conduct",
    body: "Please treat your mentor and fellow students with respect. Abusive, disruptive or inappropriate behavior may lead to removal from the program without a refund.",
  },
  {
    title: "7. Course materials",
    body: `All course materials, strategies and recordings belong to ${brand.name} and are for your personal learning only. You may not copy, share, publish or sell them.`,
  },
  {
    title: "8. Changes to these terms",
    body: "We may update these terms from time to time. The version on this page when you enroll is the one that applies to your enrollment.",
  },
  {
    title: "9. Contact",
    body: `If you have a question about these terms, ask us before you enroll. Email ${brand.email} or message us on WhatsApp at ${brand.phone}.`,
  },
];

export default function Terms() {
  return <LegalPage title="Terms & conditions" sections={sections} />;
}
