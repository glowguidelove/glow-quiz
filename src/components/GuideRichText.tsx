import Link from "next/link";
import type { ReactNode } from "react";

const LINK_RE = /\[([^\]]+)\]\((\/[a-z0-9\-\/]*)\)/gi;

/**
 * Renders guide prose with optional markdown-style internal links:
 * `[anchor text](/guides/some-slug)`
 */
export default function GuideRichText({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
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
    nodes.push(
      <Link
        key={`l-${key++}`}
        href={href}
        className="font-semibold text-primary hover:underline"
      >
        {label}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <p className={className}>{nodes.length > 0 ? nodes : text}</p>;
}
