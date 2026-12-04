"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import {
  COOKIE_CONSENT_ACCEPT_EVENT,
  COOKIE_CONSENT_STORAGE_KEY,
} from "@/lib/cookie-consent";
import { META_PIXEL_ID } from "@/lib/pixel";

function hasAcceptedConsent(): boolean {
  try {
    return localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY) === "accepted";
  } catch {
    return false;
  }
}

/**
 * Loads the Meta Pixel only after cookie consent, with lazyOnload so it
 * stays off the critical path for LCP.
 */
export default function MetaPixel() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (hasAcceptedConsent()) {
      queueMicrotask(() => setEnabled(true));
    }
    const onAccept = () => setEnabled(true);
    document.addEventListener(COOKIE_CONSENT_ACCEPT_EVENT, onAccept);
    return () => document.removeEventListener(COOKIE_CONSENT_ACCEPT_EVENT, onAccept);
  }, []);

  if (!META_PIXEL_ID || !enabled) return null;

  return (
    <>
      <Script id="meta-pixel" strategy="lazyOnload">
        {`
          !function(f,b,e,v,n,t,s)
          {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
          n.callMethod.apply(n,arguments):n.queue.push(arguments)};
          if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
          n.queue=[];t=b.createElement(e);t.async=!0;
          t.src=v;s=b.getElementsByTagName(e)[0];
          s.parentNode.insertBefore(t,s)}(window, document,'script',
          'https://connect.facebook.net/en_US/fbevents.js');
          fbq('init', '${META_PIXEL_ID}');
          fbq('track', 'PageView');
        `}
      </Script>
      <noscript>
        {/* Tracking pixel fallback — 1x1, not next/image */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
