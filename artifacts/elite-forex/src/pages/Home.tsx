import { motion } from "framer-motion";
import { Link } from "wouter";
import { brand, highlights, services, packages, testimonials, faqs } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

const stagger = {
  show: { transition: { staggerChildren: 0.1 } },
};

export default function Home() {
  return (
    <div className="overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center hero-pattern pt-20">
        {/* Background decorations */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-blue-900/30 rounded-full blur-3xl" />
          {/* Grid pattern */}
          <div className="absolute inset-0 opacity-[0.03]"
            style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={stagger}
              className="text-center lg:text-left"
            >
              <motion.div variants={fadeUp} className="inline-flex items-center gap-2 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-4 py-2 text-yellow-400 text-sm mb-6">
                <span className="w-2 h-2 bg-yellow-400 rounded-full animate-pulse" />
                Pakistan's Premier Forex Education Platform
              </motion.div>

              <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                <span className="text-white">Master the</span>
                <br />
                <span className="gold-text">Forex Markets</span>
                <br />
                <span className="text-white">with Precision</span>
              </motion.h1>

              <motion.p variants={fadeUp} className="text-gray-300 text-lg leading-relaxed mb-8 max-w-lg mx-auto lg:mx-0">
                Join Pakistan's most trusted forex mentorship under <strong className="text-yellow-400">{brand.owner}</strong>, 
                a certified Trading Mentor & Market Analyst with 2+ years of hands-on experience.
              </motion.p>

              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center lg:justify-start mb-8">
                <Link href="/courses"
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-8 py-3 rounded-full transition-all glow-btn">
                  View Courses
                </Link>
                <a href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20join%20Elite%20Forex%20Institution`}
                  target="_blank" rel="noopener noreferrer"
                  className="border border-yellow-500/50 hover:border-yellow-400 text-yellow-400 hover:text-yellow-300 px-8 py-3 rounded-full font-semibold transition-all hover:bg-yellow-500/10">
                  Contact on WhatsApp
                </a>
              </motion.div>

              {/* Trust Badges */}
              <motion.div variants={fadeUp} className="flex flex-wrap gap-4 justify-center lg:justify-start text-sm text-gray-400">
                <span className="flex items-center gap-1">✅ Real Account Trading</span>
                <span className="flex items-center gap-1">✅ Money Back Guarantee</span>
                <span className="flex items-center gap-1">✅ 1-on-1 Mentorship</span>
              </motion.div>
            </motion.div>

            {/* Right — Profile Image */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative flex justify-center lg:justify-end"
            >
              <div className="relative">
                {/* Glow ring */}
                <div className="absolute inset-0 bg-gradient-to-r from-yellow-500/20 to-yellow-600/10 rounded-full blur-2xl scale-110" />
                <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
                  <div className="w-full h-full rounded-full border-2 border-yellow-500/40 overflow-hidden shadow-2xl shadow-yellow-500/10">
                    <img
                      src="/profile.png"
                      alt="Muhammad Asad - Trading Mentor"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  {/* Badge */}
                  <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 bg-[#080d1a] border border-yellow-500/40 rounded-full px-6 py-2 text-center whitespace-nowrap shadow-xl">
                    <div className="text-yellow-400 font-bold text-sm">{brand.owner}</div>
                    <div className="text-gray-400 text-xs">{brand.title}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs animate-bounce">
          <span>Scroll Down</span>
          <div className="w-5 h-8 border border-gray-600 rounded-full flex items-start justify-center pt-1">
            <div className="w-1 h-2 bg-yellow-500 rounded-full" />
          </div>
        </div>
      </section>

      {/* Stats / Highlights */}
      <section className="py-16 bg-[#060b17] border-y border-yellow-500/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid grid-cols-2 md:grid-cols-4 gap-6"
          >
            {highlights.map((h) => (
              <motion.div key={h.label} variants={fadeUp} className="text-center">
                <div className="text-4xl font-bold gold-text mb-1">{h.number}</div>
                <div className="text-gray-400 text-sm">{h.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Why Choose Us</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                The <span className="gold-text">Elite Advantage</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                We combine real market experience, proven strategies, and personalized mentorship 
                to give every student the best chance at trading success.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: "📈", title: "Live Market Trading", desc: "Watch real trades executed on live accounts — learn from authentic market experience, not theory alone." },
                { icon: "🎓", title: "Structured Curriculum", desc: "From basics to advanced Smart Money Concepts — a step-by-step learning path designed for results." },
                { icon: "🤝", title: "Personal Mentorship", desc: "Direct access to your mentor. Get answers, feedback, and guidance throughout your learning journey." },
                { icon: "⏰", title: "Flexible Schedules", desc: "Morning, afternoon, and evening sessions available so trading education fits your life, not the other way." },
                { icon: "🛡️", title: "Money Back Guarantee", desc: "We stand behind our programs with a money-back guarantee — your satisfaction and success matter to us." },
                { icon: "🌟", title: "2+ Years Experience", desc: "Learn from a mentor who has been in the markets, tested strategies, and built proven trading systems." },
              ].map((item) => (
                <motion.div key={item.title} variants={fadeUp} className="card-glow bg-[#0a1020] rounded-2xl p-6">
                  <div className="text-3xl mb-4">{item.icon}</div>
                  <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">What We Teach</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Our <span className="gold-text">Services</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Comprehensive forex education covering every dimension of professional trading.
              </p>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-10">
              {services.slice(0, 8).map((s) => (
                <motion.div key={s.title} variants={fadeUp}
                  className="card-glow bg-[#0a1020] rounded-xl p-5 flex items-start gap-3">
                  <span className="text-2xl">{s.icon}</span>
                  <div>
                    <div className="text-white font-medium text-sm mb-1">{s.title}</div>
                    <div className="text-gray-500 text-xs leading-relaxed">{s.description}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="text-center">
              <Link href="/services"
                className="inline-block border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-8 py-3 rounded-full font-semibold transition-all">
                View All Services →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Courses Preview */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Choose Your Path</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Our <span className="gold-text">Packages</span>
              </h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Pick the program that fits your goals. Every package includes live market analysis and ongoing support.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {packages.map((pkg) => (
                <motion.div key={pkg.name} variants={fadeUp}
                  className={`rounded-2xl p-6 flex flex-col relative ${pkg.featured ? 'pricing-featured' : 'card-glow bg-[#0a1020]'}`}>
                  {pkg.featured && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black text-xs font-bold px-4 py-1 rounded-full">
                      ⭐ MOST POPULAR
                    </div>
                  )}
                  <div className="mb-4">
                    <h3 className={`text-lg font-bold mb-2 ${pkg.featured ? 'gold-text' : 'text-white'}`}>{pkg.name}</h3>
                    {pkg.salePrice ? (
                      <div>
                        <span className="text-gray-500 line-through text-sm">PKR {pkg.originalPrice}</span>
                        <div className="text-3xl font-bold text-yellow-400">PKR {pkg.salePrice}</div>
                      </div>
                    ) : (
                      <div className="text-2xl font-bold text-yellow-400">Contact for Price</div>
                    )}
                    <div className="text-gray-400 text-xs mt-1">Duration: {pkg.duration} • {pkg.timingType} Timing</div>
                  </div>
                  <ul className="space-y-2 mb-6 flex-1">
                    {pkg.features.slice(0, 5).map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-300">
                        <span className="text-yellow-500">✓</span> {f}
                      </li>
                    ))}
                    {pkg.features.length > 5 && (
                      <li className="text-yellow-500/70 text-xs">+{pkg.features.length - 5} more features</li>
                    )}
                  </ul>
                  <a href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%27m%20interested%20in%20the%20${encodeURIComponent(pkg.name)}`}
                    target="_blank" rel="noopener noreferrer"
                    className={`text-center py-3 rounded-full font-semibold transition-all text-sm ${
                      pkg.featured
                        ? 'bg-yellow-500 hover:bg-yellow-400 text-black glow-btn'
                        : 'border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10'
                    }`}>
                    {pkg.cta}
                  </a>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="text-center">
              <Link href="/courses"
                className="inline-block border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-8 py-3 rounded-full font-semibold transition-all">
                View Full Details →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="py-20 bg-[#060b17]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Student Success</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                What Our <span className="gold-text">Students Say</span>
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
              {testimonials.slice(0, 3).map((t) => (
                <motion.div key={t.name} variants={fadeUp} className="testimonial-card rounded-2xl p-6">
                  <div className="flex mb-3">{Array(t.rating).fill("⭐").join("")}</div>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-yellow-500/20 border border-yellow-500/30 flex items-center justify-center text-yellow-400 font-bold text-sm">
                      {t.avatar}
                    </div>
                    <div>
                      <div className="text-white font-medium text-sm">{t.name}</div>
                      <div className="text-gray-500 text-xs">{t.location} • {t.course}</div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp} className="text-center">
              <Link href="/testimonials"
                className="inline-block border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-8 py-3 rounded-full font-semibold transition-all">
                Read All Reviews →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* FAQ Preview */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            variants={stagger}
          >
            <motion.div variants={fadeUp} className="text-center mb-14">
              <div className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Got Questions?</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Frequently <span className="gold-text">Asked Questions</span>
              </h2>
            </motion.div>

            <div className="space-y-4 mb-10">
              {faqs.slice(0, 5).map((faq) => (
                <motion.details key={faq.question} variants={fadeUp}
                  className="group card-glow bg-[#0a1020] rounded-xl overflow-hidden">
                  <summary className="cursor-pointer flex items-center justify-between p-5 text-white font-medium hover:text-yellow-400 transition-colors list-none">
                    {faq.question}
                    <span className="text-yellow-500 group-open:rotate-180 transition-transform text-lg ml-4">▼</span>
                  </summary>
                  <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-yellow-500/10 pt-4">
                    {faq.answer}
                  </div>
                </motion.details>
              ))}
            </div>

            <motion.div variants={fadeUp} className="text-center">
              <Link href="/faq"
                className="inline-block border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-8 py-3 rounded-full font-semibold transition-all">
                View All FAQs →
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 bg-gradient-to-r from-[#0a1020] via-[#0d1a3a] to-[#0a1020] border-y border-yellow-500/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.div variants={fadeUp}>
              <div className="text-5xl mb-6">🚀</div>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
                Ready to Start Your <span className="gold-text">Trading Journey?</span>
              </h2>
              <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                Join hundreds of students who have transformed their financial future with Elite Forex Institution. 
                Limited spots available — enroll today!
              </p>
              <div className="flex flex-wrap gap-4 justify-center">
                <a href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20enroll%20in%20Elite%20Forex%20Institution`}
                  target="_blank" rel="noopener noreferrer"
                  className="bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-4 rounded-full transition-all glow-btn text-lg">
                  Join Now — WhatsApp
                </a>
                <Link href="/contact"
                  className="border border-yellow-500/50 text-yellow-400 hover:bg-yellow-500/10 px-10 py-4 rounded-full font-semibold transition-all text-lg">
                  Contact Us
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
