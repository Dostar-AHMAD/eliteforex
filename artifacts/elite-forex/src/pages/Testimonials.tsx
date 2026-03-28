import { motion } from "framer-motion";
import { Link } from "wouter";
import { testimonials, brand } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function Testimonials() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-[#050b18] to-[#080d1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center">
            <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Student Reviews</motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Real Results, <span className="gold-text">Real Stories</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg max-w-2xl mx-auto">
              Don't just take our word for it — hear from our students who have transformed 
              their trading careers with Elite Forex Institution.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Trust Stats */}
      <section className="py-12 bg-[#060b17] border-b border-yellow-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { num: "500+", label: "Students Trained" },
              { num: "4.9/5", label: "Average Rating" },
              { num: "95%", label: "Satisfaction Rate" },
              { num: "2+", label: "Years of Excellence" },
            ].map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold gold-text mb-1">{s.num}</div>
                <div className="text-gray-400 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* All Testimonials */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                variants={fadeUp}
                className="testimonial-card rounded-2xl p-7 flex flex-col"
              >
                {/* Stars */}
                <div className="flex gap-1 mb-4">
                  {Array(t.rating).fill(null).map((_, idx) => (
                    <span key={idx} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>

                {/* Quote */}
                <div className="text-yellow-500/40 text-4xl leading-none mb-2">"</div>
                <p className="text-gray-300 text-sm leading-relaxed mb-6 flex-1 italic">
                  {t.text}
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-yellow-500/10">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-yellow-500/30 to-yellow-700/20 border border-yellow-500/30 flex items-center justify-center text-yellow-400 font-bold">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="text-white font-semibold">{t.name}</div>
                    <div className="text-gray-500 text-xs">{t.location}</div>
                    <div className="text-yellow-500/70 text-xs mt-0.5">📚 {t.course}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Success Statement */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center p-12 rounded-2xl bg-gradient-to-br from-[#0d1a3a]/80 to-[#080d1a] border border-yellow-500/20"
          >
            <div className="flex justify-center mb-6">
              <img src="/profile.png" alt="Muhammad Asad" className="w-20 h-20 rounded-full border-2 border-yellow-500/40 object-cover object-top" />
            </div>
            <blockquote className="text-xl text-gray-200 italic leading-relaxed max-w-3xl mx-auto mb-6">
              "Every student who walks through our doors is a future success story waiting to happen. 
              My mission is not just to teach forex — it's to build confident, disciplined, and 
              financially independent traders who make their families proud."
            </blockquote>
            <div className="text-yellow-400 font-semibold">— Muhammad Asad</div>
            <div className="text-gray-500 text-sm">Founder & Head Mentor, Elite Forex Institution</div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-3xl font-bold text-white mb-4">
              Be Our Next <span className="gold-text">Success Story</span>
            </motion.h2>
            <motion.p variants={fadeUp} className="text-gray-300 mb-8">
              Join hundreds of satisfied students and start your trading transformation today.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center">
              <Link href="/courses"
                className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-4 rounded-full glow-btn transition-all">
                Enroll Now
              </Link>
              <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-10 py-4 rounded-full font-semibold transition-all">
                Chat on WhatsApp
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
