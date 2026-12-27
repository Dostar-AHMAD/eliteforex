import { motion } from "framer-motion";
import { EASE, WhatsAppIcon, whatsappUrl } from "@/components/site/ui";

export default function FloatingButtons() {
  return (
    <motion.a
      href={whatsappUrl("Hi, I'm interested in Elite Forex Institution courses.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-[#128c4a] text-ink shadow-lg shadow-black/40"
    >
      <WhatsAppIcon className="size-7" />
    </motion.a>
  );
}
