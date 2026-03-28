import { motion } from "framer-motion";
import { packages, brand } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { show: { transition: { staggerChildren: 0.12 } } };

export default function Courses() {
  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-[#050b18] to-[#080d1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center">
            <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Invest in Your Future</motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Course <span className="gold-text">Packages</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg max-w-2xl mx-auto">
              Choose the program that aligns with your goals. Every package includes live trading, 
              group support, and access to our proven curriculum.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Pricing Cards */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.1 }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {packages.map((pkg) => (
              <motion.div
                key={pkg.name}
                variants={fadeUp}
                className={`relative rounded-2xl p-8 flex flex-col ${
                  pkg.featured ? 'pricing-featured scale-[1.02]' : 'card-glow bg-[#0a1020]'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-yellow-500 to-yellow-400 text-black text-xs font-bold px-6 py-1.5 rounded-full shadow-lg">
                    ⭐ MOST POPULAR — PREMIUM
                  </div>
                )}

                {/* Package Header */}
                <div className="mb-6 pb-6 border-b border-yellow-500/15">
                  <h3 className={`text-xl font-bold mb-4 ${pkg.featured ? 'gold-text text-2xl' : 'text-white'}`}>
                    {pkg.name}
                  </h3>
                  {pkg.salePrice ? (
                    <div>
                      <div className="text-gray-500 line-through text-base mb-1">
                        PKR {pkg.originalPrice}
                      </div>
                      <div className="flex items-end gap-2">
                        <span className="text-4xl font-bold text-yellow-400">
                          {pkg.salePrice}
                        </span>
                        <span className="text-yellow-400/70 mb-1">PKR</span>
                      </div>
                      <div className="mt-2 inline-block bg-green-500/20 text-green-400 text-xs px-3 py-1 rounded-full border border-green-500/30">
                        SAVE PKR {(parseInt(pkg.originalPrice!.replace(',','')) - parseInt(pkg.salePrice.replace(',',''))).toLocaleString()}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <div className="text-2xl font-bold text-yellow-400 mb-1">Contact for Price</div>
                      <div className="text-gray-500 text-sm">Personalized package pricing</div>
                    </div>
                  )}
                </div>

                {/* Meta */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <div className="bg-yellow-500/5 border border-yellow-500/15 rounded-lg p-3 text-center">
                    <div className="text-yellow-400 font-semibold text-sm">{pkg.duration}</div>
                    <div className="text-gray-500 text-xs">Duration</div>
                  </div>
                  <div className="bg-yellow-500/5 border border-yellow-500/15 rounded-lg p-3 text-center">
                    <div className="text-yellow-400 font-semibold text-sm">{pkg.timingType}</div>
                    <div className="text-gray-500 text-xs">Timing</div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-sm text-gray-400 mb-6 p-3 bg-[#080d1a] rounded-lg">
                  <span>🕐</span>
                  <span>{pkg.timing}</span>
                </div>

                {/* Features */}
                <div className="mb-6 flex-1">
                  <div className="text-gray-400 text-xs uppercase tracking-wider mb-3">What's Included:</div>
                  <ul className="space-y-3">
                    {pkg.features.map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm">
                        <span className={`mt-0.5 ${pkg.featured ? 'text-yellow-400' : 'text-green-400'} flex-shrink-0`}>✓</span>
                        <span className="text-gray-300">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <a
                  href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%27m%20interested%20in%20the%20${encodeURIComponent(pkg.name)}%20at%20Elite%20Forex%20Institution`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-4 rounded-full font-bold text-base transition-all ${
                    pkg.featured
                      ? 'bg-yellow-500 hover:bg-yellow-400 text-black glow-btn'
                      : 'border-2 border-yellow-500/50 hover:border-yellow-400 text-yellow-400 hover:bg-yellow-500/10'
                  }`}
                >
                  {pkg.cta} →
                </a>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Guarantee Section */}
      <section className="py-16 bg-[#060b17]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center p-10 rounded-2xl gradient-border bg-[#080d1a]"
          >
            <div className="text-5xl mb-4">🛡️</div>
            <h2 className="text-2xl font-bold text-white mb-3">Money Back Guarantee</h2>
            <p className="text-gray-400 leading-relaxed max-w-2xl mx-auto">
              We are fully confident in the quality of our education. Our Elite One-to-One package 
              comes with a money-back guarantee — if you complete the program and are not satisfied, 
              we will make it right. Your success is our priority.
            </p>
          </motion.div>
        </div>
      </section>

      {/* FAQ about courses */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={stagger}>
            <motion.h2 variants={fadeUp} className="text-2xl font-bold text-white text-center mb-8">
              Enrollment <span className="gold-text">Questions</span>
            </motion.h2>
            <div className="space-y-4">
              {[
                { q: "How do I enroll?", a: "Simply WhatsApp us or fill out our contact form. We'll guide you through the enrollment process and help you pick the right package." },
                { q: "Is there a trial class?", a: "Contact us to discuss a demo session. We want you to be fully confident before committing to any package." },
                { q: "Are the classes online or in-person?", a: "We offer both in-person sessions at our Lahore campus and online sessions via video call for students outside Lahore." },
                { q: "What happens after I enroll?", a: "You'll be added to our student group, given access to study materials, and assigned to your session schedule within 24 hours." },
              ].map((item) => (
                <motion.details key={item.q} variants={fadeUp}
                  className="group card-glow bg-[#0a1020] rounded-xl overflow-hidden">
                  <summary className="cursor-pointer flex items-center justify-between p-5 text-white font-medium hover:text-yellow-400 transition-colors list-none">
                    {item.q}
                    <span className="text-yellow-500 group-open:rotate-180 transition-transform text-lg ml-4">▼</span>
                  </summary>
                  <div className="px-5 pb-5 text-gray-400 text-sm leading-relaxed border-t border-yellow-500/10 pt-4">
                    {item.a}
                  </div>
                </motion.details>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[#0a1020] via-[#0d1a3a] to-[#0a1020] border-y border-yellow-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
            Questions? <span className="gold-text">We're Here to Help</span>
          </h2>
          <p className="text-gray-300 mb-6">Our team responds to all inquiries within 24 hours.</p>
          <a href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%20have%20questions%20about%20the%20courses%20at%20Elite%20Forex%20Institution`}
            target="_blank" rel="noopener noreferrer"
            className="inline-block bg-yellow-500 hover:bg-yellow-400 text-black font-bold px-10 py-4 rounded-full transition-all glow-btn">
            Chat on WhatsApp Now
          </a>
        </div>
      </section>
    </div>
  );
}
