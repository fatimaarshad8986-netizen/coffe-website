import { useEffect, useRef, useState } from "react";
import heroStudio from "@/assets/hero-studio.jpg";
import mugEspresso from "@/assets/mug-espresso.jpg";
import mugCappuccino from "@/assets/mug-cappuccino.jpg";
import mugLatte from "@/assets/mug-latte.jpg";
import { DustField, Steam } from "./atmosphere";

const mugs = [
  { name: "Dark Espresso", note: "Cocoa · Fig · Smoke", img: mugEspresso },
  { name: "Classic Cappuccino", note: "Hazelnut · Cream · Honey", img: mugCappuccino },
  { name: "Caramel Latte", note: "Caramel · Vanilla · Malt", img: mugLatte },
];

const track = [...mugs, ...mugs, ...mugs];

export function Hero() {
  const [hovered, setHovered] = useState<number | null>(null);
  const [pointer, setPointer] = useState({ x: 50, y: 40 });
  const sectionRef = useRef<HTMLElement | null>(null);
  const [scrolled, setScrolled] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(Math.min(window.scrollY / 900, 1));
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        setPointer({
          x: ((e.clientX - r.left) / r.width) * 100,
          y: ((e.clientY - r.top) / r.height) * 100,
        });
      }}
      className="relative isolate flex min-h-screen flex-col justify-between overflow-hidden bg-ink"
    >
      <img
        src={heroStudio}
        alt="Velora coffee studio with walnut shelving, brass fixtures and morning light"
        width={1920}
        height={1088}
        className="absolute inset-0 h-full w-full object-cover opacity-55"
        style={{
          transform: `scale(${1.06 + scrolled * 0.08}) translateY(${scrolled * 40}px)`,
          filter: "saturate(0.95) contrast(1.05)",
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/85 via-ink/55 to-ink" />
      <div
        aria-hidden
        className="absolute inset-0 transition-[background] duration-500"
        style={{
          background: `radial-gradient(680px circle at ${pointer.x}% ${pointer.y}%, oklch(0.75 0.12 78 / 0.12), transparent 70%)`,
        }}
      />
      <DustField />

      <div className="relative z-10 mx-auto w-full max-w-[1400px] px-6 pt-36 md:px-12 md:pt-44">
        <p
          className="eyebrow text-brass/80 opacity-0"
          style={{ animation: "lux-in 1.2s var(--ease-lux) 0.2s forwards" }}
        >
          Est. 2011 · Single Origin Roastery
        </p>
        <h1
          className="mt-6 max-w-4xl font-display text-[clamp(3rem,8.4vw,7.5rem)] leading-[0.92] font-light text-ink-foreground text-balance-tight opacity-0"
          style={{ animation: "lux-in 1.4s var(--ease-lux) 0.35s forwards" }}
        >
          Crafted for
          <span className="block italic brass-text">Coffee Lovers</span>
        </h1>
        <p
          className="mt-7 max-w-xl text-[0.98rem] leading-relaxed text-ink-foreground/65 opacity-0"
          style={{ animation: "lux-in 1.4s var(--ease-lux) 0.55s forwards" }}
        >
          Experience artisan coffee with premium beans, handcrafted brewing, and
          unforgettable flavor.
        </p>
        <div
          className="mt-10 flex flex-wrap items-center gap-4 opacity-0"
          style={{ animation: "lux-in 1.4s var(--ease-lux) 0.75s forwards" }}
        >
          <a
            href="#collection"
            className="group relative overflow-hidden border border-brass/50 px-9 py-4 text-[0.72rem] tracking-[0.24em] uppercase text-brass"
          >
            <span className="relative z-10 transition-colors duration-500 group-hover:text-ink">
              Explore Collection
            </span>
            <span
              className="absolute inset-0 origin-left scale-x-0 transition-transform duration-700 group-hover:scale-x-100"
              style={{
                background: "var(--gradient-brass)",
                transitionTimingFunction: "var(--ease-lux)",
              }}
            />
          </a>
          <a
            href="#craft"
            className="group inline-flex items-center gap-3 text-[0.72rem] tracking-[0.24em] uppercase text-ink-foreground/75 transition-colors duration-500 hover:text-ink-foreground"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-full border border-ink-foreground/25 transition-all duration-700 group-hover:border-brass group-hover:bg-brass/10">
              <span className="ml-0.5 h-0 w-0 border-y-[5px] border-l-[8px] border-y-transparent border-l-current" />
            </span>
            Watch Story
          </a>
        </div>
      </div>

      {/* Infinite mug carousel */}
      <div className="relative z-10 mt-14 w-full overflow-hidden pb-16">
        <div
          className="flex w-max gap-8 px-8"
          style={{
            animation: "marquee 48s linear infinite",
            animationPlayState: hovered === null ? "running" : "paused",
          }}
        >
          {track.map((m, i) => {
            const active = hovered === i;
            return (
              <figure
                key={`${m.name}-${i}`}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className="group relative w-[240px] shrink-0 sm:w-[300px]"
              >
                <div
                  className="relative aspect-[3/4] overflow-hidden border border-ink-foreground/10 transition-all duration-700"
                  style={{
                    transform: active
                      ? "translateY(-18px) scale(1.05)"
                      : "translateY(0) scale(1)",
                    boxShadow: active ? "var(--shadow-deep)" : "none",
                    transitionTimingFunction: "var(--ease-lux)",
                  }}
                >
                  <img
                    src={m.img}
                    alt={`${m.name} served in the Velora studio`}
                    loading="lazy"
                    width={912}
                    height={1104}
                    className="h-full w-full object-cover transition-transform duration-[6000ms]"
                    style={{
                      transform: active ? "rotate(1.2deg) scale(1.08)" : "scale(1)",
                      transitionTimingFunction: "var(--ease-lux)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent to-transparent" />
                  {active && <Steam className="bottom-1/2 left-1/2" />}
                  {active &&
                    [0, 1, 2].map((b) => (
                      <span
                        key={b}
                        aria-hidden
                        className="absolute top-1/2 left-1/2 h-2 w-1.5 rounded-full bg-walnut"
                        style={{
                          ["--orbit-r" as string]: `${76 + b * 16}px`,
                          animation: `orbit-bean ${3.2 + b * 0.6}s linear ${b * 0.35}s infinite`,
                        }}
                      />
                    ))}
                  <figcaption className="absolute inset-x-0 bottom-0 p-6">
                    <p className="font-display text-2xl text-ink-foreground">{m.name}</p>
                    <p className="mt-1 text-[0.68rem] tracking-[0.2em] uppercase text-brass/80">
                      {m.note}
                    </p>
                  </figcaption>
                </div>
                <span
                  aria-hidden
                  className="mx-auto mt-4 block h-6 w-3/5 rounded-[50%] blur-xl transition-all duration-700"
                  style={{
                    background: active
                      ? "oklch(0.75 0.12 78 / 0.4)"
                      : "oklch(0 0 0 / 0.5)",
                  }}
                />
              </figure>
            );
          })}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-32 bg-gradient-to-t from-ink to-transparent" />
    </section>
  );
}
