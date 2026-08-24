import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import { allProducts, formatPrice } from "@/lib/products";

/**
 * Full-width editorial search panel. Client-side matching over the catalog —
 * no network needed. Escape-to-close and focus return are handled by the Header.
 */
export function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      // Let the overlay mount, then move focus into the field.
      const t = window.setTimeout(() => inputRef.current?.focus(), 30);
      return () => window.clearTimeout(t);
    }
    setQuery("");
    return undefined;
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();
  const results = q
    ? allProducts.filter(
        (p) => p.name.toLowerCase().includes(q) || p.tag?.toLowerCase().includes(q),
      )
    : [];

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Search">
      <div className="absolute inset-0 bg-foreground/20" onClick={onClose} />
      <div className="absolute inset-x-0 top-0 border-b border-border bg-background">
        <div className="mx-auto max-w-[1600px] px-5 py-6 md:px-8 md:py-8">
          <div className="flex items-center gap-4 border-b border-foreground pb-4 md:gap-6">
            <Search strokeWidth={1.4} className="h-5 w-5 shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              type="text"
              placeholder="Search the collection"
              aria-label="Search products"
              className="display-xl w-full bg-transparent text-xl placeholder:text-muted-foreground/50 focus:outline-none sm:text-3xl"
            />
            <button type="button" onClick={onClose} aria-label="Close search" className="shrink-0">
              <X strokeWidth={1.4} className="h-5 w-5" />
            </button>
          </div>

          {q ? (
            results.length > 0 ? (
              <ul className="max-h-[52vh] overflow-y-auto pt-2">
                {results.map((p) => (
                  <li key={p.id} className="border-b border-border last:border-b-0">
                    <Link
                      to="/product/$id"
                      params={{ id: p.id }}
                      onClick={onClose}
                      className="group flex items-center gap-4 py-4 md:gap-6"
                    >
                      <img
                        src={p.image}
                        alt=""
                        loading="lazy"
                        width={88}
                        height={118}
                        className="aspect-[3/4] w-11 shrink-0 bg-surface object-cover md:w-12"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-medium underline-offset-4 group-hover:underline">
                          {p.name}
                        </span>
                        {p.tag ? (
                          <span className="label mt-1 block text-muted-foreground">{p.tag}</span>
                        ) : null}
                      </span>
                      <span className="label shrink-0 text-muted-foreground">
                        {formatPrice(p.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-8 text-sm text-muted-foreground">
                Nothing matches “{query.trim()}”. Try “hoodie”, “jacket” or “cap”.
              </p>
            )
          ) : (
            <p className="py-8 text-sm text-muted-foreground">
              Type to search — hoodies, tees, jackets, trousers, caps.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
