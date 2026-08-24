import { Reveal } from "./Reveal";

export function BrandStatement() {
  return (
    <section className="mx-auto max-w-[1600px] px-5 py-28 md:px-8 md:py-44">
      <Reveal>
        <p className="label mb-10 text-muted-foreground">The club</p>
      </Reveal>
      <Reveal delay={120}>
        <h2 className="display-xl max-w-[22ch] text-[10vw] leading-[0.92] sm:text-[7vw] lg:text-[4.6vw]">
          A uniform for people who move different.
        </h2>
      </Reveal>
      <Reveal delay={240}>
        <p className="mt-10 max-w-md text-sm leading-relaxed text-muted-foreground md:mt-14">
          Limited runs. Considered fabric. Nothing louder than it needs to be.
        </p>
      </Reveal>
    </section>
  );
}
