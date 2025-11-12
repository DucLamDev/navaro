/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'www.acumatica.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.acumatica.com',
      },
    ],
  },
}

module.exports = nextConfig
