"use client";

import {
  AFFILIATE_REL,
  canadaOptionForAmazonUrl,
} from "@/lib/affiliate";
import { trackAffiliateClick } from "@/lib/trackAffiliateClick";
import type { GuideShopProduct } from "@/data/guides";
import { usePathname } from "next/navigation";

function retailerLabel(url: string): string {
  if (url.includes("amazon.ca")) return "Shop on Amazon.ca";
  if (url.includes("amazon.com") || url.includes("amazon.")) return "Shop on Amazon";
  if (url.includes("anrdoezrs.net") || url.includes("paulaschoice.com")) {
    return "Shop Paula's Choice";
  }
  if (url.includes("awinmid=64616") || url.includes("glowrecipe.com")) {
    return "Shop Glow Recipe";
  }
  if (url.includes("awinmid=94039") || url.includes("misshaus.com")) {
    return "Shop MISSHA";
  }
  if (url.includes("mid=45197") || url.includes("supergoop.com")) {
    return "Shop Supergoop";
  }
  if (url.includes("dermstore.com") || url.includes("mid=53945")) {
    return "Search Dermstore";
  }
  if (url.includes("tula.com")) return "Shop TULA";
  return "Shop now";
}

interface ShopThisRoutineProps {
  products: GuideShopProduct[];
  /** Optional heading override. */
  title?: string;
}

export default function ShopThisRoutine({
  products,
  title = "Shop this routine",
}: ShopThisRoutineProps) {
  const pathname = usePathname() ?? "";
  if (!products.length) return null;

  const shown = products.slice(0, 5);

  return (
    <aside
      className="mt-8 rounded-2xl border border-border bg-card p-5 sm:p-6"
      aria-label={title}
    >
      <h2 className="text-lg font-bold text-foreground">{title}</h2>
      <p className="mt-1 text-sm text-muted">
        Editor picks from this guide. Affiliate links may earn us a commission;
        you pay the same price.
      </p>
      <ul className="mt-4 flex flex-col divide-y divide-border">
        {shown.map((product) => {
          const canadaOption =
            product.canadaAffiliateUrl
              ? {
                  label: retailerLabel(product.canadaAffiliateUrl),
                  url: product.canadaAffiliateUrl,
                }
              : canadaOptionForAmazonUrl(product.affiliateUrl);
          return (
          <li
            key={`${product.brand}-${product.name}`}
            className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
          >
            <div className="min-w-0">
              <p className="text-xs font-semibold uppercase tracking-wider text-primary-ink">
                {product.category}
              </p>
              <p className="font-semibold text-foreground truncate">
                {product.brand} {product.name}
              </p>
              <p className="text-sm text-muted leading-snug">{product.reason}</p>
            </div>
            <div className="shrink-0 flex flex-col sm:items-end gap-2">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                className="inline-flex items-center justify-center px-4 py-2 rounded-xl bg-foreground text-white text-sm font-semibold hover:opacity-90 transition-opacity"
                onClick={() =>
                  trackAffiliateClick({
                    url: product.affiliateUrl,
                    page: pathname,
                    placement: "shop_box",
                  })
                }
              >
                {retailerLabel(product.affiliateUrl)}
              </a>
              {canadaOption && canadaOption.url !== product.affiliateUrl && (
                <a
                  href={canadaOption.url}
                  target="_blank"
                  rel={AFFILIATE_REL}
                  className="inline-flex items-center justify-center px-4 py-2 rounded-xl border border-border text-sm font-semibold text-primary-ink hover:border-primary/40 transition-colors"
                  onClick={() =>
                    trackAffiliateClick({
                      url: canadaOption.url,
                      page: pathname,
                      placement: "shop_box_canada",
                    })
                  }
                >
                  {canadaOption.label.startsWith("Shop")
                    ? canadaOption.label
                    : `Canada: ${canadaOption.label}`}
                </a>
              )}
            </div>
          </li>
          );
        })}
      </ul>
    </aside>
  );
}
