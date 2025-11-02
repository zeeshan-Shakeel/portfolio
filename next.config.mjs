/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // ✅ required for static hosting like GitHub Pages
  images: { unoptimized: true }, // ✅ fixes image issues
  reactStrictMode: true,
  experimental: {
    optimizePackageImports: ["framer-motion"],
  },
  turbopack: {}, // ✅ explicitly use Turbopack (Next.js 16 default)
};

export default nextConfig;
