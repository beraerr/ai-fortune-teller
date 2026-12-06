/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone output: a self-contained server bundle for the VPS (node .next/standalone/server.js).
  output: 'standalone',
  images: { unoptimized: true },
  async redirects() {
    return [
      { source: '/tarot', destination: '/wrozby', permanent: true },
      { source: '/darmowe-wrozby', destination: '/wrozby', permanent: true },
    ];
  },
};

module.exports = nextConfig;
