import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { SmartImage } from "./SmartImage";
import { useCart } from "./CartContext";
import { formatPrice, type Product } from "@/lib/products";

export function ProductCard({ product, compact = false }: { product: Product; compact?: boolean }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  const onAdd = () => {
    if (added) return;
    add(product.id);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  };

  return (
    <article className="group">
      <Link
        to="/product/$id"
        params={{ id: product.id }}
        className="relative block overflow-hidden bg-surface"
        aria-label={product.name}
      >
        <div className="aspect-[3/4]">
          <SmartImage
            src={product.image}
            alt={product.name}
            width={900}
            height={1200}
            sizes="(max-width: 640px) 50vw, 25vw"
            className="h-full w-full object-cover transition-all duration-[1200ms] ease-[var(--ease-editorial)] group-hover:scale-[1.03] group-hover:opacity-0"
          />
        </div>
        {product.hoverImage ? (
          <img
            src={product.hoverImage}
            alt=""
            aria-hidden
            loading="lazy"
            width={900}
            height={1200}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-[900ms] ease-[var(--ease-editorial)] group-hover:opacity-100"
          />
        ) : null}

        {product.tag ? (
          <span className="label absolute left-3 top-3 bg-background/90 px-2 py-1">
            {product.tag}
          </span>
        ) : null}

        <span className="label pointer-events-none absolute inset-x-3 bottom-3 hidden translate-y-2 items-center justify-center border border-foreground bg-background/95 py-3 opacity-0 transition-all duration-500 ease-[var(--ease-editorial)] group-hover:translate-y-0 group-hover:opacity-100 md:flex">
          View product
        </span>
      </Link>

      <div className="mt-4 grid grid-cols-[minmax(0,1fr)_auto] items-start gap-3">
        <div className="min-w-0">
          <h3 className="text-[0.9rem] font-medium leading-snug tracking-tight">{product.name}</h3>
          <p className="mt-1 text-[0.8rem] text-muted-foreground">{formatPrice(product.price)}</p>
        </div>
        {!compact ? (
          <button
            type="button"
            onClick={onAdd}
            className="label shrink-0 pt-[2px] text-muted-foreground transition-colors duration-300 hover:text-foreground"
          >
            {added ? "Added ✓" : "Add"}
          </button>
        ) : null}
      </div>
    </article>
  );
}
