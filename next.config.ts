import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    // Required for app/global-not-found.tsx (404 page with a dynamic [lang] root layout).
    globalNotFound: true,
  },
};

export default nextConfig;
