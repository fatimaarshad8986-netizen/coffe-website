import { useState, type FormEvent } from "react";
import { Instagram, Twitter, Youtube } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import mugEspresso from "@/assets/mug-espresso.jpg";
import { useReveal } from "@/hooks/use-reveal";
import { contactSchema } from "@/lib/contact.schema";
import { submitContactMessage } from "@/lib/contact.functions";
import { Steam } from "./atmosphere";

type Errors = Partial<Record<"name" | "email" | "phone" | "subject" | "message", string>>;

export function Contact() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const [poured, setPoured] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const send = useServerFn(submitContactMessage);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "sending") return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const raw = {
      name: String(fd.get("name") ?? ""),
      email: String(fd.get("email") ?? ""),
      phone: String(fd.get("phone") ?? ""),
      subject: String(fd.get("subject") ?? ""),
      message: String(fd.get("message") ?? ""),
    };

    const parsed = contactSchema.safeParse(raw);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        if (key && !next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setFormError(null);
      setStatus("error");
      return;
    }

    setErrors({});
    setFormError(null);
    setStatus("sending");
    try {
      await send({ data: parsed.data });
      setStatus("sent");
      setPoured(true);
      form.reset();
    } catch (err) {
      console.error(err);
      setFormError(
        err instanceof Error && err.message
          ? err.message
          : "Something went wrong. Please try again.",
      );
      setStatus("error");
    }
  };


  return (
    <section id="contact" className="relative overflow-hidden bg-ink pt-28 md:pt-40">
      <div
        aria-hidden
        className="absolute inset-0 opacity-70"
        style={{
          background:
            "radial-gradient(90% 60% at 20% 0%, oklch(0.28 0.02 60), transparent 60%), radial-gradient(70% 50% at 90% 100%, oklch(0.3 0.05 55 / 0.7), transparent 65%)",
        }}
      />

      <div ref={ref} className="relative mx-auto max-w-[1400px] px-6 md:px-12">
        <div className={`reveal ${shown ? "reveal-in" : ""} max-w-2xl`}>
          <p className="eyebrow text-brass/80">Contact</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] font-light text-cream text-balance-tight">
            Pour yourself <span className="italic">into the story</span>
          </h2>
        </div>

        <div className="mt-16 grid items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
          <form
            onSubmit={onSubmit}
            className={`reveal ${shown ? "reveal-in" : ""} border border-cream/10 bg-charcoal/70 p-8 backdrop-blur-sm md:p-12`}
            style={{ boxShadow: "var(--shadow-deep)" }}
          >
            <div className="grid gap-6 sm:grid-cols-2">
              <Field label="Name" name="name" type="text" error={errors.name} />
              <Field label="Email" name="email" type="email" error={errors.email} />
              <Field label="Phone" name="phone" type="tel" error={errors.phone} />
              <Field label="Subject" name="subject" type="text" error={errors.subject} />
            </div>
            <div className="mt-6">
              <label className="eyebrow block text-cream/45" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                aria-invalid={Boolean(errors.message)}
                className={`mt-3 w-full resize-none border-0 border-b bg-transparent pb-3 text-sm text-cream outline-none transition-colors duration-500 focus:border-brass ${
                  errors.message ? "border-destructive" : "border-cream/15"
                }`}
              />
              {errors.message && (
                <p className="mt-2 text-xs text-destructive">{errors.message}</p>
              )}
            </div>

            <div aria-live="polite" className="mt-8 min-h-6">
              {status === "sent" && (
                <p className="text-xs tracking-[0.18em] uppercase text-brass">
                  Message received — we'll be in touch shortly.
                </p>
              )}
              {formError && <p className="text-xs text-destructive">{formError}</p>}
            </div>

            <button
              type="submit"
              disabled={status === "sending"}
              className="group relative mt-4 w-full overflow-hidden px-8 py-4 text-[0.74rem] tracking-[0.26em] uppercase text-ink transition-opacity duration-500 disabled:opacity-60 sm:w-auto"
              style={{ background: "var(--gradient-brass)" }}
            >
              <span className="relative z-10">
                {status === "sending"
                  ? "Pouring…"
                  : status === "sent"
                    ? "Brewing — Thank You"
                    : "Submit"}
              </span>
            </button>
          </form>


          <div className={`reveal ${shown ? "reveal-in" : ""} relative mx-auto w-[260px]`}>
            <div className="relative overflow-hidden border border-brass/25">
              <img
                src={mugEspresso}
                alt="An interactive Velora espresso mug"
                loading="lazy"
                width={912}
                height={1104}
                className="aspect-[3/4] w-full object-cover transition-transform duration-[1600ms]"
                style={{ transform: poured ? "scale(1.05)" : "scale(1)" }}
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 transition-all duration-[1800ms]"
                style={{
                  height: poured ? "58%" : "0%",
                  background:
                    "linear-gradient(180deg, oklch(0.42 0.09 55 / 0.9), oklch(0.24 0.05 48 / 0.95))",
                  transitionTimingFunction: "var(--ease-lux)",
                }}
              />
              {poured && <Steam className="bottom-2/3 left-1/2" />}
            </div>
            {poured &&
              [0, 1, 2, 3, 4].map((b) => (
                <span
                  key={b}
                  aria-hidden
                  className="absolute bottom-0 h-2 w-1.5 rounded-full bg-walnut"
                  style={{
                    left: `${12 + b * 18}%`,
                    animation: `lux-in 1.2s var(--ease-lux) ${b * 0.12}s both`,
                    transform: `translateY(${8 + b * 3}px) rotate(${b * 24}deg)`,
                  }}
                />
              ))}
            <p className="mt-6 text-center text-xs tracking-[0.2em] uppercase text-cream/40">
              {poured ? "Your cup is ready" : "Press submit to pour"}
            </p>
          </div>
        </div>
      </div>

      <Footer />
    </section>
  );
}

