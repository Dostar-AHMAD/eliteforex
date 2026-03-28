import { useState } from "react";
import { motion } from "framer-motion";
import { brand } from "@/data/content";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};
const stagger = { show: { transition: { staggerChildren: 0.1 } } };

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", phone: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const text = `Hello Elite Forex Institution! 👋

*Name:* ${formData.name}
*Phone:* ${formData.phone}
*Email:* ${formData.email || "Not provided"}

*Message:*
${formData.message}`;

    const waUrl = `https://wa.me/${brand.whatsapp}?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      window.open(waUrl, "_blank");
    }, 800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="pt-20">
      {/* Hero */}
      <section className="py-24 bg-gradient-to-b from-[#050b18] to-[#080d1a] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]"
          style={{backgroundImage: 'linear-gradient(rgba(212,175,55,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.5) 1px, transparent 1px)', backgroundSize: '60px 60px'}} />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="show" variants={stagger} className="text-center">
            <motion.div variants={fadeUp} className="text-yellow-500 text-sm uppercase tracking-widest mb-3">Get in Touch</motion.div>
            <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Contact <span className="gold-text">Us</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-gray-300 text-lg max-w-2xl mx-auto">
              We'd love to hear from you. Reach out via WhatsApp, email, or fill out our contact form 
              and we'll respond within 24 hours.
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="py-20 bg-[#080d1a]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-white mb-8">
                Reach <span className="gold-text">Us Directly</span>
              </motion.h2>

              <div className="space-y-5 mb-10">
                {[
                  {
                    icon: "💬",
                    label: "WhatsApp (Preferred)",
                    value: brand.phone,
                    href: `https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%27m%20interested%20in%20Elite%20Forex%20Institution`,
                    external: true,
                    highlight: true,
                  },
                  {
                    icon: "📧",
                    label: "Email",
                    value: brand.email,
                    href: `mailto:${brand.email}`,
                    external: false,
                  },
                  {
                    icon: "📍",
                    label: "Office Address",
                    value: brand.location,
                    href: "https://maps.google.com/?q=Mughalpura+Lahore+Pakistan",
                    external: true,
                  },
                  {
                    icon: "⏰",
                    label: "Response Time",
                    value: "We aim to respond to all inquiries within 24 hours",
                    href: null,
                  },
                ].map((item) => (
                  <motion.div key={item.label} variants={fadeUp}
                    className={`flex items-start gap-4 p-5 rounded-xl border transition-all ${
                      item.highlight
                        ? 'bg-green-500/5 border-green-500/30 hover:border-green-500/50'
                        : 'bg-[#0a1020] border-yellow-500/15 hover:border-yellow-500/30'
                    }`}>
                    <span className="text-2xl flex-shrink-0 mt-0.5">{item.icon}</span>
                    <div>
                      <div className="text-gray-500 text-xs uppercase tracking-wider mb-1">{item.label}</div>
                      {item.href ? (
                        <a href={item.href} target={item.external ? "_blank" : undefined}
                          rel={item.external ? "noopener noreferrer" : undefined}
                          className={`font-medium transition-colors ${item.highlight ? 'text-green-400 hover:text-green-300' : 'text-white hover:text-yellow-400'}`}>
                          {item.value}
                        </a>
                      ) : (
                        <div className="text-gray-300 text-sm">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Media */}
              <motion.div variants={fadeUp}>
                <h3 className="text-white font-semibold mb-4">Follow Us</h3>
                <div className="flex flex-wrap gap-3">
                  <a href={brand.youtube} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-red-600/15 border border-red-500/30 hover:bg-red-600/30 text-red-400 px-4 py-2.5 rounded-xl transition-all text-sm font-medium">
                    ▶ YouTube
                  </a>
                  <a href={brand.instagram} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-pink-500/15 border border-pink-500/30 hover:bg-pink-500/30 text-pink-400 px-4 py-2.5 rounded-xl transition-all text-sm font-medium">
                    📷 Instagram
                  </a>
                  <a href={brand.linkedin} target="_blank" rel="noopener noreferrer"
                    className="flex items-center gap-2 bg-blue-600/15 border border-blue-500/30 hover:bg-blue-600/30 text-blue-400 px-4 py-2.5 rounded-xl transition-all text-sm font-medium">
                    in LinkedIn
                  </a>
                </div>
              </motion.div>

              {/* Map Placeholder */}
              <motion.div variants={fadeUp} className="mt-8 rounded-xl overflow-hidden border border-yellow-500/20 h-48 bg-[#0a1020] flex items-center justify-center relative">
                <div className="text-center">
                  <div className="text-4xl mb-2">📍</div>
                  <div className="text-gray-400 text-sm">{brand.location}</div>
                  <a href="https://maps.google.com/?q=Mughalpura+Lahore+Pakistan"
                    target="_blank" rel="noopener noreferrer"
                    className="mt-3 inline-block text-yellow-400 text-xs hover:text-yellow-300 border border-yellow-500/30 px-4 py-1.5 rounded-full transition-all">
                    Open in Google Maps →
                  </a>
                </div>
              </motion.div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.h2 variants={fadeUp} className="text-2xl font-bold text-white mb-8">
                Send a <span className="gold-text">Message</span>
              </motion.h2>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-10 text-center rounded-2xl bg-green-500/10 border border-green-500/30"
                >
                  <div className="text-5xl mb-4">✅</div>
                  <h3 className="text-xl font-bold text-white mb-2">WhatsApp Opened!</h3>
                  <p className="text-gray-400 mb-3">
                    Your message has been prepared and WhatsApp has opened with all your details pre-filled.
                  </p>
                  <p className="text-gray-400 mb-6 text-sm">
                    Just hit <strong className="text-green-400">Send</strong> in WhatsApp to deliver your message directly to us.
                  </p>
                  <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                    className="inline-block bg-green-600 hover:bg-green-500 text-white font-semibold px-6 py-2.5 rounded-full transition-all text-sm">
                    Open WhatsApp Again →
                  </a>
                </motion.div>
              ) : (
                <motion.form variants={fadeUp} onSubmit={handleSubmit}
                  className="space-y-5 p-8 bg-[#0a1020] rounded-2xl border border-yellow-500/15">
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Your full name"
                        className="w-full bg-[#080d1a] border border-yellow-500/20 focus:border-yellow-500/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none transition-all text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">Phone / WhatsApp *</label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+92 XXX XXXXXXX"
                        className="w-full bg-[#080d1a] border border-yellow-500/20 focus:border-yellow-500/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none transition-all text-sm"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-[#080d1a] border border-yellow-500/20 focus:border-yellow-500/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none transition-all text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Message *</label>
                    <textarea
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={5}
                      placeholder="Tell us about your trading goals or any questions you have..."
                      className="w-full bg-[#080d1a] border border-yellow-500/20 focus:border-yellow-500/50 rounded-xl px-4 py-3 text-white placeholder-gray-600 outline-none transition-all text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-bold py-4 rounded-full transition-all glow-btn disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {loading ? "Sending..." : "Send Message →"}
                  </button>

                  <p className="text-center text-xs text-gray-600">
                    Or contact us directly on{" "}
                    <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                      className="text-green-400 hover:underline">WhatsApp</a>{" "}
                    for instant response.
                  </p>
                </motion.form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-[#0a1020] via-[#0d1a3a] to-[#0a1020] border-y border-yellow-500/20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">
            Prefer to Talk? <span className="gold-text">We're Available!</span>
          </h2>
          <p className="text-gray-300 mb-6">Click below to start an instant WhatsApp conversation with our team.</p>
          <a href={`https://wa.me/${brand.whatsapp}?text=Hi%2C%20I%27d%20like%20to%20know%20more%20about%20Elite%20Forex%20Institution`}
            target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-3 bg-green-600 hover:bg-green-500 text-white font-bold px-10 py-4 rounded-full transition-all">
            <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
