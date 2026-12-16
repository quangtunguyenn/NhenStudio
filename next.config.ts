import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Ảnh trong /public/img không có hash trong tên file -> cache 7 ngày, sau đó dùng bản cũ trong lúc tải lại ngầm.
  async headers() {
    return [
      {
        source: "/img/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }],
      },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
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
