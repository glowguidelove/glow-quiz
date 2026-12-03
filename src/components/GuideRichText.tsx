"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ReactNode } from "react";
import { AFFILIATE_REL } from "@/lib/affiliate";
import { usePathname } from "next/navigation";

/** Internal paths or absolute http(s) affiliate/PDP links. */
const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[a-z0-9\-\/]*)\)/gi;

function asinFromAmazonUrl(href: string): string | null {
  const match = href.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})/i);
  return match?.[1] ?? null;
}

/**
 * Renders guide prose with markdown-style links:
 * - Internal: `[anchor](/guides/slug)`
 * - External affiliate: `[shop on Amazon](https://www.amazon.com/dp/...)`
 */
export default function GuideRichText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  const pathname = usePathname() ?? "";
  const nodes: ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  const re = new RegExp(LINK_RE);
  let key = 0;

  while ((match = re.exec(text)) !== null) {
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }
    const label = match[1];
    const href = match[2];
    const external = href.startsWith("http");
    if (external) {
      const asin = asinFromAmazonUrl(href);
      nodes.push(
        <a
          key={`l-${key++}`}
          href={href}
          target="_blank"
          rel={AFFILIATE_REL}
          className="font-semibold text-primary hover:underline"
          onClick={() => {
            if (asin) {
              track("affiliate_click", { asin, page: pathname });
            }
          }}
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(
        <Link
          key={`l-${key++}`}
          href={href}
          className="font-semibold text-primary hover:underline"
        >
          {label}
        </Link>,
      );
    }
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <p className={className}>{nodes.length > 0 ? nodes : text}</p>;
}
