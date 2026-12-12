import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["puppeteer"],
  // Both settings stop `yarn dev` from generating AGENTS.md
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
