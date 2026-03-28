import { motion } from "framer-motion";
import { Link } from "wouter";
import { brand } from "@/data/content";

export default function Terms() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-b from-[#050b18] to-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Legal</div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Terms & Conditions</h1>

            <div className="space-y-8 text-gray-300 leading-relaxed">
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">1. Acceptance of Terms</h2>
                <p>By enrolling in any course or using the services of Elite Forex Institution, you agree to be bound by these Terms and Conditions. If you do not agree with any part of these terms, please do not use our services.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">2. Educational Services</h2>
                <p>Elite Forex Institution provides forex trading education only. We do not provide investment advice, financial advice, or fund management services of any kind.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">3. Course Enrollment</h2>
                <p>Upon enrollment and payment, students gain access to the purchased course materials and sessions for the specified duration. Course access is non-transferable.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">4. Refund Policy</h2>
                <p>Refunds are available for the Elite One-to-One package under specific conditions as communicated at enrollment. Group session fees are non-refundable once sessions have commenced. Please contact us before enrolling if you have questions about our refund policy.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">5. Code of Conduct</h2>
                <p>Students are expected to maintain respectful conduct during all sessions. Any abusive, disruptive, or inappropriate behavior may result in immediate removal from the program without refund.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">6. Intellectual Property</h2>
                <p>All course materials, strategies, and content provided by Elite Forex Institution are proprietary and protected by intellectual property law. Students may not redistribute, reproduce, or sell any course content.</p>
              </div>
              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">7. Contact</h2>
                <p>For any questions regarding these Terms, please contact us at {brand.email} or via WhatsApp at {brand.phone}.</p>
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
