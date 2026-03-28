import { motion } from "framer-motion";
import { Link } from "wouter";
import { brand, values, highlights } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

export default function About() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-[#050b18] to-[#080d1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center">
            <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">About Us</motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About <span className="gold-text">Elite Forex Institution</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg max-w-3xl mx-auto leading-relaxed">
              Built on the pillars of integrity, transparency, and excellence — we are redefining 
              forex education in Pakistan.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Story & Profile */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative max-w-sm mx-auto">
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-transparent rounded-2xl blur-xl" />
                <div className="relative rounded-2xl overflow-hidden border border-yellow-500/30 shadow-2xl shadow-yellow-500/10">
                  <img
                    src="/profile.png"
                    alt="Muhammad Asad"
                    className="w-full h-auto object-cover"
                  />
                </div>
                {/* Info card */}
                <div className="absolute -bottom-6 -right-6 bg-[#080d1a] border border-yellow-500/30 rounded-xl p-4 shadow-xl">
                  <div className="text-yellow-400 font-bold">{brand.owner}</div>
                  <div className="text-gray-400 text-sm">{brand.title}</div>
                  <div className="text-yellow-500/60 text-xs mt-1">2+ Years Experience</div>
                </div>
              </div>
            </motion.div>

            {/* Content */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Our Story</motion.div>
              <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-6">
                Built by a Trader, <span className="gold-text">for Traders</span>
              </motion.h2>
              <motion.div variants={fadeUp} className="space-y-4 text-gray-300 leading-relaxed">
                <p>
                  Elite Forex Institution was founded with a singular mission: to make world-class forex 
                  education accessible to aspiring traders across Pakistan. Founded by <strong className="text-yellow-400">{brand.owner}</strong>, 
                  a passionate and experienced Trading Mentor & Market Analyst, the institution brings 
                  over two years of hands-on forex market experience to every classroom.
                </p>
                <p>
                  Having navigated real market conditions, developed strategies from the ground up, and 
                  built consistent profitability through discipline and smart money principles, Muhammad Asad 
                  created this platform to share what truly works — not theoretical concepts, but real, 
                  applicable trading knowledge.
                </p>
                <p>
                  Today, Elite Forex Institution has trained hundreds of students, helping them develop 
                  the skills, mindset, and strategies needed to navigate global financial markets with confidence.
                </p>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-8 p-5 bg-yellow-500/5 border border-yellow-500/20 rounded-xl">
                <div className="flex items-start gap-3">
                  <span className="text-2xl">📍</span>
                  <div>
                    <div className="text-yellow-400 font-medium mb-1">Visit Us</div>
                    <div className="text-gray-400 text-sm">{brand.location}</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={stagger}>
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Our Foundation</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white">
                Mission, Vision & <span className="gold-text">Values</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-16">
              {[
                {
                  icon: "🎯",
                  title: "Our Mission",
                  text: "To provide the highest quality forex education that empowers every student to trade with skill, discipline, and confidence — transforming financial futures across Pakistan.",
                },
                {
                  icon: "🔭",
                  title: "Our Vision",
                  text: "To be Pakistan's most trusted and results-driven forex education institution, known for producing consistently profitable and ethically grounded traders.",
                },
                {
                  icon: "💎",
                  title: "Our Promise",
                  text: "Every student who joins Elite Forex Institution receives genuine mentorship, real market insights, and the tools they need to succeed — backed by our money-back guarantee.",
                },
              ].map((item) => (
                <motion.div key={item.title} variants={fadeUp}
                  className="card-glow bg-[#0a1020] rounded-2xl p-8 text-center">
                  <div className="text-4xl mb-4">{item.icon}</div>
                  <h3 className="text-xl font-bold text-yellow-400 mb-3">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.text}</p>
                </motion.div>
              ))}
            </div>

            {/* Values */}
            <motion.div variants={fadeUp} className="text-center mb-8">
              <h3 className="text-2xl font-bold text-white">Our Core <span className="gold-text">Values</span></h3>
            </motion.div>
            <div className="grid md:grid-cols-3 gap-6">
              {values.map((v) => (
                <motion.div key={v.title} variants={fadeUp}
                  className="flex items-start gap-4 p-6 bg-[#0a1020] rounded-xl border border-yellow-500/20">
                  <span className="text-3xl">{v.icon}</span>
                  <div>
                    <div className="text-yellow-400 font-semibold text-lg mb-2">{v.title}</div>
                    <div className="text-gray-400 text-sm leading-relaxed">{v.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-[#080d1a] border-y border-yellow-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {highlights.map((h) => (
              <motion.div key={h.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center">
                <div className="text-4xl font-bold gold-text mb-1">{h.number}</div>
                <div className="text-gray-400 text-sm">{h.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Begin Your <span className="gold-text">Journey Today</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg mb-8">
              Join our growing community of traders and learn from the best.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Link href="/courses"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-4 rounded-full transition-all glow-btn">
                View Courses
              </Link>
              <Link href="/contact"
                className="border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-10 py-4 rounded-full font-semibold transition-all">
                Contact Us
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
