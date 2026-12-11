import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  transpilePackages: ["three"],
  images: {
    unoptimized: false,
  },
  async rewrites() {
    return [
      {
        source: "/index",
        destination: "/overview",
      },
    ];
  },
};

export default nextConfig;
