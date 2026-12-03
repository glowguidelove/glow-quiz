"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AFFILIATE_REL } from "@/lib/affiliate";
import { trackAffiliateClick } from "@/lib/trackAffiliateClick";
import type { ProductRecommendation } from "@/lib/ingredient-checker";

interface IngredientPairProductsProps {
  recommendations: ProductRecommendation[];
}

export default function IngredientPairProducts({
  recommendations,
}: IngredientPairProductsProps) {
  const pathname = usePathname() ?? "";

  if (recommendations.length === 0) return null;

  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-foreground">
        Products that fit this pair
      </h2>
      <p className="mt-2 text-sm text-muted">
        Affiliate links — you pay the same price. These are from our existing
        routines, not medical prescriptions.
      </p>
      <div className="mt-5 flex flex-col gap-4">
        {recommendations.map(({ product, routineId, routineTitle }) => (
          <div
            key={`${routineId}-${product.name}`}
            className="p-5 rounded-2xl bg-card border border-border"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-muted">
              {product.step} · from {routineTitle}
            </p>
            <h3 className="mt-2 font-bold text-foreground">{product.name}</h3>
            <p className="text-sm text-muted">
              {product.brand} · {product.price}
            </p>
            <p className="mt-3 text-sm text-foreground/80 leading-relaxed">
              {product.whyThisProduct}
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel={AFFILIATE_REL}
                onClick={() =>
                  trackAffiliateClick({
                    url: product.affiliateUrl,
                    page: pathname,
                  })
                }
                className="inline-flex items-center px-5 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-dark transition-colors"
              >
                Shop now
              </a>
              {product.amazonUrl &&
                !product.affiliateUrl.includes("amazon.com") &&
                !product.affiliateUrl.includes("amazon.ca") && (
                  <a
                    href={product.amazonUrl}
                    target="_blank"
                    rel={AFFILIATE_REL}
                    onClick={() =>
                      trackAffiliateClick({
                        url: product.amazonUrl!,
                        page: pathname,
                      })
                    }
                    className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
                  >
                    Also on Amazon
                  </a>
                )}
              <Link
                href={`/routines/${routineId}`}
                className="inline-flex items-center px-5 py-2.5 rounded-xl border border-border text-sm font-semibold text-foreground hover:border-primary/40 transition-colors"
              >
                See full routine
              </Link>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
