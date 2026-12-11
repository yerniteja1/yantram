import type { NextConfig } from "next";

const PORTFOLIO = "https://teja.yerni.online";

const nextConfig: NextConfig = {
  // yerni.online used to be the portfolio: keep its old links working
  redirects: async () =>
    ["/projects", "/experience", "/contact"].map((path) => ({
      source: `${path}/:rest*`,
      destination: `${PORTFOLIO}${path}/:rest*`,
      permanent: false,
    })),
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
    ],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
