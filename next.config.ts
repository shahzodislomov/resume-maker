import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    optimizePackageImports: ["html2canvas", "jspdf", "lucide-react"],
  },
};

export default nextConfig;
