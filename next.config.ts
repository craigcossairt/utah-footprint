import type { NextConfig } from "next";

// Existing deployments may still have DEMO_MODE=live and provider keys.
const live = process.env.ECOSWITCH_ENABLE_LIVE_APIS === "true" && process.env.DEMO_MODE === "live";

const nextConfig: NextConfig = {
  env: {
    ECOSWITCH_DATA_MODE: live ? "live" : "fixtures",
    ECOSWITCH_MAPS_BROWSER_KEY: live ? process.env.NEXT_PUBLIC_GOOGLE_MAPS_BROWSER_KEY ?? "" : "",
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
