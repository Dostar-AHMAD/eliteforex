import { brand } from "@/data/content";
import LegalPage from "@/components/site/LegalPage";

const sections = [
  {
    title: "Information We Collect",
    body: "We collect information you provide directly to us, such as when you fill out our contact form, enroll in a course, or communicate with us via WhatsApp or email. This includes your name, phone number, email address, and any messages you send.",
  },
  {
    title: "How We Use Your Information",
    body: "We use the information we collect to respond to your inquiries, process your enrollment, communicate course updates, and improve our services. We do not sell or share your personal information with third parties for marketing purposes.",
  },
  {
    title: "Data Security",
    body: "We take reasonable measures to protect your personal information from unauthorized access, loss, or misuse. However, no internet transmission is 100% secure.",
  },
  {
    title: "Contact Information",
    body: `If you have questions about this Privacy Policy, please contact us at ${brand.email}.`,
  },
];

export default function Privacy() {
  return <LegalPage title="Privacy policy" sections={sections} />;
}
