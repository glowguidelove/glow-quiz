"use client";

import { usePathname } from "next/navigation";
import CookieConsent from "@/components/CookieConsent";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

/**
 * Full site chrome for normal pages. Bare shell for /embed/* tool iframes
 * (not the /embed marketing page).
 */
export default function SiteChrome({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "";
  const bareEmbed = /^\/embed\/.+/.test(pathname);

  if (bareEmbed) {
    return <div className="min-h-full bg-background">{children}</div>;
  }

  return (
    <>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <CookieConsent />
    </>
  );
}
