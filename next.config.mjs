/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["framer-motion"],
    // Force rebuild on every change
    isrMemoryCacheSize: 0,
  },
  webpack: (config, { isServer }) => {
    config.cache = false;
    return config;
  },
  staticPageGenerationTimeout: 120,
}

export default nextConfig
