import { useMemo } from "react";

/** Floating dust motes lit by warm light. Purely decorative. */
export function DustField({ count = 34 }: { count?: number }) {
  const motes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        left: (i * 37) % 100,
        top: (i * 61) % 100,
        size: 1 + ((i * 13) % 3),
        delay: -((i * 1.7) % 26),
        dur: 18 + ((i * 5) % 18),
        opacity: 0.18 + ((i * 7) % 5) / 14,
      })),
    [count],
  );

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {motes.map((m) => (
        <span
          key={m.id}
          className="absolute rounded-full bg-brass-soft"
          style={{
            left: `${m.left}%`,
            top: `${m.top}%`,
            width: m.size,
            height: m.size,
            opacity: m.opacity,
            filter: "blur(0.4px)",
            animation: `drift ${m.dur}s linear ${m.delay}s infinite`,
          }}
        />
      ))}
    </div>
  );
}

/** Rising steam wisps anchored above a cup. */
export function Steam({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute ${className}`}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute bottom-0 w-[2px] rounded-full bg-cream/45"
          style={{
            left: `${i * 14 - 14}px`,
            height: `${52 + i * 14}px`,
            filter: "blur(6px)",
            animation: `steam ${5 + i}s ease-in-out ${i * 1.4}s infinite`,
          }}
        />
      ))}
    </div>
  );
}
