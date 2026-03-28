import { motion } from "framer-motion";
import { Link } from "wouter";
import { brand } from "@/data/content";

export default function Privacy() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-b from-[#050b18] to-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Legal</div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Privacy Policy</h1>

            <div className="space-y-8 text-gray-300 leading-relaxed">
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">Information We Collect</h2>
                <p>We collect information you provide directly to us, such as when you fill out our contact form, enroll in a course, or communicate with us via WhatsApp or email. This includes your name, phone number, email address, and any messages you send.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">How We Use Your Information</h2>
                <p>We use the information we collect to respond to your inquiries, process your enrollment, communicate course updates, and improve our services. We do not sell or share your personal information with third parties for marketing purposes.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">Data Security</h2>
                <p>We take reasonable measures to protect your personal information from unauthorized access, loss, or misuse. However, no internet transmission is 100% secure.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">Contact Information</h2>
                <p>If you have questions about this Privacy Policy, please contact us at {brand.email}.</p>
              </div>
            </div>

            <div className="mt-10">
              <Link href="/" className="text-yellow-400 hover:text-yellow-300 transition-colors">← Back to Home</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
