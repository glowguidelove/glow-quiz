import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MetaPixel from "@/components/MetaPixel";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import CookieConsent from "@/components/CookieConsent";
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

export const metadata: Metadata = {
  title: "GlowGuide — Find Your Perfect Skincare Routine",
  description:
    "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget. Free, science-backed recommendations.",
  metadataBase: new URL(siteOrigin()),
  openGraph: {
    title: "GlowGuide — Find Your Perfect Skincare Routine",
    description:
      "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget.",
    type: "website",
    siteName: "GlowGuide",
  },
  twitter: {
    card: "summary_large_image",
    title: "GlowGuide — Find Your Perfect Skincare Routine",
    description:
      "Take our 60-second skin quiz and get a personalized skincare routine matched to your skin type, concerns, and budget.",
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
        <UtmCapture />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
