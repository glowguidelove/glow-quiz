import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep URLs slash-free so sitemap locs and canonicals match the 200 URL
  // (trailing-slash requests 308 to the non-slash form).
  trailingSlash: false,
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1280, 1920],
    imageSizes: [256, 384, 480, 640],
  },
  // Pin generator lives under scripts/pins — never bundle or trace it into the app.
  outputFileTracingExcludes: {
    "*": ["./scripts/pins/**/*", "./scripts/**/*"],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [
          {
            type: "host",
            value: "glowguide.love",
          },
        ],
        destination: "https://www.glowguide.love/:path*",
        permanent: true, // 308 redirect
      },
      // Near-duplicate gifts-for-him pages: keep the year-round guide.
      {
        source: "/guides/valentines-day-skincare-gifts-for-him",
        destination: "/guides/skincare-gifts-for-him",
        permanent: true,
      },
      // Thin near-duplicates consolidated Dec 16 (topic kept on the stronger page).
      {
        source: "/guides/sunscreen-for-acne-prone-skin",
        destination: "/guides/best-sunscreen-for-acne-prone-skin",
        permanent: true,
      },
      {
        source: "/guides/simple-skincare-routine-for-men-beginners",
        destination: "/guides/skincare-routine-for-men",
        permanent: true,
      },
      {
        source: "/guides/drugstore-skincare-routine",
        destination: "/guides/skincare-routine-under-50",
        permanent: true,
      },
      {
        source: "/guides/skin-after-a-flight",
        destination: "/guides/skincare-routine-for-travel",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
