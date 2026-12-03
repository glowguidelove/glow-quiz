import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep URLs slash-free so sitemap locs and canonicals match the 200 URL
  // (trailing-slash requests 308 to the non-slash form).
  trailingSlash: false,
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
    ];
  },
};

export default nextConfig;
