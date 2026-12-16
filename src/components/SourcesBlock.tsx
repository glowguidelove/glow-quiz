import type { GuideSource } from "@/data/guides";

export default function SourcesBlock({
  sources,
  className = "mt-12",
}: {
  sources: GuideSource[];
  className?: string;
}) {
  if (!sources.length) return null;

  return (
    <section className={className} aria-labelledby="sources-heading">
      <h2 id="sources-heading" className="text-2xl font-bold text-foreground">
        Sources
      </h2>
      <p className="mt-2 text-sm text-muted leading-relaxed">
        Citations we checked while researching this page. They support ingredient
        or product claims — they are not an endorsement of GlowGuide, and they are
        not a substitute for medical care.
      </p>
      <ol className="mt-5 list-decimal pl-5 space-y-3 text-foreground/80 leading-relaxed">
        {sources.map((source) => (
          <li key={source.url}>
            {source.publisher ? (
              <span className="text-sm text-muted">{source.publisher}: </span>
            ) : null}
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-primary-ink underline underline-offset-2 hover:text-foreground"
            >
              {source.title}
            </a>
          </li>
        ))}
      </ol>
    </section>
  );
}
