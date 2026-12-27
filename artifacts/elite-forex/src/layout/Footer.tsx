import { Link } from "wouter";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { Button, Container, WhatsAppIcon, whatsappUrl } from "@/components/site/ui";
import { brand } from "@/data/content";

const pages = [
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Courses", href: "/courses" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];
const legal = [
  { label: "Risk disclaimer", href: "/disclaimer" },
  { label: "Terms & conditions", href: "/terms" },
  { label: "Privacy policy", href: "/privacy" },
];
const social = [
  { label: "YouTube", href: brand.youtube, icon: <Youtube className="size-5" /> },
  { label: "Instagram", href: brand.instagram, icon: <Instagram className="size-5" /> },
  { label: "LinkedIn", href: brand.linkedin, icon: <Linkedin className="size-5" /> },
  { label: "WhatsApp", href: whatsappUrl(), icon: <WhatsAppIcon /> },
];

function LinkColumn({ title, links }: { title: string; links: typeof pages }) {
  return (
    <div>
      <h2 className="text-base font-semibold tracking-normal text-ink">{title}</h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="inline-block py-1.5 transition-colors hover:text-accent-ink">{l.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-deep text-soft">
      <Container className="pb-44 pt-16 lg:pb-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.6fr_0.7fr_0.9fr_1.4fr]">
          <div>
            <img src="/logo-mark.png?v=2" alt="" className="h-20 w-auto" />
            <p className="display mt-4 text-xl font-bold text-ink">{brand.name}</p>
            <p className="mt-1">{brand.tagline}</p>
            <ul className="mt-5 flex gap-2">
              {social.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="grid size-11 place-items-center rounded-lg border border-line text-ink transition-colors hover:border-accent-ink hover:text-accent-ink"
                  >
                    {s.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <LinkColumn title="Pages" links={pages} />
          <LinkColumn title="Legal" links={legal} />
          <div>
            <h2 className="text-base font-semibold tracking-normal text-ink">Contact</h2>
            <address className="mt-3 space-y-3 not-italic">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer" className="block hover:text-accent-ink">{brand.phone}</a>
              <a href={`mailto:${brand.email}`} className="block break-words hover:text-accent-ink">{brand.email}</a>
              <a href={brand.mapUrl} target="_blank" rel="noopener noreferrer" className="block max-w-[32ch] hover:text-accent-ink">{brand.location}</a>
            </address>
            <Button href={brand.directionsUrl} variant="outline" icon="directions" className="mt-4">Get directions</Button>
          </div>
        </div>
        <p className="mt-14 max-w-[110ch] border-t border-line pt-6 text-sm leading-relaxed">{brand.disclaimer}</p>
        <p className="mt-4 text-sm">© {new Date().getFullYear()} {brand.name}</p>
      </Container>
    </footer>
  );
}
