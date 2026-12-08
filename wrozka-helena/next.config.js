/** @type {import('next').NextConfig} */
const nextConfig = {
  // Standalone output: a self-contained server bundle for the VPS (node .next/standalone/server.js).
  output: 'standalone',
  images: { unoptimized: true },
  // Native module: keep it out of the server bundle.
  serverExternalPackages: ['better-sqlite3'],
  async redirects() {
    return [
      { source: '/tarot', destination: '/wrozby', permanent: true },
      { source: '/darmowe-wrozby', destination: '/wrozby', permanent: true },
      { source: '/dziekujemy', destination: '/', permanent: false },
    ];
  },
};

module.exports = nextConfig;
