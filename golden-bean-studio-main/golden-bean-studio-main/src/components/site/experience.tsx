import { useEffect, useState } from "react";
import cafeAmbience from "@/assets/cafe-ambience.jpg";

import mugCappuccino from "@/assets/mug-cappuccino.jpg";
import { useCountUp, useReveal } from "@/hooks/use-reveal";
import { Steam } from "./atmosphere";

const reviews = [
  {
    quote: "The signature roast changed how our kitchen thinks about coffee entirely.",
    name: "Amara Osei",
    role: "Chef, Maison Verte",
    pos: { left: "0%", top: "2%" },
  },
  {
    quote: "Every shipment arrives days off the roast. You can taste the difference.",
    name: "Tobias Lind",
    role: "Head Barista, Nord",
    pos: { right: "0%", top: "12%" },
  },
  {
    quote: "Packaging, aroma, ritual — it feels like opening something rare.",
    name: "Priya Raman",
    role: "Subscriber since 2016",
    pos: { left: "3%", bottom: "4%" },
  },
  {
    quote: "The cold brew is the cleanest cup I have had in twenty years of tasting.",
    name: "Marcus Feld",
    role: "Q Grader",
    pos: { right: "4%", bottom: "10%" },
  },
];


const stats = [
  { value: 50, suffix: "K+", label: "Happy Customers" },
  { value: 98, suffix: "%", label: "Satisfaction" },
  { value: 120, suffix: "+", label: "Coffee Variants" },
  { value: 25, suffix: "", label: "Countries Served" },
];

export function Experience() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  const isDesktop = useIsDesktop();


  return (
    <section id="experience" className="relative overflow-hidden bg-ink py-28 md:py-40">
      <img
        src={cafeAmbience}
        alt="Guests enjoying coffee in a warm, sunlit Velora café"
        loading="lazy"
        width={1600}
        height={1008}
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/80 to-ink" />

      <div ref={ref} className="relative mx-auto max-w-[1400px] px-6 md:px-12">
        <div className={`reveal ${shown ? "reveal-in" : ""} max-w-2xl`}>
          <p className="eyebrow text-brass/80">Customer Experience</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] font-light text-cream text-balance-tight">
            A room that smells <span className="italic">like morning</span>
          </h2>
        </div>

        <div className="relative mt-24 min-h-[620px] md:min-h-[560px]">
          <div className="relative z-10 mx-auto w-[240px] md:w-[300px]">
            <div className="relative overflow-hidden border border-brass/25">
              <img
                src={mugCappuccino}
                alt="A cappuccino with latte art at the center of the café"
                loading="lazy"
                width={912}
                height={1104}
                className="aspect-[3/4] w-full object-cover"
              />
              <Steam className="bottom-2/3 left-1/2" />
            </div>
            <span
              aria-hidden
              className="mx-auto mt-4 block h-8 w-2/3 rounded-[50%] blur-2xl"
              style={{ background: "oklch(0.75 0.12 78 / 0.28)" }}
            />
          </div>

          <svg
            aria-hidden
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 hidden h-full w-full md:block"
          >
            {[
              "M50 50 C 34 38, 22 26, 12 14",
              "M50 50 C 66 38, 78 28, 90 20",
              "M50 50 C 36 64, 24 78, 14 90",
              "M50 50 C 66 64, 80 76, 92 86",
            ].map((d) => (
              <path
                key={d}
                d={d}
                fill="none"
                stroke="oklch(0.75 0.12 78 / 0.25)"
                strokeWidth={0.2}
              />
            ))}
          </svg>


          {reviews.map((r, i) => (
            <figure
              key={r.name}
              className={`reveal ${shown ? "reveal-in" : ""} lift-hover group mt-6 max-w-[300px] border border-cream/10 bg-charcoal/80 p-7 backdrop-blur-sm hover:-translate-y-1.5 hover:border-brass/35 md:absolute md:mt-0`}
              style={{
                transitionDelay: `${200 + i * 120}ms`,
                ...(isDesktop ? r.pos : {}),
              }}
            >
              <blockquote className="font-display text-lg leading-snug text-cream/90 italic">
                “{r.quote}”
              </blockquote>
              <figcaption className="mt-5">
                <p className="text-[0.72rem] tracking-[0.2em] uppercase text-brass">
                  {r.name}
                </p>
                <p className="mt-1 text-xs text-cream/45">{r.role}</p>
              </figcaption>
            </figure>
          ))}

        </div>

        <div className="mt-24 grid gap-y-12 border-t border-cream/10 pt-16 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <Stat key={s.label} {...s} />
          ))}
        </div>
      </div>
    </section>
  );
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);
  return isDesktop;
}


function Stat({
  value,
  suffix,
  label,
}: {
  value: number;
  suffix: string;
  label: string;
}) {
  const { ref, value: current } = useCountUp(value);
  return (
    <div ref={ref} className="text-center sm:text-left">
      <p className="font-display text-[clamp(3rem,5vw,4.5rem)] leading-none font-light brass-text">
        {current}
        {suffix}
      </p>
      <p className="mt-3 text-[0.7rem] tracking-[0.24em] uppercase text-cream/50">
        {label}
      </p>
    </div>
  );
}
