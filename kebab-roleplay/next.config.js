/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'cdn.discordapp.com',
      },
      {
        protocol: 'https',
        hostname: '*.tebex.io',
      },
    ],
  },
  env: {
    NEXT_PUBLIC_SERVER_IP: process.env.NEXT_PUBLIC_SERVER_IP || 'connect.kebabroleplay.com:30120',
    NEXT_PUBLIC_DISCORD_CLIENT_ID: process.env.NEXT_PUBLIC_DISCORD_CLIENT_ID || '',
    NEXT_PUBLIC_TEBEX_SECRET: process.env.NEXT_PUBLIC_TEBEX_SECRET || '',
  },
}

module.exports = nextConfig
