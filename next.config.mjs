import { PHASE_DEVELOPMENT_SERVER } from "next/constants.js";

/** @type {(phase: string) => import('next').NextConfig} */
const nextConfig = (phase) => ({
  // Keep dev server artifacts isolated from production `next build` output
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",

  // 10. Do not expose source maps in production
  productionBrowserSourceMaps: false,

  // 12. Strip console logs from client bundles in production
  compiler: {
    removeConsole:
      process.env.NODE_ENV === "production"
        ? {
            exclude: ["error"], // preserve critical runtime error tracking while dropping logs & debug statements
          }
        : false,
  },

  // Security and SEO headers
  poweredByHeader: false,
});

export default nextConfig;
