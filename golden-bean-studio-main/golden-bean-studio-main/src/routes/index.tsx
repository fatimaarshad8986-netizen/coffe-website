import { createFileRoute } from "@tanstack/react-router";
import { Nav } from "@/components/site/nav";
import { Hero } from "@/components/site/hero";
import { Collection } from "@/components/site/collection";
import { Craft } from "@/components/site/craft";
import { WhyUs } from "@/components/site/why-us";
import { Experience } from "@/components/site/experience";
import { Contact } from "@/components/site/contact";

const title = "Velora Coffee Roasters — Crafted for Coffee Lovers";
const description =
  "Artisan single-origin coffee: small-lot roasting, hand-measured brewing, and six premium blends delivered to 25 countries.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="bg-ink">
      <Nav />
      <Hero />
      <Collection />
      <Craft />
      <WhyUs />
      <Experience />
      <Contact />
    </main>
  );
}
