import { createFileRoute, Link } from "@tanstack/react-router";
import { SmartImage } from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import look1 from "@/assets/look1.jpg";
import look4 from "@/assets/look4.jpg";
import look3 from "@/assets/look3.jpg";

export const Route = createFileRoute("/collections")({
  head: () => ({
    meta: [
      { title: "Collections — KANTO CLUB" },
      {
        name: "description",
        content:
          "Browse KANTO CLUB collections: Volume 03 Spring, Off Duty, and the core Uniform essentials.",
      },
      { property: "og:title", content: "Collections — KANTO CLUB" },
      { property: "og:description", content: "Volume 03, Off Duty and the Uniform core." },
    ],
  }),
  component: Collections,
});

const COLLECTIONS = [
  { name: "Volume 03 — Spring", note: "16 pieces", image: look1, w: 1600, h: 1000 },
  { name: "Off Duty", note: "9 pieces", image: look4, w: 1600, h: 900 },
  { name: "The Uniform", note: "Core essentials", image: look3, w: 900, h: 1100 },
];

function Collections() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <p className="label text-muted-foreground">Archive &amp; current</p>
        <h1 className="display-xl mt-4 text-5xl sm:text-6xl md:text-7xl">Collections</h1>
      </Reveal>

      <div className="mt-14 space-y-4 md:mt-20 md:space-y-8">
        {COLLECTIONS.map((c, i) => (
          <Reveal key={c.name} delay={i * 100}>
            <Link to="/shop" className="group block">
              <div className="overflow-hidden">
                <SmartImage
                  src={c.image}
                  alt={c.name}
                  width={c.w}
                  height={c.h}
                  sizes="100vw"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03] sm:aspect-[16/9]"
                />
              </div>
              <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-4">
                <h2 className="display-xl truncate text-xl sm:text-2xl">{c.name}</h2>
                <span className="label shrink-0 text-muted-foreground">{c.note} →</span>
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
