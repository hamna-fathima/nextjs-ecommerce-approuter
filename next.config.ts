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

};

// export default nextConfig;  // or module.exports = nextConfig; depending on your file setup
// import type { NextConfig } from "next";

// const nextConfig: NextConfig = {
//   images: {
//     remotePatterns: [
//       {
//         protocol: "https",
//         hostname: "fakestoreapi.com",
//         port: "",
//         pathname: "/img/**", // existing pattern
//       },
//       {
//         protocol: "https",
//         hostname: "ps.w.org",
//         port: "",
//         pathname: "/**", // ✅ allow all paths from ps.w.org
//       },
//     ],
//   },
// };

// export default nextConfig;
