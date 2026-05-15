import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // The origins prose used to live at /origins; it is now inlined below
      // the closing on the home page. Preserve any shared external links.
      { source: "/origins", destination: "/#origins", permanent: true },
    ];
  },
};

export default nextConfig;
