import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import hero from "@/assets/hero.jpg";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Respect users who prefer reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        const inner = innerRef.current;
        if (!el || !inner) return;
        const r = el.getBoundingClientRect();
        if (r.bottom < 0) return;
        // barely-there parallax: image drifts at ~88% of page speed.
        // Written straight to the DOM — zero React re-renders while scrolling.
        const offset = Math.min(120, Math.max(0, -r.top) * 0.12);
        inner.style.transform = `translate3d(0,${offset}px,0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section
      ref={ref}
      className="relative h-[calc(100svh-2.25rem)] min-h-[560px] w-full overflow-hidden"
    >
      <div ref={innerRef} className="absolute inset-0 will-change-transform">
        <img
          src={hero}
          alt="KANTO CLUB Volume 03 campaign — navy heavyweight hoodie and wide-cut cream trousers"
          width={1920}
          height={1280}
          fetchPriority="high"
          decoding="sync"
          className="animate-settle h-[112%] w-full object-cover object-[66%_center] md:object-center"
        />
      </div>

      <div className="relative z-10 mx-auto flex h-full max-w-[1600px] flex-col justify-end px-5 pb-10 md:px-8 md:pb-14">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="animate-rise label" style={{ animationDelay: "0.45s" }}>
              Kanto Club
            </p>
            <h1
              className="animate-rise display-xl mt-3 text-[13vw] sm:text-[8vw] lg:text-[5.6vw]"
              style={{ animationDelay: "0.6s" }}
            >
              New
              <br />
              Collection
            </h1>
          </div>

          <Link
            to="/shop"
            className="animate-rise label link-underline inline-flex w-fit items-center gap-3 pb-2"
            style={{ animationDelay: "0.85s" }}
          >
            Shop now
            <ArrowRight strokeWidth={1.4} className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
