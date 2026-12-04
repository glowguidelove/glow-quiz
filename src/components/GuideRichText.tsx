"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { AFFILIATE_REL } from "@/lib/affiliate";
import { trackAffiliateClick } from "@/lib/trackAffiliateClick";
import { usePathname } from "next/navigation";

/** Internal paths or absolute http(s) affiliate/PDP links. */
const LINK_RE = /\[([^\]]+)\]\((https?:\/\/[^)\s]+|\/[a-z0-9\-\/]*)\)/gi;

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
      nodes.push(
        <a
          key={`l-${key++}`}
          href={href}
          target="_blank"
          rel={AFFILIATE_REL}
          className="font-semibold text-primary-ink underline underline-offset-2"
          onClick={() => trackAffiliateClick({ url: href, page: pathname })}
        >
          {label}
        </a>,
      );
    } else {
      nodes.push(
        <Link
          key={`l-${key++}`}
          href={href}
          className="font-semibold text-primary-ink underline underline-offset-2"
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
