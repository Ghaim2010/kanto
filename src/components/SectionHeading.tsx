import { Link } from "@tanstack/react-router";

export function SectionHeading({
  title,
  caption,
  href,
  linkLabel = "View all",
}: {
  title: string;
  caption?: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_auto] items-end gap-6 border-b border-border pb-5">
      <div className="min-w-0">
        {caption ? <p className="label mb-3 text-muted-foreground">{caption}</p> : null}
        <h2 className="display-xl text-2xl sm:text-3xl md:text-4xl">{title}</h2>
      </div>
      {href ? (
        <Link
          to={href}
          className="label link-underline shrink-0 pb-1 text-muted-foreground hover:text-foreground"
        >
          {linkLabel} →
        </Link>
      ) : null}
    </div>
  );
}
