import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // the CV's old addresses, already shared in places
  redirects: () =>
    ["/assets/resume_fft.pdf", "/cv"].map((source) => ({
      source,
      destination: "/assets/Fethi-Firat-Tulu-CV.pdf",
      permanent: true,
    })),
  images: {
    // Spotify album covers
    remotePatterns: [{ protocol: "https", hostname: "i.scdn.co" }],
  },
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
