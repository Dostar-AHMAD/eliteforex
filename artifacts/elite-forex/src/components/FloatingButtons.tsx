import { motion } from "framer-motion";
import { Navigation } from "lucide-react";
import { EASE, WhatsAppIcon, whatsappUrl } from "@/components/site/ui";
import { brand } from "@/data/content";

const links = [
  {
    label: "Get directions to our office",
    href: brand.directionsUrl,
    icon: <Navigation className="size-6" aria-hidden="true" />,
    color: "border border-edge bg-surface text-accent-ink",
  },
  {
    label: "Chat on WhatsApp",
    href: whatsappUrl("Hi, I'm interested in Elite Forex Institution courses."),
    icon: <WhatsAppIcon className="size-7" />,
    color: "bg-[#128c4a] text-ink",
  },
];

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-5 right-5 z-40 grid gap-3">
      {links.map((link, i) => (
        <motion.a
          key={link.label}
          href={link.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={link.label}
          title={link.label}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
          className={`grid size-14 place-items-center rounded-full shadow-lg shadow-black/40 ${link.color}`}
        >
          {link.icon}
        </motion.a>
      ))}
    </div>
  );
}
