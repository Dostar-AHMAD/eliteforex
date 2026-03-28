import { motion } from "framer-motion";
import { Link } from "wouter";
import { services, brand } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { show: { transition: { staggerChildren: 0.08 } } };

export default function Services() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-[#050b18] to-[#080d1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center">
            <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">What We Offer</motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Our <span className="gold-text">Services</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              A comprehensive suite of forex education and mentorship services designed to take you 
              from beginner to professional trader.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
          >
            {services.map((s, i) => (
              <motion.div
                key={s.title}
                variants={fadeUp}
                custom={i}
                className="card-glow bg-[#0a1020] rounded-2xl p-6 flex flex-col items-start"
              >
                <div className="text-4xl mb-4">{s.icon}</div>
                <h3 className="text-white font-semibold text-lg mb-3">{s.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed flex-1">{s.description}</p>
                <div className="mt-4 w-8 h-0.5 bg-gradient-to-r from-yellow-500 to-yellow-600/30 rounded-full" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Who is this for */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Is This For You?</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Who Should <span className="gold-text">Join Us?</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "🎓", title: "Absolute Beginners", desc: "No prior knowledge needed. We start from zero and build your foundation strong." },
                { icon: "📈", title: "Intermediate Traders", desc: "Already trading but not profitable? Our strategies and psychology sessions will transform your approach." },
                { icon: "💼", title: "Working Professionals", desc: "Flexible session timings allow you to learn trading without disrupting your work schedule." },
                { icon: "🎯", title: "Prop Firm Aspirants", desc: "Looking to pass funded account challenges? Our curriculum is specifically designed to help." },
                { icon: "💰", title: "Investors", desc: "Want to manage your own capital? Learn how to trade safely with proper risk management." },
                { icon: "👨‍👩‍👧", title: "Stay-at-home Parents", desc: "Trade part-time from home and build an additional income stream on your own schedule." },
              ].map((item) => (
                <motion.div key={item.title} variants={fadeUp}
                  className="flex items-start gap-4 p-6 bg-[#0a1020] rounded-xl border border-yellow-500/15 hover:border-yellow-500/30 transition-all">
                  <span className="text-3xl">{item.icon}</span>
                  <div>
                    <div className="text-white font-semibold mb-2">{item.title}</div>
                    <div className="text-gray-400 text-sm leading-relaxed">{item.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Ready to <span className="gold-text">Get Started?</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg mb-8">
              Pick a course package that suits you and begin your trading education today.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Link href="/courses"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-4 rounded-full transition-all glow-btn">
                View Packages
              </Link>
              <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-10 py-4 rounded-full font-semibold transition-all">
                WhatsApp Us
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
