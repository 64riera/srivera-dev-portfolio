import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  images: {
    formats: ["image/avif", "image/webp"],
    // Project screenshots managed from Notion get rehosted to Vercel Blob
    // (see src/lib/notion/images.ts) so their URLs never expire; this lets
    // next/image optimize them.
    remotePatterns: [{ protocol: "https", hostname: "*.public.blob.vercel-storage.com" }],
  },
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
