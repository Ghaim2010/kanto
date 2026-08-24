import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "@/lib/products";

export type CartItem = { id: string; size?: string; qty: number };

type CartCtx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  add: (id: string, size?: string, qty?: number) => void;
  remove: (id: string, size?: string) => void;
  setQty: (id: string, size: string | undefined, qty: number) => void;
  clear: () => void;
};

const Ctx = createContext<CartCtx>({
  items: [],
  count: 0,
  subtotal: 0,
  add: () => {},
  remove: () => {},
  setQty: () => {},
  clear: () => {},
});

const STORAGE_KEY = "kanto-bag-v1";
const MAX_QTY = 99;
const lineKey = (id: string, size?: string) => `${id}|${size ?? ""}`;

function isValidItem(item: unknown): item is CartItem {
  if (typeof item !== "object" || item === null) return false;
  const record = item as Record<string, unknown>;
  const id = record["id"];
  const size = record["size"];
  const qty = record["qty"];
  return (
    typeof id === "string" &&
    getProduct(id) !== undefined &&
    typeof qty === "number" &&
    Number.isInteger(qty) &&
    qty > 0 &&
    (size === undefined || typeof size === "string")
  );
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  // Restore the saved bag after hydration — never during SSR or first render,
  // so server and client markup always match.
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return;
      setItems(parsed.filter(isValidItem).map((it) => ({ ...it, qty: Math.min(MAX_QTY, it.qty) })));
    } catch {
      // Corrupted storage — start with an empty bag.
    }
  }, []);

  // Persist on every change.
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Storage unavailable (private mode) — the bag stays in memory.
    }
  }, [items]);

  const add = useCallback((id: string, size?: string, qty = 1) => {
    setItems((prev) => {
      const key = lineKey(id, size);
      const existing = prev.find((it) => lineKey(it.id, it.size) === key);
      if (existing) {
        return prev.map((it) =>
          lineKey(it.id, it.size) === key ? { ...it, qty: Math.min(MAX_QTY, it.qty + qty) } : it,
        );
      }
      return size === undefined
        ? [...prev, { id, qty: Math.min(MAX_QTY, qty) }]
        : [...prev, { id, size, qty: Math.min(MAX_QTY, qty) }];
    });
  }, []);

  const remove = useCallback((id: string, size?: string) => {
    setItems((prev) => prev.filter((it) => lineKey(it.id, it.size) !== lineKey(id, size)));
  }, []);

  const setQty = useCallback((id: string, size: string | undefined, qty: number) => {
    setItems((prev) =>
      qty <= 0
        ? prev.filter((it) => lineKey(it.id, it.size) !== lineKey(id, size))
        : prev.map((it) =>
            lineKey(it.id, it.size) === lineKey(id, size)
              ? { ...it, qty: Math.min(MAX_QTY, qty) }
              : it,
          ),
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const { count, subtotal } = useMemo(() => {
    let c = 0;
    let s = 0;
    for (const it of items) {
      c += it.qty;
      s += (getProduct(it.id)?.price ?? 0) * it.qty;
    }
    return { count: c, subtotal: s };
  }, [items]);

  const value = useMemo(
    () => ({ items, count, subtotal, add, remove, setQty, clear }),
    [items, count, subtotal, add, remove, setQty, clear],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useCart = () => useContext(Ctx);
