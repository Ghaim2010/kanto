import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { SectionHeading } from "@/components/SectionHeading";
import { BrandStatement } from "@/components/BrandStatement";
import { Lookbook } from "@/components/Lookbook";
import { Reveal } from "@/components/Reveal";
import { bestSellers, newArrivals } from "@/lib/products";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "KANTO CLUB — Premium Streetwear, Volume 03" },
      {
        name: "description",
        content:
          "Shop the new KANTO CLUB collection: heavyweight hoodies, boxy tees, coach jackets and wide-cut trousers in limited runs.",
      },
      { property: "og:title", content: "KANTO CLUB — Volume 03" },
      {
        property: "og:description",
        content: "The new collection. Built heavy, cut clean.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <Hero />

      <section className="mx-auto max-w-[1600px] px-5 pt-20 md:px-8 md:pt-28">
        <Reveal>
          <SectionHeading caption="Just landed" title="New arrivals" href="/shop" />
        </Reveal>
        <div className="mt-10 md:mt-14">
          <ProductGrid products={newArrivals} variant="carousel" />
        </div>
      </section>

      <BrandStatement />

      <section className="border-t border-border">
        <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-28">
          <Reveal>
            <SectionHeading caption="Worn most" title="Best sellers" href="/shop" />
          </Reveal>
          <div className="mt-10 md:mt-16">
            <ProductGrid products={bestSellers} variant="offset" />
          </div>
        </div>
      </section>

      <Lookbook />
    </>
  );
}
