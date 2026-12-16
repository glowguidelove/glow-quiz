"use client";

import { useState } from "react";
import type { GuideVideo } from "@/data/guide-videos";
import { videoObjectSchema } from "@/lib/schema";

type GuideVideoEmbedProps = {
  video: GuideVideo;
  /** Optional heading above the player */
  heading?: string;
  className?: string;
  /** When true, load the thumbnail eagerly (quiz LCP / above-the-fold). */
  priority?: boolean;
};

/**
 * Lightweight 9:16 Shorts embed with a click-to-play facade so the YouTube
 * iframe (and its scripts) do not load until the visitor opts in.
 */
export default function GuideVideoEmbed({
  video,
  heading = "Watch the Short",
  className = "",
  priority = false,
}: GuideVideoEmbedProps) {
  const [playing, setPlaying] = useState(false);
  const schema = videoObjectSchema(video);
  const thumbAlt = `YouTube thumbnail for “${video.title}” — GlowGuide Short`;

  return (
    <section
      className={`mt-10 ${className}`.trim()}
      aria-label={video.title}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <h2 className="text-2xl font-bold text-foreground">{heading}</h2>
      <p className="mt-2 text-sm text-muted">{video.title}</p>
      <div className="mt-5 mx-auto w-full max-w-[280px] sm:max-w-[320px]">
        <div className="relative aspect-[9/16] overflow-hidden rounded-2xl border border-border bg-foreground/5 shadow-sm">
          {playing ? (
            <iframe
              title={video.title}
              src={`${video.embedUrl}?autoplay=1&rel=0&modestbranding=1`}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading={priority ? "eager" : "lazy"}
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full border-0"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 h-full w-full cursor-pointer text-left"
              aria-label={`Play video: ${video.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element -- remote YT thumb; avoid next.config remotePatterns for a facade */}
              <img
                src={video.thumbnailUrl}
                alt={thumbAlt}
                width={480}
                height={360}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover"
              />
              <span
                className="absolute inset-0 bg-foreground/25 transition-colors group-hover:bg-foreground/35"
                aria-hidden
              />
              <span
                className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-card/95 text-primary-ink shadow-md transition-transform group-hover:scale-105"
                aria-hidden
              >
                <svg
                  viewBox="0 0 24 24"
                  className="ml-0.5 h-7 w-7 fill-current"
                  aria-hidden
                >
                  <path d="M8 5.14v13.72L19 12 8 5.14z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      </div>
      <p className="mt-3 text-center text-xs text-muted">
        <a
          href={video.contentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-primary-ink underline-offset-2 hover:underline"
        >
          Watch on YouTube
        </a>
      </p>
    </section>
  );
}
