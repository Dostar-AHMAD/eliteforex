import { brand } from "@/data/content";
import LegalPage from "@/components/site/LegalPage";

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: "By enrolling in any course or using the services of Elite Forex Institution, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.",
  },
  {
    title: "2. Educational Services",
    body: "Elite Forex Institution provides forex trading education only. We do not provide investment advice, financial advice, or fund management services of any kind.",
  },
  {
    title: "3. Course Enrollment",
    body: "Upon enrollment and payment, students gain access to the purchased course materials and sessions for the specified duration. Course access is non-transferable.",
  },
  {
    title: "4. Refund Policy",
    body: "Refunds are available for the Elite One-to-One package under specific conditions as communicated at enrollment. Group session fees are non-refundable once sessions have commenced. Please contact us before enrolling if you have questions about our refund policy.",
  },
  {
    title: "5. Code of Conduct",
    body: "Students are expected to maintain respectful conduct during all sessions. Any abusive, disruptive, or inappropriate behavior may result in immediate removal from the program without refund.",
  },
  {
    title: "6. Intellectual Property",
    body: "All course materials, strategies, and content provided by Elite Forex Institution are proprietary and protected by intellectual property law. Students may not redistribute, reproduce, or sell any course content.",
  },
  {
    title: "7. Contact",
    body: `For any questions regarding these Terms, please contact us at ${brand.email} or via WhatsApp at ${brand.phone}.`,
  },
];

export default function Terms() {
  return <LegalPage title="Terms & conditions" sections={sections} />;
}
