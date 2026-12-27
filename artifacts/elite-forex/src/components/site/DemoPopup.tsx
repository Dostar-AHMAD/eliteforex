import { useCallback, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { CircleCheck, X } from "lucide-react";
import { DemoContext } from "@/lib/demo-context";
import { Button, WhatsAppIcon, whatsappUrl } from "./ui";

const field =
  "mt-2 block w-full rounded-lg border border-edge bg-page px-4 py-3 text-base font-normal transition-colors hover:border-accent-ink";
const empty = { name: "", phone: "", city: "" };

/** Asks for name, contact number and city, then opens WhatsApp with the request written out. */
export default function DemoProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [course, setCourse] = useState("");
  const [form, setForm] = useState(empty);
  const [sentUrl, setSentUrl] = useState("");

  const openDemo = useCallback((name = "") => {
    setCourse(name);
    setSentUrl("");
    setOpen(true);
  }, []);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = whatsappUrl(
      [
        "Hello Elite Forex Institution! I'd like to book a demo class.",
        "",
        `*Name:* ${form.name.trim()}`,
        `*Contact:* ${form.phone.trim()}`,
        `*City:* ${form.city.trim()}`,
        ...(course ? [`*Course:* ${course}`] : []),
      ].join("\n"),
    );
    // Opened straight from the click so browsers do not treat it as a pop-up.
    window.open(url, "_blank", "noopener,noreferrer");
    setSentUrl(url);
  };

  return (
    <DemoContext.Provider value={openDemo}>
      {children}
      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-[60] bg-page/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in-0" />
          <Dialog.Content className="glow-panel fixed left-1/2 top-1/2 z-[61] max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-line bg-surface p-6 text-ink data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:p-8">
            <Dialog.Close aria-label="Close" className="absolute right-3 top-3 grid size-11 place-items-center rounded-lg text-soft transition-colors hover:text-accent-ink">
              <X className="size-5" aria-hidden="true" />
            </Dialog.Close>
            {sentUrl ? (
              <div role="status">
                <CircleCheck className="size-12 text-accent-ink" aria-hidden="true" />
                <Dialog.Title className="mt-4 text-2xl font-semibold">One more step in WhatsApp</Dialog.Title>
                <Dialog.Description className="mt-2 leading-relaxed text-soft">
                  Your request is written and waiting. Press send in WhatsApp and we will reply with your demo class time.
                </Dialog.Description>
                <Button href={sentUrl} icon="whatsapp" className="mt-6 w-full">Open WhatsApp again</Button>
                <button type="button" onClick={() => setSentUrl("")} className="mt-2 min-h-11 w-full font-semibold underline underline-offset-4 hover:text-accent-ink">
                  Edit my details
                </button>
              </div>
            ) : (
              <form onSubmit={onSubmit}>
                <Dialog.Title className="pr-10 text-2xl font-semibold">Book a demo class</Dialog.Title>
                <Dialog.Description className="mt-2 leading-relaxed text-soft">
                  {course ? `For the ${course}. ` : ""}Fill this in and we will arrange your class on WhatsApp.
                </Dialog.Description>
                <div className="mt-6 grid gap-4">
                  <label className="font-semibold">Your name
                    <input className={field} type="text" name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" value={form.name} onChange={onChange} />
                  </label>
                  <label className="font-semibold">Contact number
                    <input className={field} type="tel" name="phone" autoComplete="tel" required placeholder="03XX XXXXXXX" pattern="\+?[0-9\s\-]{10,17}" title="Enter a phone number, for example 0300 1234567" value={form.phone} onChange={onChange} />
                  </label>
                  <label className="font-semibold">City
                    <input className={field} type="text" name="city" autoComplete="address-level2" required pattern=".*\S.*" title="Enter your city" value={form.city} onChange={onChange} />
                  </label>
                </div>
                <button type="submit" className="btn-solid mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2.5 rounded-lg px-6 py-3 font-semibold text-on-accent">
                  <WhatsAppIcon /> Send on WhatsApp
                </button>
              </form>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </DemoContext.Provider>
  );
}
