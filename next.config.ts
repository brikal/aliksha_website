import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  // NOTE: For static export (cPanel hosting), uncomment the line below
  // and remove or comment out the API routes in app/api/
  // output: 'export',
  trailingSlash: true,
  images: {
    unoptimized: true,
    remotePatterns: [
      { protocol: 'https', hostname: 'cdn.sanity.io' },
    ],
  },
}

export default nextConfig