function Field({
  label,
  name,
  type,
  error,
}: {
  label: string;
  name: string;
  type: string;
  error?: string | undefined;
}) {
  return (
    <div>
      <label className="eyebrow block text-cream/45" htmlFor={name}>
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        aria-invalid={Boolean(error)}
        className={`mt-3 w-full border-0 border-b bg-transparent pb-3 text-sm text-cream outline-none transition-colors duration-500 focus:border-brass ${
          error ? "border-destructive" : "border-cream/15"
        }`}
      />
      {error && <p className="mt-2 text-xs text-destructive">{error}</p>}
    </div>
  );
}


function Footer() {
  return (
    <footer className="relative mt-28 border-t border-cream/10 bg-ink px-6 py-16 md:px-12">
      <div className="mx-auto grid max-w-[1400px] gap-12 md:grid-cols-[1.2fr_1fr_1.2fr]">
        <div>
          <p className="font-display text-3xl tracking-[0.18em] text-cream">VELORA</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-cream/45">
            A single-origin roastery in the old brass quarter. Roasting since 2011.
          </p>
          <div className="mt-6 flex gap-4">
            {[Instagram, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#top"
                aria-label="Velora social profile"
                className="flex h-10 w-10 items-center justify-center border border-cream/12 text-cream/60 transition-all duration-500 hover:border-brass hover:text-brass"
              >
                <Icon className="h-4 w-4" strokeWidth={1.2} />
              </a>
            ))}
          </div>
        </div>

        <nav className="flex flex-col gap-3 text-sm text-cream/55">
          {["Collection", "Our Craft", "Why Velora", "Experience", "Contact"].map((l) => (
            <a
              key={l}
              href={`#${l.toLowerCase().replace(/\s|velora/g, "").replace("our", "") || "top"}`}
              className="transition-colors duration-500 hover:text-brass"
            >
              {l}
            </a>
          ))}
        </nav>

        <div>
          <p className="eyebrow text-brass/80">Newsletter</p>
          <p className="mt-4 text-sm text-cream/45">
            Roast notes and limited lots, once a month.
          </p>
          <form
            onSubmit={(e) => e.preventDefault()}
            className="mt-5 flex border-b border-cream/15"
          >
            <input
              type="email"
              aria-label="Email address"
              placeholder="you@email.com"
              className="w-full bg-transparent pb-3 text-sm text-cream outline-none placeholder:text-cream/25"
            />
            <button
              type="submit"
              className="pb-3 text-[0.7rem] tracking-[0.22em] uppercase text-brass transition-opacity duration-500 hover:opacity-70"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <p className="mx-auto mt-14 max-w-[1400px] text-xs tracking-[0.16em] uppercase text-cream/25">
        © {new Date().getFullYear()} Velora Coffee Roasters — All rights reserved
      </p>
    </footer>
  );
}
