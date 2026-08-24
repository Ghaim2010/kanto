import { Link } from "@tanstack/react-router";
import { Logo } from "./Logo";

const SHOP = [
  { label: "Shop all", to: "/shop" },
  { label: "Collections", to: "/collections" },
  { label: "About", to: "/about" },
];

export function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo className="h-20 w-20" />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Premium streetwear, made in limited runs. Cairo — worldwide.
            </p>
          </div>

          <nav className="md:col-span-3">
            <p className="label mb-5 text-muted-foreground">Shop</p>
            <ul className="space-y-3">
              {SHOP.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="link-underline text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="md:col-span-2">
            <p className="label mb-5 text-muted-foreground">Help</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a href="mailto:hello@kantoclub.com" className="link-underline">
                  Contact
                </a>
              </li>
              <li>
                <Link to="/about" className="link-underline">
                  Shipping &amp; returns
                </Link>
              </li>
              <li>
                <Link to="/about" className="link-underline">
                  FAQ
                </Link>
              </li>
            </ul>
          </nav>

          <nav className="md:col-span-2">
            <p className="label mb-5 text-muted-foreground">Follow</p>
            <ul className="space-y-3 text-sm">
              <li>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://tiktok.com"
                  target="_blank"
                  rel="noreferrer"
                  className="link-underline"
                >
                  TikTok
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-border pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="label text-muted-foreground">© {new Date().getFullYear()} Kanto Club</p>
          <p className="label text-muted-foreground">All rights reserved</p>
        </div>
      </div>
    </footer>
  );
}
