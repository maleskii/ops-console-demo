import type { NextConfig } from "next";

// GITHUB_PAGES=1 gera uma versão estática (pasta out/) para hospedar no GitHub Pages,
// onde o site fica em um subcaminho. Sem a variável, o projeto roda normal (Vercel ou local).
const pages = process.env.GITHUB_PAGES === "1";
const repo = process.env.PAGES_REPO ?? "ops-console-demo";

const nextConfig: NextConfig = {
  ...(pages
    ? { output: "export" as const, basePath: `/${repo}`, trailingSlash: true, images: { unoptimized: true } }
    : { cacheComponents: true, partialPrefetching: true }),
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
