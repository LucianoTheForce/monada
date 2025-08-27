/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [],
  },
  // Optimize for video loading
  experimental: {
    optimizeCss: true,
  },
  // Enable static export for Vercel
  output: 'standalone',
}

module.exports = nextConfig