import { useState } from "react";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SmartImage } from "@/components/SmartImage";
import { ProductGrid } from "@/components/ProductGrid";
import { Reveal } from "@/components/Reveal";
import { allProducts, formatPrice } from "@/lib/products";
import { useCart } from "@/components/CartContext";

const SIZES = ["XS", "S", "M", "L", "XL"];

export const Route = createFileRoute("/product/$id")({
  loader: ({ params }) => {
    const product = allProducts.find((p) => p.id === params.id);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return {
        meta: [{ title: "Unavailable — KANTO CLUB" }, { name: "robots", content: "noindex" }],
      };
    }
    const t = `${loaderData.product.name} — KANTO CLUB`;
    const d = `${loaderData.product.name}, ${formatPrice(loaderData.product.price)}. Heavyweight construction, boxy cut, limited run.`;
    return {
      meta: [
        { title: t },
        { name: "description", content: d },
        { property: "og:title", content: t },
        { property: "og:description", content: d },
      ],
    };
  },
  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();
  const { add } = useCart();
  const [size, setSize] = useState("M");
  const [added, setAdded] = useState(false);
  const related = allProducts.filter((p) => p.id !== product.id).slice(0, 4);

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-10 md:px-8 md:py-16">
      <Link to="/shop" className="label link-underline text-muted-foreground">
        ← Shop all
      </Link>

      <div className="mt-8 grid gap-10 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-7">
          <SmartImage
            src={product.image}
            alt={product.name}
            width={900}
            height={1200}
            priority
            sizes="(max-width: 768px) 100vw, 55vw"
            className="aspect-[3/4] w-full bg-surface object-cover"
          />
          {product.hoverImage ? (
            <SmartImage
              src={product.hoverImage}
              alt={`${product.name} detail`}
              width={900}
              height={1100}
              sizes="(max-width: 768px) 100vw, 55vw"
              className="mt-4 aspect-[3/4] w-full bg-surface object-cover"
            />
          ) : null}
        </div>

        <div className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-28">
            <h1 className="display-xl text-3xl sm:text-4xl">{product.name}</h1>
            <p className="mt-4 text-sm text-muted-foreground">{formatPrice(product.price)}</p>

            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Heavyweight cotton, boxy cut, garment washed for a soft hand. Produced in a limited
              run and not restocked.
            </p>

            <p className="label mt-10 text-muted-foreground">Size</p>
            <div className="mt-4 grid grid-cols-5 gap-2">
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className="label border py-3 transition-colors duration-300 ease-[var(--ease-editorial)]"
                  style={{
                    backgroundColor: size === s ? "var(--foreground)" : "transparent",
                    color: size === s ? "var(--background)" : "var(--foreground)",
                    borderColor: size === s ? "var(--foreground)" : "var(--border)",
                  }}
                >
                  {s}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                add(product.id, size);
                setAdded(true);
                window.setTimeout(() => setAdded(false), 2000);
              }}
              className="btn-solid mt-8 w-full"
            >
              {added ? "Added to bag ✓" : `Add to bag — ${size}`}
            </button>

            <Link to="/cart" className="btn-ghost mt-3 w-full">
              View bag
            </Link>
          </div>
        </div>
      </div>

      <section className="mt-28 border-t border-border pt-12 md:mt-40">
        <Reveal>
          <h2 className="display-xl text-xl sm:text-2xl">You may also like</h2>
        </Reveal>
        <div className="mt-10">
          <ProductGrid products={related} />
        </div>
      </section>
    </div>
  );
}
