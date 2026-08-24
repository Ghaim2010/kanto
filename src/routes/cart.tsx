import { createFileRoute, Link } from "@tanstack/react-router";
import { toast } from "sonner";
import { SmartImage } from "@/components/SmartImage";
import { useCart, type CartItem } from "@/components/CartContext";
import { formatPrice, getProduct } from "@/lib/products";

export const Route = createFileRoute("/cart")({
  head: () => ({
    meta: [
      { title: "Your Bag — KANTO CLUB" },
      { name: "description", content: "Review the pieces in your KANTO CLUB bag and check out." },
      { property: "og:title", content: "Your Bag — KANTO CLUB" },
      { property: "og:description", content: "Review your bag and check out." },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: CartPage,
});

const FREE_SHIPPING_THRESHOLD = 2000;
const SHIPPING_FLAT = 100;

function CartPage() {
  const { items, count, subtotal, add, remove, setQty } = useCart();

  const onRemove = (item: CartItem) => {
    remove(item.id, item.size);
    toast("Removed from your bag", {
      action: { label: "Undo", onClick: () => add(item.id, item.size, item.qty) },
    });
  };

  if (count === 0) {
    return (
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
        <p className="label text-muted-foreground">0 items</p>
        <h1 className="display-xl mt-4 text-5xl sm:text-6xl">Your bag</h1>
        <div className="mt-14 max-w-xl border-t border-border pt-8">
          <p className="text-sm leading-relaxed text-muted-foreground">
            Nothing here yet. The drop is live — pieces are limited and never restocked.
          </p>
          <Link to="/shop" className="btn-solid mt-8">
            Shop new arrivals
          </Link>
        </div>
      </div>
    );
  }

  const toFree = FREE_SHIPPING_THRESHOLD - subtotal;
  const shipping = toFree > 0 ? SHIPPING_FLAT : 0;

  return (
    <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24">
      <p className="label text-muted-foreground">
        {count} item{count === 1 ? "" : "s"}
      </p>
      <h1 className="display-xl mt-4 text-5xl sm:text-6xl">Your bag</h1>

      <div className="mt-14 grid gap-16 md:grid-cols-12">
        <ul className="border-t border-border md:col-span-7">
          {items.map((item) => {
            const product = getProduct(item.id);
            if (!product) return null;
            return (
              <li
                key={`${item.id}|${item.size ?? ""}`}
                className="grid grid-cols-[auto_minmax(0,1fr)] gap-5 border-b border-border py-6 sm:gap-8"
              >
                <Link
                  to="/product/$id"
                  params={{ id: item.id }}
                  className="block w-24 shrink-0 overflow-hidden bg-surface"
                  aria-label={product.name}
                >
                  <SmartImage
                    src={product.image}
                    alt={product.name}
                    width={300}
                    height={400}
                    sizes="120px"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </Link>

                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="text-[0.95rem] font-medium leading-snug">{product.name}</h2>
                    <p className="shrink-0 text-[0.8rem] tabular-nums text-muted-foreground">
                      {formatPrice(product.price * item.qty)}
                    </p>
                  </div>
                  {item.size ? (
                    <p className="label mt-2 text-muted-foreground">Size — {item.size}</p>
                  ) : null}

                  <div className="mt-4 flex items-center gap-6">
                    <div className="flex items-center border border-border">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${product.name}`}
                        disabled={item.qty <= 1}
                        onClick={() => setQty(item.id, item.size, item.qty - 1)}
                        className="flex h-9 w-9 items-center justify-center text-sm transition-colors duration-300 hover:bg-foreground hover:text-background disabled:cursor-not-allowed disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-inherit"
                      >
                        −
                      </button>
                      <span className="w-9 text-center text-sm tabular-nums" aria-live="polite">
                        {item.qty}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${product.name}`}
                        onClick={() => setQty(item.id, item.size, item.qty + 1)}
                        className="flex h-9 w-9 items-center justify-center text-sm transition-colors duration-300 hover:bg-foreground hover:text-background"
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemove(item)}
                      className="label text-muted-foreground underline decoration-border underline-offset-4 transition-colors duration-300 hover:text-foreground hover:decoration-foreground"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="md:col-span-4 md:col-start-9">
          <div className="md:sticky md:top-28">
            <div className="border border-border p-6 md:p-8">
              <h2 className="label text-muted-foreground">Summary</h2>

              <div className="mt-6 space-y-3 text-sm">
                <div className="flex items-baseline justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="tabular-nums">
                    {shipping === 0 ? "Free" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between border-t border-border pt-3 text-base font-medium">
                  <span>Total</span>
                  <span className="tabular-nums">{formatPrice(subtotal + shipping)}</span>
                </div>
              </div>

              <div className="mt-8">
                <div className="h-[2px] w-full bg-border">
                  <div
                    className="h-full bg-foreground transition-all duration-700 ease-[var(--ease-editorial)]"
                    style={{
                      width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                    }}
                  />
                </div>
                <p className="label mt-3 text-muted-foreground">
                  {toFree > 0
                    ? `${formatPrice(toFree)} away from free shipping`
                    : "Free shipping unlocked"}
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  toast("Checkout is coming soon", {
                    description: "Your bag is saved on this device.",
                  })
                }
                className="btn-solid mt-8 w-full"
              >
                Checkout
              </button>
              <Link to="/shop" className="btn-ghost mt-3 w-full">
                Keep shopping
              </Link>
            </div>
            <p className="label mt-4 text-muted-foreground">
              Limited runs — once a piece is gone, it is gone.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
