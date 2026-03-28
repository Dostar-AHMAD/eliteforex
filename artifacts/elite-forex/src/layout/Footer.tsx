import { Link } from "wouter";
import { brand } from "@/data/content";

export default function Footer() {
  return (
    <footer className="bg-[#04080f] border-t border-yellow-500/15 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.png" alt="Logo" className="h-12 w-12 rounded-full border border-yellow-500/30" />
              <div>
                <div className="font-bold text-lg gold-text">Elite Forex Institution</div>
                <div className="text-xs text-yellow-200/50">Master the markets with precision</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-6">
              Pakistan's premier forex education and trading mentorship brand. Building confident, 
              disciplined, and profitable traders since 2022.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              <a href={brand.youtube} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-red-600/20 border border-red-500/30 flex items-center justify-center text-red-400 hover:bg-red-600/40 transition-all text-sm">
                ▶
              </a>
              <a href={brand.instagram} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-pink-500/20 border border-pink-500/30 flex items-center justify-center text-pink-400 hover:bg-pink-500/40 transition-all text-sm">
                📷
              </a>
              <a href={brand.linkedin} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 hover:bg-blue-600/40 transition-all text-sm">
                in
              </a>
              <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-green-600/20 border border-green-500/30 flex items-center justify-center text-green-400 hover:bg-green-600/40 transition-all text-sm">
                💬
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-yellow-400 font-semibold text-sm mb-4 uppercase tracking-wider">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "Home", href: "/" },
                { label: "About Us", href: "/about" },
                { label: "Services", href: "/services" },
                { label: "Courses", href: "/courses" },
                { label: "Testimonials", href: "/testimonials" },
                { label: "FAQ", href: "/faq" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-gray-400 hover:text-yellow-400 text-sm transition-colors">
                    → {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-yellow-400 font-semibold text-sm mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href={`mailto:${brand.email}`} className="hover:text-yellow-400 transition-colors break-all">
                  📧 {brand.email}
                </a>
              </li>
              <li>
                <a href={`https://wa.me/${brand.whatsapp}`} target="_blank" rel="noopener noreferrer"
                  className="hover:text-yellow-400 transition-colors">
                  📱 {brand.phone}
                </a>
              </li>
              <li className="leading-relaxed">
                📍 {brand.location}
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-yellow-400 font-semibold text-sm mb-3 uppercase tracking-wider">Legal</h4>
              <ul className="space-y-2">
                {[
                  { label: "Risk Disclaimer", href: "/disclaimer" },
                  { label: "Terms & Conditions", href: "/terms" },
                  { label: "Privacy Policy", href: "/privacy" },
                ].map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-gray-500 hover:text-yellow-400 text-xs transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Disclaimer */}
        <div className="border-t border-yellow-500/10 pt-6 mb-6">
          <p className="text-xs text-gray-600 leading-relaxed text-center max-w-4xl mx-auto">
            ⚠️ {brand.disclaimer}
          </p>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-2 text-xs text-gray-600">
          <div>© {new Date().getFullYear()} Elite Forex Institution. All rights reserved.</div>
          <div>Designed for educational excellence | Lahore, Pakistan</div>
        </div>
      </div>
    </footer>
  );
}
