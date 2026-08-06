import mugEspresso from "@/assets/mug-espresso.jpg";
import mugCappuccino from "@/assets/mug-cappuccino.jpg";
import mugLatte from "@/assets/mug-latte.jpg";
import productMocha from "@/assets/product-mocha.jpg";
import productColdBrew from "@/assets/product-coldbrew.jpg";
import productSignature from "@/assets/product-signature.jpg";
import { useReveal } from "@/hooks/use-reveal";

const products = [
  { name: "Espresso", note: "Dark cocoa, dried fig", price: "$24", img: mugEspresso },
  { name: "Latte", note: "Caramel, warm vanilla", price: "$26", img: mugLatte },
  { name: "Cappuccino", note: "Hazelnut, wild honey", price: "$25", img: mugCappuccino },
  { name: "Mocha", note: "Bittersweet chocolate", price: "$27", img: productMocha },
  { name: "Cold Brew", note: "Plum, cane sugar", price: "$22", img: productColdBrew },
  { name: "Signature Roast", note: "Brazil · Colombia · Ethiopia", price: "$32", img: productSignature },
];

export function Collection() {
  const { ref, shown } = useReveal<HTMLDivElement>();

  return (
    <section
      id="collection"
      className="paper-texture relative overflow-hidden bg-cream py-28 md:py-40"
    >
      <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-ink/95 to-transparent" />

      <div ref={ref} className="mx-auto max-w-[1400px] px-6 md:px-12">
        <div className={`reveal ${shown ? "reveal-in" : ""} max-w-2xl`}>
          <p className="eyebrow text-walnut/70">Featured Collection</p>
          <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.5rem)] leading-[1] font-light text-espresso text-balance-tight">
            Six roasts, each <span className="italic">measured by hand</span>
          </h2>
          <p className="mt-6 max-w-lg text-sm leading-relaxed text-muted-foreground">
            Every cup begins on a walnut pedestal in our tasting room, where profiles are
            refined over months before they ever reach a shelf.
          </p>
        </div>

        <div className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <article
              key={p.name}
              className={`reveal ${shown ? "reveal-in" : ""} group`}
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="relative overflow-hidden bg-secondary">
                <img
                  src={p.img}
                  alt={`${p.name} presented on a walnut pedestal`}
                  loading="lazy"
                  width={912}
                  height={1104}
                  className="aspect-[4/5] w-full object-cover transition-all duration-[1400ms] group-hover:scale-[1.06]"
                  style={{ transitionTimingFunction: "var(--ease-lux)" }}
                />
                <div
                  aria-hidden
                  className="absolute inset-0 opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                  style={{
                    background:
                      "radial-gradient(60% 45% at 50% 15%, oklch(0.85 0.08 84 / 0.22), transparent 70%)",
                  }}
                />
                {[0, 1, 2, 3].map((a) => (
                  <span
                    key={a}
                    aria-hidden
                    className="absolute bottom-10 left-1/2 h-1 w-1 rounded-full bg-brass opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{
                      marginLeft: `${a * 12 - 18}px`,
                      animation: `steam ${4 + a * 0.7}s ease-in-out ${a * 0.5}s infinite`,
                    }}
                  />
                ))}
              </div>
              <div className="mt-6 flex items-baseline justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl text-espresso">{p.name}</h3>
                  <p className="mt-1 text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground">
                    {p.note}
                  </p>
                </div>
                <span className="font-display text-xl text-walnut">{p.price}</span>
              </div>
              <div className="mt-5 h-px w-0 bg-walnut/60 transition-all duration-700 group-hover:w-full" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
