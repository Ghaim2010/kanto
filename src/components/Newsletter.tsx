import { useState } from "react";
import { Reveal } from "./Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  return (
    <section id="join" className="border-t border-border bg-surface">
      <div className="mx-auto max-w-[1600px] px-5 py-24 md:px-8 md:py-32">
        <div className="grid gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-5">
            <h2 className="display-xl text-4xl sm:text-5xl">Join the club</h2>
          </Reveal>
          <Reveal delay={120} className="md:col-span-6 md:col-start-7">
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Early access to drops, private releases, and nothing else.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setDone(true);
              }}
              className="mt-8 flex flex-col gap-4 sm:flex-row"
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="label w-full border-b border-foreground/25 bg-transparent pb-3 text-foreground placeholder:text-muted-foreground focus:border-foreground focus:outline-none"
              />
              <button type="submit" className="btn-solid shrink-0">
                {done ? "Welcome ✓" : "Sign up"}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
