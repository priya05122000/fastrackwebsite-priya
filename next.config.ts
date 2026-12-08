import type { NextConfig } from "next";

// Images uploaded in the admin panel are served by the API, so its host must be allowed.
const apiUrl = new URL(process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4001");

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: false,

  // `dev` uses Turbopack by default; the `webpack()` override below only
  // applies to the production build (`next build --webpack`). This empty
  // block tells Turbopack that's intentional so it doesn't warn/error.
  turbopack: {},

  experimental: {
    // Inlines generated CSS into <style> tags instead of render-blocking
    // <link> tags. Recommended for atomic CSS (Tailwind) — production only.
    inlineCss: true,
  },

  images: {
    // WebP only: AVIF is far more CPU-expensive to encode on a self-hosted
    // optimizer for a marginal size win.
    formats: ["image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1440, 1600, 1920],
    imageSizes: [64, 96, 128, 256, 384],
    qualities: [60, 70, 75, 80, 90],
    minimumCacheTTL: 31536000,
    unoptimized: process.env.NODE_ENV === "development",
    remotePatterns: [
      {
        protocol: apiUrl.protocol.replace(":", "") as "http" | "https",
        hostname: apiUrl.hostname,
        port: apiUrl.port,
        pathname: "/uploads/**",
      },
    ],
  },

  webpack(config, { isServer }) {
    // Stop webpack's default/defaultVendors cache groups hoisting lazily
    // loaded libraries (e.g. embla-carousel) into chunks every route loads.
    if (!isServer && config.optimization?.splitChunks) {
      config.optimization.splitChunks.cacheGroups = {
        ...config.optimization.splitChunks.cacheGroups,
        default: false,
        defaultVendors: false,
      };
    }
    return config;
  },

  // The project list lives on the About page; only single projects have pages.
  async redirects() {
    return [{ source: "/projects", destination: "/about-us#projects", permanent: true }];
  },

  async headers() {
    return [
      {
        source: "/llms.txt",
        headers: [{ key: "Content-Type", value: "text/plain; charset=utf-8" }],
      },
      {
        source: "/(.*)",
        headers: [
          { key: "X-Robots-Tag", value: "index, follow" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains; preload" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
        ],
      },
      {
        // Fonts are preloaded on every page; they are never pages themselves.
        source: "/_next/static/media/:file*(woff2|woff|otf|ttf)",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
    ];
  },
};

export default nextConfig;
