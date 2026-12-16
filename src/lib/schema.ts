import { siteOrigin } from "@/lib/site";

export type JsonLd = Record<string, unknown>;

export type FaqEntry = { question: string; answer: string };

export type BreadcrumbItem = { name: string; path: string };

export type ItemListEntry = { name: string; url: string };

const SITE = () => siteOrigin();

/** Absolute URL for a site path. */
export function absoluteUrl(path: string): string {
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  const base = SITE();
  return path.startsWith("/") ? `${base}${path}` : `${base}/${path}`;
}

export function organizationSchema(): JsonLd {
  const site = SITE();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GlowGuide",
    url: site,
    logo: absoluteUrl("/brand/glowguide-avatar-1024.png"),
    description:
      "Free personalized skincare routine recommendations matched to your skin type, concerns, and budget.",
    sameAs: [
      "https://www.pinterest.com/glowguidelove/",
      "https://www.youtube.com/@GlowGuideLove",
      "https://x.com/GlowGuideLove",
      "https://bsky.app/profile/glowguide.bsky.social",
      "https://medium.com/@glowguide",
      "https://www.tumblr.com/glowguidelove",
      "https://www.instagram.com/glowguidelove/",
    ],
  };
}

export function websiteSchema(): JsonLd {
  const site = SITE();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "GlowGuide",
    url: site,
    publisher: {
      "@type": "Organization",
      name: "GlowGuide",
      url: site,
      logo: absoluteUrl("/brand/glowguide-avatar-1024.png"),
    },
    potentialAction: {
      "@type": "SearchAction",
      target: `${site}/guides`,
      "query-input": "required name=search_term_string",
    },
  };
}

export type ArticleCitation = {
  title: string;
  url: string;
  publisher?: string;
};

export function articleSchema(params: {
  headline: string;
  description: string;
  path: string;
  imagePath: string;
  datePublished?: string;
  dateModified?: string;
  /** Maps to schema.org citation (ScholarlyArticle when the URL is a paper). */
  citations?: ArticleCitation[];
}): JsonLd {
  const site = SITE();
  const url = absoluteUrl(params.path);
  const image = absoluteUrl(params.imagePath);
  const org = {
    "@type": "Organization",
    name: "GlowGuide",
    url: site,
    logo: absoluteUrl("/brand/glowguide-avatar-1024.png"),
  };

  const citationNodes = (params.citations ?? []).map((cite) => {
    const scholarly =
      /pubmed\.ncbi\.nlm\.nih\.gov|ncbi\.nlm\.nih\.gov\/pmc|pubmed\.ncbi/i.test(
        cite.url,
      );
    return {
      "@type": scholarly ? "ScholarlyArticle" : "CreativeWork",
      name: cite.title,
      url: cite.url,
      ...(cite.publisher ? { publisher: cite.publisher } : {}),
    };
  });

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: params.headline,
    description: params.description,
    image,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    author: org,
    publisher: org,
    ...(params.datePublished ? { datePublished: params.datePublished } : {}),
    ...(params.dateModified
      ? { dateModified: params.dateModified }
      : params.datePublished
        ? { dateModified: params.datePublished }
        : {}),
    ...(citationNodes.length ? { citation: citationNodes } : {}),
  };
}

export function breadcrumbListSchema(items: BreadcrumbItem[]): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/** FAQPage — only call when the same Q&A text is visible on the page. */
export function faqPageSchema(faqs: FaqEntry[]): JsonLd | null {
  if (!faqs.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function itemListSchema(params: {
  name: string;
  description?: string;
  items: ItemListEntry[];
}): JsonLd | null {
  if (!params.items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: params.name,
    ...(params.description ? { description: params.description } : {}),
    numberOfItems: params.items.length,
    itemListElement: params.items.map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      url: absoluteUrl(entry.url),
    })),
  };
}

/** WebApplication schema for free browser tools. */
export function webApplicationSchema(params: {
  name: string;
  description: string;
  path: string;
  applicationCategory?: string;
}): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: params.name,
    description: params.description,
    url: absoluteUrl(params.path),
    applicationCategory: params.applicationCategory ?? "HealthApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: {
      "@type": "Organization",
      name: "GlowGuide",
      url: SITE(),
    },
  };
}

/** VideoObject for embedded YouTube Shorts (visible player + matching metadata). */
export function videoObjectSchema(params: {
  title: string;
  description: string;
  thumbnailUrl: string;
  uploadDate: string;
  contentUrl: string;
  embedUrl: string;
}): JsonLd {
  const site = SITE();
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name: params.title,
    description: params.description,
    thumbnailUrl: params.thumbnailUrl,
    uploadDate: params.uploadDate,
    contentUrl: params.contentUrl,
    embedUrl: params.embedUrl,
    publisher: {
      "@type": "Organization",
      name: "GlowGuide",
      url: site,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/brand/glowguide-avatar-1024.png"),
      },
    },
  };
}

/** Serialize one or more JSON-LD graphs for a <script type="application/ld+json"> tag. */
export function stringifyJsonLd(nodes: Array<JsonLd | null | undefined>): string {
  const valid = nodes.filter((n): n is JsonLd => Boolean(n));
  if (valid.length === 0) return "[]";
  if (valid.length === 1) return JSON.stringify(valid[0]);
  return JSON.stringify(valid);
}
