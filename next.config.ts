import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pages folded into others on 2026-10-29: Team into About, How it works into Services.
  async redirects() {
    return [
      { source: "/team", destination: "/about#team", permanent: true },
      { source: "/how-it-works", destination: "/services#how-it-works", permanent: true },
      // Commercial roofing was dropped from the site on 2026-10-29.
      { source: "/services/commercial-roof-repair", destination: "/services/roof-damage-repair", permanent: true },
      { source: "/services/commercial-roof-replacement", destination: "/services/roof-replacement", permanent: true },
      // Near-duplicate service pages merged into one page each on 2026-10-29.
      { source: "/services/residential-roof-replacement", destination: "/services/roof-replacement", permanent: true },
      { source: "/services/residential-roof-repair", destination: "/services/roof-damage-repair", permanent: true },
      { source: "/services/home-renovations", destination: "/services/remodeling", permanent: true },
      { source: "/services/painting", destination: "/services/general-contracting", permanent: true },
      // Old addresses from the previous site, redirected on 2026-12-01.
      { source: "/roofing-services/roof-repairs/roof-leak", destination: "/services/roof-damage-repair", permanent: true },
      { source: "/roofing-services/shingle-roofing", destination: "/services/shingle-roofing", permanent: true },
      { source: "/roofing-services/roof-repairs/storm-damage-repairs", destination: "/services/storm-damage-roof-repair", permanent: true },
      { source: "/service-page/roof-inspection", destination: "/services/roof-inspection", permanent: true },
      { source: "/book-online", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
