/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'imediaffglobal.com' }],
        destination: 'https://www.imediaffglobal.com/:path*',
        permanent: true,
      },
      {
        source: '/case-studies',
        destination: '/events',
        permanent: false,
      },
      {
        source: '/case-studies/:path*',
        destination: '/events',
        permanent: false,
      },
    ]
  },
}

export default nextConfig
