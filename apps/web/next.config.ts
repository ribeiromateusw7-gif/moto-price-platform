import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: process.env.MOTO_PRICE_STATIC_EXPORT === "1" ? "export" : "standalone",
  allowedDevOrigins: ["8328-i93839bw5qdb8h5xrykoj-baa39be1.us3.manus.computer"],
};

export default nextConfig;
