import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CircleCheck, Instagram, Linkedin, Mail, MapPin, Youtube } from "lucide-react";
import { brand } from "@/data/content";
import { Button, Container, EASE, PageHero, Reveal, WhatsAppIcon, whatsappUrl } from "@/components/site/ui";

const channels = [
  { label: "WhatsApp (fastest)", value: brand.phone, href: whatsappUrl("Hi, I'm interested in Elite Forex Institute"), icon: <WhatsAppIcon className="size-6" /> },
  { label: "Email", value: brand.email, href: `mailto:${brand.email}`, icon: <Mail className="size-6" /> },
  { label: "Visit us", value: brand.location, href: brand.mapUrl, icon: <MapPin className="size-6" /> },
];
const social = [
  { label: "YouTube", href: brand.youtube, Icon: Youtube },
  { label: "Instagram", href: brand.instagram, Icon: Instagram },
  { label: "LinkedIn", href: brand.linkedin, Icon: Linkedin },
];
const field = "mt-2 block w-full rounded-lg border border-edge bg-surface px-4 py-3 transition-colors hover:border-accent-ink";

export default function Contact() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", message: "" });
  const [sentUrl, setSentUrl] = useState("");

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = whatsappUrl(
      `Hello Elite Forex Institute!\n\n*Name:* ${form.name}\n*Phone:* ${form.phone}\n*Email:* ${form.email || "Not provided"}\n\n*Message:*\n${form.message}`,
    );
    // Opened straight from the click so browsers do not treat it as a pop-up.
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <>
      <PageHero
        lines={["Visit our forex institute", "in Gulberg, Lahore"]}
        intro="Ask about a course, a schedule or a visit to our Lahore office. We reply within 24 hours."
      />
      <section className="py-20 sm:py-28">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1.15fr] lg:gap-20">
          <Reveal className="min-w-0">
            <h2 className="text-3xl font-bold sm:text-4xl">Reach us directly</h2>
            <ul className="mt-8 border-t border-line">
              {channels.map((c) => (
                <li key={c.label} className="border-b border-line">
                  <a
                    href={c.href}
                    {...(c.href.startsWith("http") && { target: "_blank", rel: "noopener noreferrer" })}
                    className="group flex items-start gap-4 py-5 transition-colors hover:text-accent-ink"
                  >
                    <span className="mt-0.5 text-accent-ink" aria-hidden="true">{c.icon}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-soft">{c.label}</span>
                      <span className="block text-base [overflow-wrap:anywhere] sm:text-lg font-semibold">{c.value}</span>
                    </span>
                    <ArrowUpRight className="mt-1 size-5 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
            <Button href={brand.directionsUrl} icon="directions" className="mt-6 w-full sm:w-auto">Get directions to our office</Button>
            <ul className="mt-6 flex flex-wrap gap-2">
              {social.map(({ label, href, Icon }) => (
                <li key={label}>
                  <Button href={href} variant="outline" className="min-h-11 px-4 py-2"><Icon className="size-5" aria-hidden="true" />{label}</Button>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.1} className="min-w-0">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-9">
              {sentUrl ? (
                <motion.div role="status" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
                  <CircleCheck className="size-12 text-[#128c4a]" aria-hidden="true" />
                  <h2 className="mt-5 text-3xl font-bold">One more step in WhatsApp</h2>
                  <p className="mt-3 text-lg leading-relaxed text-soft">
                    Your message is written and waiting. Press send in WhatsApp to deliver it to us.
                  </p>
                  <div className="mt-7 flex flex-wrap gap-3">
                    <Button href={sentUrl} icon="whatsapp">Open WhatsApp again</Button>
                    <button type="button" onClick={() => setSentUrl("")} className="min-h-12 px-3 font-semibold underline underline-offset-4 hover:text-accent-ink">
                      Edit message
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={onSubmit}>
                  <h2 className="text-3xl font-bold sm:text-4xl">Write a message</h2>
                  <p className="mt-2 text-soft">This opens WhatsApp with your message filled in.</p>
                  <div className="mt-7 grid gap-5 sm:grid-cols-2">
                    <label className="font-semibold">Full name
                      <input className={field} type="text" name="name" autoComplete="name" required value={form.name} onChange={onChange} />
                    </label>
                    <label className="font-semibold">Phone or WhatsApp
                      <input className={field} type="tel" name="phone" autoComplete="tel" required value={form.phone} onChange={onChange} />
                    </label>
                    <label className="font-semibold sm:col-span-2">Email <span className="font-normal text-soft">(optional)</span>
                      <input className={field} type="email" name="email" autoComplete="email" value={form.email} onChange={onChange} />
                    </label>
                    <label className="font-semibold sm:col-span-2">Your message
                      <textarea className={`${field} resize-y`} name="message" rows={5} required value={form.message} onChange={onChange} />
                    </label>
                  </div>
                  <button type="submit" className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg bg-accent-fill px-6 py-3 font-semibold text-on-accent transition-colors hover:bg-accent-strong">
                    <WhatsAppIcon /> Continue in WhatsApp
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
