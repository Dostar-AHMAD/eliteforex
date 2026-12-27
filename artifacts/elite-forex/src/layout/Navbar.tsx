import { useEffect, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Button, Container, DemoButton, EASE, whatsappUrl } from "@/components/site/ui";
import { ScrollProgress } from "@/components/site/motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Courses", href: "/courses" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
];

const joinUrl = whatsappUrl("Hi, I'd like to join Elite Forex Institution");

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  useEffect(() => {
    if (!menuOpen) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setMenuOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", close);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", close);
    };
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-surface">
      <Container className="flex h-[72px] items-center justify-between gap-6">
        <Link href="/" className="flex shrink-0 items-center gap-3">
          <img src="/logo-mark.png?v=2" alt="" className="h-[60px] w-auto" />
          <span className="display font-bold leading-[1.1]">
            Elite Forex
            <br />
            Institution
          </span>
        </Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const active = location === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative px-3 py-6 font-medium transition-colors",
                  active ? "text-accent-ink" : "text-soft hover:text-ink",
                )}
              >
                {link.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 bottom-0 h-[3px] bg-accent-fill"
                    transition={{ duration: 0.45, ease: EASE }}
                  />
                )}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <DemoButton className="hidden min-h-11 px-5 py-2 sm:inline-flex">Book a demo</DemoButton>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className="-mr-2 grid size-11 place-items-center lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </Container>

      <ScrollProgress />

      <AnimatePresence>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.45, ease: EASE }}
            className="absolute inset-x-0 top-full h-[calc(100dvh-72px)] overflow-y-auto bg-deep px-5 py-6 text-ink sm:px-8 lg:hidden"
          >
            {navLinks.map((link, i) => (
              <motion.div
                key={link.href}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 + i * 0.04, ease: EASE }}
              >
                <Link
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={location === link.href ? "page" : undefined}
                  className={cn(
                    "display block border-b border-line py-4 text-2xl font-semibold",
                    location === link.href && "text-accent-ink",
                  )}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <div className="mt-8" onClick={() => setMenuOpen(false)}><DemoButton className="w-full" /></div>
            <Button href={joinUrl} variant="outline" icon="whatsapp" className="mt-3 w-full">Join on WhatsApp</Button>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
