import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  // Match the old WordPress URLs (/about-us/, /services/ ...) so existing search rankings carry over.
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
  },
  async redirects() {
    return [
      { source: "/book-an-appointment", destination: "/contact/#quote", permanent: true },
      { source: "/blogs", destination: "/", permanent: true },
      { source: "/hello-world", destination: "/", permanent: true },
      { source: "/the-importance-of-insurance-in-life", destination: "/", permanent: true },
      { source: "/learn-about-the-benefits-of-insurance", destination: "/", permanent: true },
      { source: "/the-importance-of-house-insurance", destination: "/", permanent: true },
      { source: "/services/:slug", destination: "/services/", permanent: true },
      { source: "/team/:slug", destination: "/about-us/", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
