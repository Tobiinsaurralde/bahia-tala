import type { NextConfig } from "next";

const githubPages = process.env.GITHUB_PAGES === "1";

const nextConfig: NextConfig = {
  /* config options here */
  ...(githubPages
    ? {
        output: "export" as const,
        distDir: ".next-pages",
        basePath: "/bahia-tala",
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {}),
  experimental: {
    agentUpgrade: "security",
  },
  cacheComponents: !githubPages,
  partialPrefetching: !githubPages,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
