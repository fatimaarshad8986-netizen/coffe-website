import craftBeans from "@/assets/craft-beans.jpg";
import craftRoast from "@/assets/craft-roast.jpg";
import craftExtraction from "@/assets/craft-extraction.jpg";
import craftPour from "@/assets/craft-pour.jpg";
import { useReveal } from "@/hooks/use-reveal";

const chapters = [
  {
    step: "01",
    title: "The Harvest Fall",
    body: "Beans are hand-sorted at altitude and dropped, slow and deliberate, into cedar barrels — only the densest lots continue.",
    img: craftBeans,
    alt: "Coffee beans falling in slow motion through a sunbeam",
  },
  {
    step: "02",
    title: "Drum & Fire",
    body: "A cast iron drum turns for eleven minutes. Our roaster listens for the crack rather than watching the clock.",
    img: craftRoast,
    alt: "Coffee beans roasting inside a brass and black drum roaster",
  },
  {
    step: "03",
    title: "Grind & Extraction",
    body: "Ground to the micron, tamped level, and pulled at nine bars until the crema runs the color of dark honey.",
    img: craftExtraction,
    alt: "Espresso extracting from a brass portafilter",
  },
  {
    step: "04",
    title: "The Pour",
    body: "Milk textured to silk, poured from a single steady height. The rosetta is a signature, never a decoration.",
    img: craftPour,
    alt: "Barista pouring milk to create latte art",
  },
];

export function Craft() {
  return (
    <section id="craft" className="wood-texture relative overflow-hidden bg-espresso py-28 md:py-40">
      <div className="mx-auto max-w-[1400px] px-6 md:px-12">
        <Header />
        <div className="mt-24 space-y-28 md:space-y-40">
          {chapters.map((c, i) => (
            <Chapter key={c.step} chapter={c} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}

function Header() {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`reveal ${shown ? "reveal-in" : ""} max-w-2xl`}>
      <p className="eyebrow text-brass/80">Our Craft</p>
      <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] font-light text-cream text-balance-tight">
        Four rooms between the <span className="italic">cherry and the cup</span>
      </h2>
    </div>
  );
}

function Chapter({
  chapter,
  flip,
}: {
  chapter: (typeof chapters)[number];
  flip: boolean;
}) {
  const { ref, shown } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={`reveal ${shown ? "reveal-in" : ""} grid items-center gap-10 md:grid-cols-2 md:gap-20`}
    >
      <div className={`group relative overflow-hidden ${flip ? "md:order-2" : ""}`}>
        <img
          src={chapter.img}
          alt={chapter.alt}
          loading="lazy"
          width={1200}
          height={912}
          className="aspect-[4/3] w-full object-cover transition-transform duration-[2000ms] group-hover:scale-105"
          style={{ transitionTimingFunction: "var(--ease-lux)" }}
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-brass/20" />
      </div>
      <div className={flip ? "md:order-1" : ""}>
        <span className="font-display text-5xl text-brass/40">{chapter.step}</span>
        <h3 className="mt-4 font-display text-4xl font-light text-cream">
          {chapter.title}
        </h3>
        <div className="brass-rule mt-6 max-w-[80px]" />
        <p className="mt-6 max-w-md text-sm leading-relaxed text-cream/60">
          {chapter.body}
        </p>
      </div>
    </div>
  );
}
