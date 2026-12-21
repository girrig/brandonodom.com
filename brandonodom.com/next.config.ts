import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Packs everything the server needs to run into .next/standalone
  output: "standalone",
  serverExternalPackages: ["puppeteer"],
  // Both settings stop `yarn dev` from generating AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
