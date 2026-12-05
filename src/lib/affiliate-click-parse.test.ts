import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { extractAmazonAsin } from "./affiliate";
import {
  affiliateNetworkFromUrl,
  amazonStoreFromUrl,
  affiliateClickParamsFromUrl,
  isAffiliateUrl,
} from "./affiliate-click-parse";

describe("affiliate-click-parse", () => {
  it("extracts ASIN from /dp/ and slug/dp shapes", () => {
    assert.equal(
      extractAmazonAsin("https://www.amazon.com/dp/B002MSN3QQ?tag=glowguidelove-20"),
      "B002MSN3QQ",
    );
    assert.equal(
      extractAmazonAsin(
        "https://www.amazon.com/EltaMD-UV-Clear/dp/B002MSN3QQ?tag=glowguidelove-20",
      ),
      "B002MSN3QQ",
    );
  });

  it("builds full GA param bag for Amazon US", () => {
    const params = affiliateClickParamsFromUrl(
      "https://www.amazon.com/dp/B002MSN3QQ?tag=glowguidelove-20",
    );
    assert.equal(params.asin, "B002MSN3QQ");
    assert.equal(params.store, "amazon.com");
    assert.equal(params.network, "amazon");
    assert.equal(params.link_domain, "www.amazon.com");
    assert.equal(params.product_id, "B002MSN3QQ");
  });

  it("detects CA store and partner networks", () => {
    assert.equal(
      amazonStoreFromUrl("https://www.amazon.ca/dp/B09NM9TFF2?tag=glowguidelo0a-20"),
      "amazon.ca",
    );
    assert.equal(
      affiliateNetworkFromUrl(
        "https://www.awin1.com/cread.php?awinmid=64616&awinaffid=2849591&ued=x",
      ),
      "awin",
    );
    assert.equal(
      affiliateNetworkFromUrl(
        "https://click.linksynergy.com/deeplink?id=YEI5p3yFVoE&mid=53945&murl=https%3A%2F%2Fwww.dermstore.com%2Fx",
      ),
      "dermstore",
    );
  });

  it("classifies affiliate vs non-affiliate URLs", () => {
    assert.equal(
      isAffiliateUrl("https://www.amazon.com/dp/B002MSN3QQ?tag=glowguidelove-20"),
      true,
    );
    assert.equal(isAffiliateUrl("/guides/best-tinted-sunscreen"), false);
    assert.equal(
      isAffiliateUrl("https://pinterest.com/pin/create/button/?url=x"),
      false,
    );
  });
});
