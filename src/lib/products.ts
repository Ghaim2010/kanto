import p1 from "@/assets/p1.jpg";
import p2 from "@/assets/p2.jpg";
import p3 from "@/assets/p3.jpg";
import p4 from "@/assets/p4.jpg";
import p5 from "@/assets/p5.jpg";
import p6 from "@/assets/p6.jpg";
import look2 from "@/assets/look2.jpg";
import look3 from "@/assets/look3.jpg";

export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  hoverImage?: string;
  tag?: string;
};

export const newArrivals: Product[] = [
  {
    id: "kc-01",
    name: "Club Hoodie — Midnight",
    price: 1450,
    image: p1,
    hoverImage: look2,
    tag: "New",
  },
  { id: "kc-02", name: "Boxy Tee — Raw White", price: 620, image: p2, hoverImage: look3 },
  {
    id: "kc-03",
    name: "Coach Jacket — Navy",
    price: 2100,
    image: p3,
    hoverImage: look3,
    tag: "New",
  },
  { id: "kc-04", name: "Wide Sweatpant — Slate", price: 1180, image: p4 },
];

export const bestSellers: Product[] = [
  { id: "kc-05", name: "Six Panel Cap — Navy", price: 480, image: p5 },
  { id: "kc-06", name: "Work Jacket — Indigo", price: 2450, image: p6, hoverImage: look2 },
  { id: "kc-07", name: "Club Hoodie — Midnight", price: 1450, image: p1, hoverImage: look3 },
  { id: "kc-08", name: "Boxy Tee — Raw White", price: 620, image: p2 },
];

/** Every unique product in the catalog — newArrivals and bestSellers overlap. */
export const allProducts: Product[] = Array.from(
  new Map([...newArrivals, ...bestSellers].map((p) => [p.id, p])).values(),
);

export const getProduct = (id: string) => allProducts.find((p) => p.id === id);

export const formatPrice = (v: number) => `EGP ${v.toLocaleString("en-US")}`;
