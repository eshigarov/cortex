import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.NEXT_BASE_PATH || "/cortex",
  images: { unoptimized: true },
};

export default nextConfig;
