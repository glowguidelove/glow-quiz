"use client";

import { useMemo, useState } from "react";
import ContentCardGrid, {
  type ContentCardItem,
} from "@/components/ContentCardGrid";

const CATEGORIES = [
  "All",
  "Best of 2026",
  "Gift guide",
  "Valentine's Day",
  "Worth it?",
  "Brand guide",
  "Body care",
  "Canada",
  "Budget",
  "By situation",
  "Sales",
  "Routine",
  "Ingredient",
  "Comparison",
  "Other",
] as const;

type Category = (typeof CATEGORIES)[number];

export type GuideIndexItem = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
};

function bucket(eyebrow: string): Category {
  if (eyebrow === "Best of 2026") return "Best of 2026";
  if (eyebrow === "Gift guide") return "Gift guide";
  if (eyebrow === "Valentine's Day") return "Valentine's Day";
  if (eyebrow === "Worth it?") return "Worth it?";
  if (eyebrow === "Brand guide") return "Brand guide";
  if (eyebrow === "Body care") return "Body care";
  if (eyebrow === "Canada") return "Canada";
  if (eyebrow === "Budget") return "Budget";
  if (eyebrow === "By situation") return "By situation";
  if (eyebrow === "Sales guide") return "Sales";
  const lower = eyebrow.toLowerCase();
  if (lower.includes("routine") || lower.includes("skin type")) return "Routine";
  if (
    lower.includes("ingredient") ||
    lower.includes("how to use") ||
    lower.includes("retinol") ||
    lower.includes("acid")
  ) {
    return "Ingredient";
  }
  if (lower.includes("vs") || lower.includes("comparison")) return "Comparison";
  return "Other";
}

export default function GuidesIndex({ guides }: { guides: GuideIndexItem[] }) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category>("All");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return guides.filter((guide) => {
      if (category !== "All" && bucket(guide.eyebrow) !== category) return false;
      if (!q) return true;
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.description.toLowerCase().includes(q) ||
        guide.eyebrow.toLowerCase().includes(q) ||
        guide.slug.includes(q.replace(/\s+/g, "-"))
      );
    });
  }, [guides, query, category]);

  const cards: ContentCardItem[] = filtered.map((guide) => ({
    href: `/guides/${guide.slug}`,
    title: guide.title,
    description: guide.description,
    eyebrow: guide.eyebrow,
    imageSrc: `/pins/${guide.slug}.png`,
  }));

  return (
    <div className="mt-12">
      <div className="flex flex-col gap-4">
        <label className="block">
          <span className="sr-only">Search guides</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search guides…"
            className="w-full px-4 py-3 rounded-xl border border-border bg-card text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
            autoComplete="off"
          />
        </label>
        <div
          className="flex flex-wrap gap-2"
          role="group"
          aria-label="Filter by category"
        >
          {CATEGORIES.map((item) => {
            const active = category === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => setCategory(item)}
                aria-pressed={active}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium border transition-colors ${
                  active
                    ? "bg-primary text-white border-primary"
                    : "bg-card text-foreground border-border hover:border-primary/50"
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-4 text-sm text-muted">
        Showing {filtered.length} of {guides.length} guides
      </p>

      {cards.length > 0 ? (
        <ContentCardGrid items={cards} />
      ) : (
        <p className="mt-8 text-muted">No guides match that search.</p>
      )}
    </div>
  );
}
