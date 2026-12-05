import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import AffiliateClickTracker from "@/components/AffiliateClickTracker";
import MetaPixel from "@/components/MetaPixel";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import SiteChrome from "@/components/SiteChrome";
import UtmCapture from "@/components/UtmCapture";
import { siteOrigin } from "@/lib/site";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE = siteOrigin();

export const metadata: Metadata = {
  title: "GlowGuide — Find Your Perfect Skincare Routine",
  description:
    "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget. Free, science-backed recommendations.",
  metadataBase: new URL(SITE),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", sizes: "512x512", type: "image/png" },
      { url: "/brand/glowguide-mark.svg", type: "image/svg+xml" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    title: "GlowGuide — Find Your Perfect Skincare Routine",
    description:
      "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget.",
    type: "website",
    siteName: "GlowGuide",
    images: [
      {
        url: `${SITE}/og-image.png`,
        width: 1200,
        height: 630,
        alt: "GlowGuide — Find Your Perfect Skincare Routine",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowGuide — Find Your Perfect Skincare Routine",
    description:
      "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget.",
    images: [`${SITE}/og-image.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <meta
          name="impact-site-verification"
          content="01e6a7b3-31c5-44ac-b588-f324eb5a0a55"
        />
        <meta name="fo-verify" content="276265ee-ef07-4b5f-865d-d5ba0d939741" />
        <meta name="p:domain_verify" content="83d4bc45c6dacb17385b5a2e73447436" />
        <link rel="dns-prefetch" href="https://www.paulaschoice.com" />
        <link rel="dns-prefetch" href="https://theordinary.com" />
        <link rel="dns-prefetch" href="https://www.tula.com" />
        <link rel="dns-prefetch" href="https://eltamd.com" />
      </head>
      <body className="min-h-full flex flex-col">
        <MetaPixel />
        <GoogleAnalytics />
        <AffiliateClickTracker />
        <UtmCapture />
        <SiteChrome>{children}</SiteChrome>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
