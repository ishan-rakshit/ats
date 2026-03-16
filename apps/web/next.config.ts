import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@ats/db", "@ats/types", "@ats/ui"],
};

export default nextConfig;
