import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";

/**
 * Changes whenever a bottle is redrawn. It goes into every picture's address, because browsers keep
 * pictures for a day and would go on showing the old ones.
 */
const artVersion = createHash("sha256")
  .update(["src/domain/bottle.ts", ...readdirSync("src/domain/bottles").sort().map((file) => `src/domain/bottles/${file}`)].map((file) => readFileSync(file, "utf8")).join("\n"))
  .digest("hex").slice(0, 8);

const securityHeaders = [
  // Browsers ignore this on http, so it does nothing on your own computer.
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  // Stops other sites from putting ours in a frame or sending its forms elsewhere.
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
];

const nextConfig: NextConfig = {
  env: { ART_VERSION: artVersion },
  // PGlite loads its own WebAssembly files, which bundling would break.
  serverExternalPackages: ["@electric-sql/pglite", "nodemailer"],
  poweredByHeader: false,
  agentRules: false,
  experimental: { agentUpgrade: false },
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  turbopack: {
    rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } },
  },
};

export default nextConfig;
