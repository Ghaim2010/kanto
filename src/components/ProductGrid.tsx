import { ProductCard } from "./ProductCard";
import { Reveal } from "./Reveal";
import type { Product } from "@/lib/products";

export function ProductGrid({
  products,
  variant = "grid",
}: {
  products: Product[];
  variant?: "grid" | "carousel" | "offset";
}) {
  if (variant === "carousel") {
    return (
      <div className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 md:mx-0 md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:px-0">
        {products.map((p, i) => (
          <div key={p.id} className="w-[62%] shrink-0 snap-start md:w-auto">
            <Reveal delay={i * 90}>
              <ProductCard product={p} />
            </Reveal>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-4 md:gap-x-6 md:gap-y-14">
      {products.map((p, i) => (
        <Reveal
          key={p.id}
          delay={i * 90}
          className={variant === "offset" && i % 2 === 1 ? "md:pt-14" : ""}
        >
          <ProductCard product={p} />
        </Reveal>
      ))}
    </div>
  );
}
