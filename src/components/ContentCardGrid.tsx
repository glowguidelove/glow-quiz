import Image from "next/image";
import Link from "next/link";

export type ContentCardItem = {
  href: string;
  title: string;
  description?: string;
  eyebrow?: string;
  /** Path under /public, e.g. /pins/slug.png */
  imageSrc?: string;
};

export default function ContentCardGrid({
  items,
  imageSizes = "(max-width: 640px) 40vw, 160px",
}: {
  items: ContentCardItem[];
  imageSizes?: string;
}) {
  return (
    <ul className="mt-8 grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            className="group flex gap-3 h-full p-3 sm:p-4 rounded-2xl border border-border bg-card hover:border-primary/40 hover:bg-card-hover transition-colors"
          >
            {item.imageSrc ? (
              <div className="relative w-20 sm:w-24 shrink-0 aspect-[2/3] overflow-hidden rounded-xl bg-primary-light/30">
                <Image
                  src={item.imageSrc}
                  alt={`Preview card for ${item.title}${item.eyebrow ? ` (${item.eyebrow})` : ""}`}
                  fill
                  sizes={imageSizes}
                  className="object-cover"
                />
              </div>
            ) : null}
            <div className="min-w-0 flex-1">
              {item.eyebrow ? (
                <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
                  {item.eyebrow}
                </p>
              ) : null}
              <p className="mt-1 font-semibold text-foreground group-hover:text-primary-ink leading-snug">
                {item.title}
              </p>
              {item.description ? (
                <p className="mt-1 text-sm text-muted leading-relaxed line-clamp-3">
                  {item.description}
                </p>
              ) : null}
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
}
