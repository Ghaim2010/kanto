import { createFileRoute } from "@tanstack/react-router";
import { SmartImage } from "@/components/SmartImage";
import { Reveal } from "@/components/Reveal";
import look2 from "@/assets/look2.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — KANTO CLUB" },
      {
        name: "description",
        content:
          "KANTO CLUB is a premium streetwear label built on limited runs, heavyweight fabric and quiet design. Shipping, returns and contact details.",
      },
      { property: "og:title", content: "About — KANTO CLUB" },
      { property: "og:description", content: "Limited runs, heavyweight fabric, quiet design." },
    ],
  }),
  component: About,
});

const FACTS = [
  { k: "Shipping", v: "Free over EGP 2,000. Worldwide delivery in 3–8 days." },
  { k: "Returns", v: "14 days, unworn, tags attached. Exchanges are free locally." },
  { k: "Contact", v: "hello@kantoclub.com — replies within one working day." },
];

function About() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <p className="label text-muted-foreground">Since 2021</p>
        <h1 className="display-xl mt-4 max-w-[16ch] text-5xl sm:text-6xl md:text-7xl">
          About the club
        </h1>
      </Reveal>

      <div className="mt-16 grid gap-12 md:mt-24 md:grid-cols-12 md:gap-16">
        <Reveal className="md:col-span-5">
          <SmartImage
            src={look2}
            alt="Close detail of KANTO CLUB heavyweight hoodie"
            width={900}
            height={1100}
            sizes="(max-width: 768px) 100vw, 40vw"
            className="aspect-[4/5] w-full object-cover"
          />
        </Reveal>
        <div className="md:col-span-6 md:col-start-7">
          <Reveal>
            <p className="text-lg leading-relaxed md:text-xl">
              KANTO CLUB started as a small run of hoodies made for friends who wanted something
              heavier, cleaner and less obvious than what was available.
            </p>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              We still work the same way. Every piece is developed in navy and raw white, cut boxy,
              and produced in limited quantities so nothing is repeated indefinitely. No seasonal
              noise, no logo shouting — just garments that hold their shape and get better worn.
            </p>
          </Reveal>

          <dl className="mt-14 divide-y divide-border border-t border-border">
            {FACTS.map((f, i) => (
              <Reveal key={f.k} delay={i * 100}>
                <div className="grid gap-2 py-6 sm:grid-cols-[140px_minmax(0,1fr)] sm:gap-6">
                  <dt className="label text-muted-foreground">{f.k}</dt>
                  <dd className="text-sm leading-relaxed">{f.v}</dd>
                </div>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </div>
  );
}
