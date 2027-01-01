import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/about.html", destination: "/hakkimizda", permanent: true },
      { source: "/service.html", destination: "/calismalarimiz", permanent: true },
      { source: "/contact.html", destination: "/iletisim", permanent: true },
    ];
  },
};

export default nextConfig;
