import { useEffect, useState } from "react";

/**
 * Editorial header behaviour: visible at the top of the page, slides fully out of
 * view on downward scroll, slides back in on a deliberate upward scroll.
 */
export function useHeaderVisibility(threshold = 12) {
  const [visible, setVisible] = useState(true);
  const [atTop, setAtTop] = useState(true);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    let last = window.scrollY;
    let anchor = window.scrollY;
    let raf = 0;

    const update = () => {
      const y = Math.max(0, window.scrollY);
      // Only track raw scrollY while it can still affect the header offset
      // (the first ~36px). Past that, state stops changing, so React never
      // re-renders on individual scroll frames.
      if (y <= 40) setScrollY(y);
      setAtTop(y <= 8);

      if (y <= 8) {
        setVisible(true);
        anchor = y;
        last = y;
        return;
      }

      const goingDown = y > last;
      // reset the anchor whenever direction flips
      if ((goingDown && anchor > last) || (!goingDown && anchor < last)) anchor = last;

      if (goingDown && y - anchor > threshold) setVisible(false);
      else if (!goingDown && anchor - y > threshold) setVisible(true);

      last = y;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [threshold]);

  return { visible, atTop, scrollY };
}
