import type { NextConfig } from "next";
const config: NextConfig = {
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
  output: "export",
  trailingSlash: true,
  devIndicators: false,
  images: { unoptimized: true },
  experimental: { cpus: 4, globalNotFound: true },
};
export default config;
