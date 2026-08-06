import { useEffect, useState } from "react";

const links = [
  { label: "Collection", href: "#collection" },
  { label: "Our Craft", href: "#craft" },
  { label: "Why Velora", href: "#why" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Nav() {
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-700 ${
        solid ? "bg-ink/85 backdrop-blur-md py-4" : "py-7"
      }`}
      style={{ transitionTimingFunction: "var(--ease-lux)" }}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 md:px-12">
        <a href="#top" className="group flex items-baseline gap-2">
          <span className="font-display text-2xl tracking-[0.2em] text-ink-foreground">
            VELORA
          </span>
          <span className="eyebrow hidden text-brass/80 sm:block">Coffee Roasters</span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-[0.8rem] tracking-[0.16em] uppercase text-ink-foreground/70 transition-colors duration-500 hover:text-ink-foreground"
            >
              {l.label}
              <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover:w-full" />
            </a>
          ))}
        </nav>

        <a
          href="#collection"
          className="hidden border border-brass/40 px-6 py-2.5 text-[0.72rem] tracking-[0.22em] uppercase text-brass transition-all duration-500 hover:bg-brass hover:text-ink sm:block"
        >
          Shop
        </a>
      </div>
    </header>
  );
}
