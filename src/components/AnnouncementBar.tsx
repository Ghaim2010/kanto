import { useEffect, useState } from "react";

const MESSAGES = [
  "NEW DROP — VOLUME 03 AVAILABLE NOW",
  "FREE SHIPPING ON ORDERS OVER EGP 2,000",
  "WORLDWIDE DELIVERY",
];

export function AnnouncementBar() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % MESSAGES.length), 4200);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="relative z-50 h-9 overflow-hidden bg-foreground text-primary-foreground">
      <div className="relative mx-auto h-full max-w-[1600px] px-5">
        {MESSAGES.map((m, idx) => (
          <span
            key={m}
            aria-hidden={idx !== i}
            className="label absolute inset-0 flex items-center justify-center text-center transition-all duration-700 ease-[var(--ease-editorial)]"
            style={{
              opacity: idx === i ? 1 : 0,
              transform: idx === i ? "none" : "translateY(8px)",
            }}
          >
            {m}
          </span>
        ))}
      </div>
    </div>
  );
}
