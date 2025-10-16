import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  
  /* config options here */
  images:  {
    unoptimized: true, // ⛔ disables Next.js image optimization + caching
  },
};

export default nextConfig;
