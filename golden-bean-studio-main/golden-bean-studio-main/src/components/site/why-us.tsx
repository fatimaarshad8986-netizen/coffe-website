import { Coffee, Leaf, Sparkles, Globe2 } from "lucide-react";
import { useReveal } from "@/hooks/use-reveal";

const cards = [
  {
    icon: Coffee,
    title: "Fresh Beans",
    body: "Roasted in small lots and shipped within seventy-two hours of the crack.",
  },
  {
    icon: Leaf,
    title: "Organic Farming",
    body: "Shade-grown estates, certified organic, paid at twice the commodity rate.",
  },
  {
    icon: Sparkles,
    title: "Expert Baristas",
    body: "Every roast profile is signed off by a certified Q grader before release.",
  },
  {
    icon: Globe2,
    title: "Worldwide Delivery",
    body: "Temperature-stable packaging delivered to twenty-five countries.",
  },
];

export function WhyUs() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section id="why" className="wood-texture relative overflow-hidden bg-charcoal py-28 md:py-40">
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px"
        style={{ background: "var(--gradient-brass)", opacity: 0.35 }}
      />
      <div ref={ref} className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className={`reveal ${shown ? "reveal-in" : ""} max-w-2xl`}>
          <p className="eyebrow text-brass/80">Why Velora</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] font-light text-cream text-balance-tight">
            Standards we refuse <span className="italic">to lower</span>
          </h2>
        </div>

        <div className="mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((c, i) => (
            <article
              key={c.title}
              className={`reveal ${shown ? "reveal-in" : ""} lift-hover group relative border border-cream/8 bg-ink/60 p-9 hover:-translate-y-2 hover:border-brass/35`}
              style={{
                transitionDelay: `${i * 100}ms`,
                boxShadow: "var(--shadow-lift)",
              }}
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(70% 50% at 50% 0%, oklch(0.75 0.12 78 / 0.16), transparent 70%)",
                }}
              />
              <c.icon
                className="relative h-8 w-8 text-brass transition-transform duration-[1200ms] group-hover:rotate-[14deg]"
                strokeWidth={1}
              />
              <h3 className="relative mt-8 font-display text-2xl text-cream">{c.title}</h3>
              <p className="relative mt-3 text-sm leading-relaxed text-cream/50">{c.body}</p>
              <span
                className="absolute bottom-0 left-0 h-px w-0 transition-all duration-700 group-hover:w-full"
                style={{
                  background: "var(--gradient-brass)",
                  transitionTimingFunction: "var(--ease-lux)",
                }}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
