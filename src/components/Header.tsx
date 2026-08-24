import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useCart } from "./CartContext";
import { Logo } from "./Logo";
import { SearchOverlay } from "./SearchOverlay";
import { useHeaderVisibility } from "@/hooks/use-header-visibility";

const NAV = [
  { label: "Shop", to: "/shop" },
  { label: "Collections", to: "/collections" },
  { label: "About", to: "/about" },
] as const;

export function Header({ overHero = false }: { overHero?: boolean }) {
  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const { count } = useCart();
  const { visible, atTop, scrollY } = useHeaderVisibility(14);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const searchBtnRef = useRef<HTMLButtonElement>(null);
  const drawerCloseRef = useRef<HTMLButtonElement>(null);

  // Lock page scroll while either overlay is open.
  useEffect(() => {
    document.body.style.overflow = open || searchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, searchOpen]);

  // Escape closes whichever overlay is open; focus returns to its trigger.
  useEffect(() => {
    if (!open && !searchOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (searchOpen) {
        setSearchOpen(false);
        searchBtnRef.current?.focus();
      } else {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, searchOpen]);

  // Move focus into the drawer when it opens.
  useEffect(() => {
    if (open) drawerCloseRef.current?.focus();
  }, [open]);

  const closeDrawer = () => {
    setOpen(false);
    menuBtnRef.current?.focus();
  };

  // Sits below the announcement bar at rest, then rides to the top edge.
  const top = Math.max(0, 36 - scrollY);
  const integrated = overHero && atTop;

  return (
    <>
      <header
        className="fixed inset-x-0 z-40 transition-transform duration-[420ms] ease-[var(--ease-editorial)]"
        style={{
          top: `${top}px`,
          transform: visible ? "translateY(0)" : "translateY(-100%)",
          backgroundColor: integrated ? "transparent" : "var(--background)",
          borderBottom: `1px solid ${integrated ? "transparent" : "var(--border)"}`,
        }}
      >
        <div className="mx-auto grid h-[72px] max-w-[1600px] grid-cols-[1fr_auto_1fr] items-center px-5 md:h-[80px] md:px-8">
          <nav className="hidden items-center gap-8 md:flex">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} className="label link-underline">
                {n.label}
              </Link>
            ))}
          </nav>

          <button
            ref={menuBtnRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="justify-self-start md:hidden"
          >
            <Menu strokeWidth={1.4} className="h-5 w-5" />
          </button>

          <Link
            to="/"
            aria-label="KANTO CLUB — home"
            className="group justify-self-center rounded-full"
          >
            <span
              className={`block transition-transform duration-700 ease-[var(--ease-editorial)] ${
                integrated ? "scale-100" : "scale-[0.82]"
              }`}
            >
              <Logo
                className="h-16 w-16 animate-stamp transition-[transform,opacity] duration-500 ease-[var(--ease-editorial)] group-hover:rotate-[8deg] group-hover:opacity-90 md:h-20 md:w-20"
                style={{ animationDelay: "0.15s" }}
              />
            </span>
          </Link>

          <div className="flex items-center justify-end gap-6">
            <button
              ref={searchBtnRef}
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search"
              aria-expanded={searchOpen}
              className="hidden md:block"
            >
              <Search strokeWidth={1.4} className="h-[18px] w-[18px]" />
            </button>
            <Link
              to="/cart"
              aria-label={`Shopping bag, ${count} ${count === 1 ? "item" : "items"}`}
              className="relative flex items-center gap-2"
            >
              <ShoppingBag strokeWidth={1.4} className="h-[18px] w-[18px]" />
              <span
                key={count}
                className="animate-rise label text-[0.625rem] tabular-nums"
                style={{ animationDuration: "0.45s" }}
              >
                {count}
              </span>
            </Link>
          </div>
        </div>
      </header>

      <SearchOverlay
        open={searchOpen}
        onClose={() => {
          setSearchOpen(false);
          searchBtnRef.current?.focus();
        }}
      />

      {/* Mobile drawer */}
      <div
        className="fixed inset-0 z-50 md:hidden"
        style={{ pointerEvents: open ? "auto" : "none" }}
        aria-hidden={!open}
      >
        <div
          onClick={closeDrawer}
          className="absolute inset-0 bg-foreground/20 transition-opacity duration-500"
          style={{ opacity: open ? 1 : 0 }}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          onKeyDown={(e) => {
            if (e.key !== "Tab") return;
            const els = e.currentTarget.querySelectorAll<HTMLElement>(
              "a[href], button:not([disabled])",
            );
            const first = els[0];
            const last = els[els.length - 1];
            if (!first || !last) return;
            if (e.shiftKey && document.activeElement === first) {
              e.preventDefault();
              last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
              e.preventDefault();
              first.focus();
            }
          }}
          className="absolute inset-y-0 left-0 w-[82%] max-w-sm bg-background px-6 py-6 transition-transform duration-[600ms] ease-[var(--ease-editorial)]"
          style={{ transform: open ? "none" : "translateX(-101%)" }}
        >
          <div className="flex items-center justify-between">
            <Logo className="h-14 w-14" />
            <button
              ref={drawerCloseRef}
              type="button"
              onClick={closeDrawer}
              aria-label="Close menu"
            >
              <X strokeWidth={1.4} className="h-5 w-5" />
            </button>
          </div>
          <nav className="mt-12 flex flex-col gap-6">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={closeDrawer} className="display-xl text-3xl">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="mt-12 flex flex-col gap-4 border-t border-border pt-6">
            <Link to="/cart" onClick={closeDrawer} className="label text-muted-foreground">
              Bag ({count})
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
