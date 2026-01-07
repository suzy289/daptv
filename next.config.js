/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['images.unsplash.com', 'pulseiptv.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'pulseiptv.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
}

module.exports = nextConfig

