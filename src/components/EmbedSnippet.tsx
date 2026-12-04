"use client";

import { useMemo, useState } from "react";

const SIZES = [
  { id: "compact", label: "Compact", width: 360, height: 640 },
  { id: "standard", label: "Standard", width: 420, height: 720 },
  { id: "wide", label: "Wide", width: 560, height: 780 },
] as const;

type SizeId = (typeof SIZES)[number]["id"];

function buildSnippet(opts: {
  src: string;
  title: string;
  creditHref: string;
  creditLabel: string;
  width: number;
  height: number;
}) {
  const iframe = `<iframe src="${opts.src}" title="${opts.title}" width="${opts.width}" height="${opts.height}" loading="lazy" style="border:0;border-radius:16px;max-width:100%;width:100%;"></iframe>`;
  const credit = `<p style="margin:8px 0 0;font:14px/1.4 system-ui,sans-serif;"><a href="${opts.creditHref}">${opts.creditLabel}</a></p>`;
  return `${iframe}\n${credit}`;
}

export default function EmbedSnippet({
  toolPath,
  toolTitle,
  creditHref,
  creditLabel,
}: {
  toolPath: string;
  toolTitle: string;
  creditHref: string;
  creditLabel: string;
}) {
  const [sizeId, setSizeId] = useState<SizeId>("standard");
  const [copied, setCopied] = useState(false);
  const size = SIZES.find((s) => s.id === sizeId) ?? SIZES[1];

  const src = `https://www.glowguide.love${toolPath}`;
  const snippet = useMemo(
    () =>
      buildSnippet({
        src,
        title: toolTitle,
        creditHref,
        creditLabel,
        width: size.width,
        height: size.height,
      }),
    [src, toolTitle, creditHref, creditLabel, size.width, size.height],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="mt-8 space-y-6">
      <div>
        <p className="text-sm font-semibold text-foreground">Size</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {SIZES.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setSizeId(option.id)}
              className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
                sizeId === option.id
                  ? "bg-primary text-white border-primary"
                  : "bg-card text-foreground border-border hover:border-primary/50"
              }`}
            >
              {option.label} ({option.width}×{option.height})
            </button>
          ))}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm font-semibold text-foreground">
            Copy-paste snippet
          </p>
          <button
            type="button"
            onClick={copy}
            className="text-sm font-semibold text-primary-ink hover:underline"
          >
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
        <pre className="mt-2 overflow-x-auto rounded-2xl border border-border bg-card p-4 text-xs text-foreground/80 whitespace-pre-wrap break-all">
          {snippet}
        </pre>
        <p className="mt-2 text-xs text-muted leading-relaxed">
          Keep the text link under the iframe so readers (and search engines)
          get a real backlink to GlowGuide.
        </p>
      </div>

      <div>
        <p className="text-sm font-semibold text-foreground">Live preview</p>
        <div className="mt-3 rounded-2xl border border-border bg-card p-3 overflow-hidden">
          <iframe
            src={toolPath}
            title={toolTitle}
            width={size.width}
            height={size.height}
            className="mx-auto block max-w-full rounded-2xl border-0"
            loading="lazy"
          />
          <p className="mt-2 text-sm text-foreground/80">
            <a
              href={creditHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-primary-ink hover:underline"
            >
              {creditLabel}
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
