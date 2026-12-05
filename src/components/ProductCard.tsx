"use client";

import {
  AFFILIATE_REL,
  canadaOptionForAmazonUrl,
} from "@/lib/affiliate";
import { trackCustomEvent } from "@/lib/pixel";
import type { Product } from "@/types";

interface ProductCardProps {
  product: Product;
  stepNumber: number;
  routineId: string;
}

function retailerFromUrl(url: string): string {
  if (url.includes("amazon.com") || url.includes("amazon.ca")) return "Amazon";
  if (url.includes("paulaschoice.com") || url.includes("anrdoezrs.net")) {
    return "Paula's Choice";
  }
  if (url.includes("glowrecipe.com") || url.includes("awinmid=64616")) {
    return "Glow Recipe";
  }
  if (url.includes("supergoop.com") || url.includes("mid=45197")) {
    return "Supergoop";
  }
  if (url.includes("misshaus.com") || url.includes("awinmid=94039")) {
    return "MISSHA";
  }
  if (url.includes("dermstore.com") || url.includes("mid=53945")) {
    return "Dermstore";
  }
  return "Direct";
}

export default function ProductCard({
  product,
  stepNumber,
  routineId,
}: ProductCardProps) {
  const trackMetaClick = (url: string) => {
    trackCustomEvent("ProductClick", {
      product_name: product.name,
      product_brand: product.brand,
      product_step: product.step,
      routine_id: routineId,
      product_price: product.price,
      retailer: retailerFromUrl(url),
    });
  };

  const stepColors: Record<string, string> = {
    Cleanser: "bg-sage-light text-sage",
    Treatment: "bg-primary-light text-primary-dark",
    Serum: "bg-accent-light text-accent",
    Essence: "bg-accent-light text-accent",
    Exfoliant: "bg-primary-light text-primary-dark",
    Moisturizer: "bg-sage-light text-sage",
    SPF: "bg-accent-light text-accent",
    "Eye Cream": "bg-primary-light text-primary-dark",
  };

  const colorClass = stepColors[product.step] ?? "bg-border text-muted";
  const primaryIsAmazon =
    product.affiliateUrl.includes("amazon.com") ||
    product.affiliateUrl.includes("amazon.ca");
  const showAmazonSecondary =
    Boolean(product.amazonUrl) &&
    !primaryIsAmazon &&
    product.amazonUrl !== product.affiliateUrl;
  const canadaFromPrimary = canadaOptionForAmazonUrl(product.affiliateUrl);
  const canadaFromSecondary = product.amazonUrl
    ? canadaOptionForAmazonUrl(product.amazonUrl)
    : null;
  const canadaOption = canadaFromPrimary ?? canadaFromSecondary;

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300 group">
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs font-bold text-muted/60 uppercase tracking-wider">
                Step {stepNumber}
              </span>
              <span
                className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${colorClass}`}
              >
                {product.step}
              </span>
            </div>
            <h3 className="font-bold text-lg text-foreground leading-snug">
              {product.name}
            </h3>
            <p className="text-sm text-muted mt-0.5">{product.brand}</p>
          </div>
          <span className="text-lg font-bold text-primary-ink flex-shrink-0">
            {product.price}
          </span>
        </div>

        <p className="mt-4 text-sm text-foreground/80 leading-relaxed">
          {product.whyThisProduct}
        </p>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={product.affiliateUrl}
            target="_blank"
            rel={AFFILIATE_REL}
            data-placement="product_card"
            data-product-name={product.name}
            onClick={() => trackMetaClick(product.affiliateUrl)}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors shadow-sm hover:shadow-md"
          >
            Shop Now
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
              />
            </svg>
          </a>
          {showAmazonSecondary && product.amazonUrl && (
            <a
              href={product.amazonUrl}
              target="_blank"
              rel={AFFILIATE_REL}
              data-placement="product_card_amazon"
              data-product-name={product.name}
              onClick={() => trackMetaClick(product.amazonUrl!)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-foreground border-2 border-border text-sm font-semibold hover:border-primary/40 transition-colors"
            >
              Also on Amazon
            </a>
          )}
          {canadaOption && (
            <a
              href={canadaOption.url}
              target="_blank"
              rel={AFFILIATE_REL}
              data-placement="product_card_canada"
              data-product-name={product.name}
              onClick={() => trackMetaClick(canadaOption.url)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-foreground border-2 border-border text-sm font-semibold hover:border-primary/40 transition-colors"
            >
              {canadaOption.label === "Amazon.ca"
                ? "Shop on Amazon.ca"
                : `Canada: ${canadaOption.label}`}
            </a>
          )}
          {product.dermstoreUrl && (
            <a
              href={product.dermstoreUrl}
              target="_blank"
              rel={AFFILIATE_REL}
              data-placement="product_card_dermstore"
              data-product-name={product.name}
              onClick={() => trackMetaClick(product.dermstoreUrl!)}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-primary-ink border-2 border-primary text-sm font-semibold hover:bg-primary/5 transition-colors"
            >
              Shop at Dermstore
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
