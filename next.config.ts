import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
