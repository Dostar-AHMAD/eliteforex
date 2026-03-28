import { motion } from "framer-motion";
import { Link } from "wouter";
import { brand } from "@/data/content";

export default function Disclaimer() {
  return (
    <div className="pt-20">
      <section className="py-16 bg-gradient-to-b from-[#050b18] to-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Legal</div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-8">Risk Disclaimer</h1>

            <div className="space-y-8 text-gray-300 leading-relaxed">
              <div className="p-6 bg-red-500/5 border border-red-500/20 rounded-xl">
                <h2 className="text-red-400 font-bold text-lg mb-3">⚠️ Important Risk Warning</h2>
                <p>{brand.disclaimer}</p>
              </div>

              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">Educational Purpose Only</h2>
                <p>All content, courses, strategies, and information provided by Elite Forex Institution are strictly for educational and informational purposes only. We are not a licensed financial advisor, broker, or investment firm.</p>
              </div>

              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">Trading Risk</h2>
                <p>Forex and financial market trading involves substantial risk of loss and is not suitable for all investors. The high degree of leverage available in forex trading can work against you as well as for you. Before deciding to trade forex, you should carefully consider your investment objectives, level of experience, and risk appetite.</p>
              </div>

              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">No Profit Guarantee</h2>
                <p>Elite Forex Institution does not guarantee any specific returns, profits, or trading results. Past performance is not indicative of future results. Individual trading results will vary.</p>
              </div>

              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">No Fund Management</h2>
                <p>Elite Forex Institution does not manage, handle, or accept client funds for trading purposes. We are a purely educational institution.</p>
              </div>

              <div>
                <h2 className="text-yellow-400 font-semibold text-xl mb-3">Your Responsibility</h2>
                <p>All trading decisions are made solely by you. You bear full responsibility for any trading activity you undertake. Elite Forex Institution shall not be held liable for any trading losses you incur.</p>
              </div>
            </div>

            <div className="mt-10 flex gap-4">
              <Link href="/" className="text-yellow-400 hover:text-yellow-300 transition-colors">← Back to Home</Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
