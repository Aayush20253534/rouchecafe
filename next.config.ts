import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/:path*", has: [{ type: "host", value: "rouchecafe\\.com" }], destination: "https://www.rouchecafe.com/:path*", permanent: true },
      {
        source: "/:path*",
        has: [{ type: "host", value: "rouchecafe-sigma\\.vercel\\.app" }],
        destination: "https://www.rouchecafe.com/:path*",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [{
      protocol: "https",
      hostname: "images.unsplash.com",
      pathname: "/**",
    }],
  },
};

export default nextConfig;
