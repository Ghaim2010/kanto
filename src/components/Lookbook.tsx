import { useEffect, useRef } from "react";
import { Link } from "@tanstack/react-router";
import { SmartImage } from "./SmartImage";
import { Reveal } from "./Reveal";
import look1 from "@/assets/look1.jpg";
import look2 from "@/assets/look2.jpg";
import look3 from "@/assets/look3.jpg";
import look4 from "@/assets/look4.jpg";

function Parallax({ children, strength = 26 }: { children: React.ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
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
        // Cull all work while the block is far off-screen.
        if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
        const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
        const offset = Math.max(-1, Math.min(1, p)) * strength;
        // Straight to the DOM — zero React re-renders while scrolling.
        inner.style.transform = `translate3d(0,${offset}px,0)`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [strength]);

  return (
    <div ref={ref} className="overflow-hidden">
      <div ref={innerRef} style={{ willChange: "transform" }}>
        {children}
      </div>
    </div>
  );
}

export function Lookbook() {
  return (
    <section className="border-t border-border">
      <div className="mx-auto max-w-[1600px] px-5 py-20 md:px-8 md:py-28">
        <Reveal>
          <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b border-border pb-5">
            <div className="min-w-0">
              <p className="label mb-3 text-muted-foreground">Campaign</p>
              <h2 className="display-xl text-2xl sm:text-3xl md:text-4xl">Lookbook</h2>
            </div>
            <Link
              to="/collections"
              className="label link-underline shrink-0 pb-1 text-muted-foreground hover:text-foreground"
            >
              See the collection →
            </Link>
          </div>
        </Reveal>

        <div className="mt-10 md:mt-16">
          <Reveal>
            <Parallax strength={18}>
              <SmartImage
                src={look1}
                alt="Two members of the club walking an empty street"
                width={1600}
                height={1000}
                sizes="100vw"
                className="aspect-[16/11] w-full object-cover md:aspect-[16/9]"
              />
            </Parallax>
          </Reveal>

          <div className="mt-4 grid grid-cols-2 gap-4 md:mt-8 md:grid-cols-12 md:gap-8">
            <Reveal className="md:col-span-5 md:col-start-2">
              <Parallax strength={30}>
                <SmartImage
                  src={look2}
                  alt="Detail of a heavyweight navy hoodie"
                  width={900}
                  height={1100}
                  sizes="(max-width: 768px) 50vw, 40vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </Parallax>
            </Reveal>
            <Reveal delay={140} className="md:col-span-4 md:col-start-8 md:pt-24">
              <Parallax strength={14}>
                <SmartImage
                  src={look3}
                  alt="Model seated on concrete steps in navy jacket"
                  width={900}
                  height={1100}
                  sizes="(max-width: 768px) 50vw, 33vw"
                  className="aspect-[4/5] w-full object-cover"
                />
              </Parallax>
            </Reveal>
          </div>

          <Reveal className="mt-10 md:mt-24">
            <Parallax strength={20}>
              <SmartImage
                src={look4}
                alt="Three models wearing the collection in a parking structure"
                width={1600}
                height={900}
                sizes="100vw"
                className="aspect-[16/10] w-full object-cover md:aspect-[16/8]"
              />
            </Parallax>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
