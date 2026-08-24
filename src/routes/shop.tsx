import { createFileRoute } from "@tanstack/react-router";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { allProducts } from "@/lib/products";

export const Route = createFileRoute("/shop")({
  head: () => ({
    meta: [
      { title: "Shop All — KANTO CLUB" },
      {
        name: "description",
        content:
          "Every KANTO CLUB piece in one place: hoodies, tees, jackets, trousers and caps in navy and raw white.",
      },
      { property: "og:title", content: "Shop All — KANTO CLUB" },
      { property: "og:description", content: "Every piece, one place. Limited runs." },
    ],
  }),
  component: Shop,
});

function Shop() {
  return (
    <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
      <Reveal>
        <p className="label text-muted-foreground">{allProducts.length} pieces</p>
        <h1 className="display-xl mt-4 text-5xl sm:text-6xl md:text-7xl">Shop all</h1>
      </Reveal>
      <div className="mt-14 md:mt-20">
        <ProductGrid products={allProducts} />
      </div>
    </div>
  );
}
