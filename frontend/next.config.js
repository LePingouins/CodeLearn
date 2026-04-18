/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",

  // Proxy /api/* to the Express backend.
  // In Docker Compose, BACKEND_URL=http://backend:4000.
  // In local dev (no Nginx), set BACKEND_URL=http://localhost:4000 in
  // frontend/.env.local so that Next.js dev server acts as the proxy.
  async rewrites() {
    const backendUrl = process.env.BACKEND_URL;
    if (!backendUrl) return [];
    return [
      {
        source: "/api/:path*",
        destination: `${backendUrl}/api/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
