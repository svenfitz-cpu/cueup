import { fileURLToPath } from "url";
import { dirname } from "path";

const projectRoot = dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  // Explizites Root-Verzeichnis: verhindert, dass Next bei mehreren Lockfiles
  // (cueup liegt lokal im Online-Ordner) das falsche Root erkennt.
  outputFileTracingRoot: projectRoot,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

export default nextConfig;
