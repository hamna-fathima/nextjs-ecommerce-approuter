import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "fakestoreapi.com",
        port: "",
        pathname: "/img/**",   // match the image path pattern
      },
    ],
  },
  // other config options here…
};

export default nextConfig;  // or module.exports = nextConfig; depending on your file setup
