import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  // Pin the workspace root to this project. A stray package-lock.json in a
  // parent dir was making Next infer the wrong root (Turbopack is default in v16).
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
