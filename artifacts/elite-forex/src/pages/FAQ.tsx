import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "wouter";
import { faqs, brand } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div
      variants={fadeUp}
      className={`rounded-xl overflow-hidden border transition-all duration-300 ${
        open ? 'border-yellow-500/40 bg-yellow-500/5' : 'border-yellow-500/15 bg-[#0a1020]'
      }`}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left flex items-center justify-between p-5 gap-4"
      >
        <span className={`font-medium transition-colors ${open ? 'text-yellow-400' : 'text-white hover:text-yellow-400'}`}>
          {question}
        </span>
        <span className={`text-yellow-500 transition-transform duration-300 flex-shrink-0 ${open ? 'rotate-180' : ''}`}>
          ▼
        </span>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-yellow-500/10 pt-4">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-[#050b18] to-[#080d1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center">
            <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Got Questions?</motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Frequently Asked <span className="gold-text">Questions</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg max-w-2xl mx-auto">
              Everything you need to know about Elite Forex Institution, our courses, and how we operate.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="space-y-4"
          >
            {faqs.map((faq) => (
              <FAQItem key={faq.question} question={faq.question} answer={faq.answer} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* Still have questions */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-10 rounded-2xl bg-gradient-to-br from-[#0d1a3a]/80 to-[#080d1a] border border-yellow-500/20"
          >
            <div className="text-4xl mb-4">💬</div>
            <h2 className="text-2xl font-bold text-white mb-3">
              Still Have Questions?
            </h2>
            <p className="text-gray-400 mb-6">
              Our team is here to help! We respond to all inquiries within 24 hours.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="bg-green-600 hover:bg-green-500 text-white font-semibold px-8 py-3 rounded-full transition-all">
                WhatsApp Us
              </a>
              <a href={`mailto:${brand.email}`}
                className="border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-8 py-3 rounded-full font-semibold transition-all">
                Send Email
              </a>
              <Link href="/contact"
                className="border border-white/20 text-gray-300 hover:border-white/40 px-8 py-3 rounded-full font-semibold transition-all">
                Contact Form
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
