import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizePackageImports: ['gsap', 'react-katex', 'canvas-confetti'],
  },
  compiler: {
    removeConsole: process.env.NODE_ENV === 'production' ? { exclude: ['error', 'warn'] } : false,
  },
  async redirects() {
    return [
      {
        source: '/utility-tools/converter-tools/reels-downloader',
        destination: '/utility-tools',
        statusCode: 301,
      },
      {
        source: '/utility-tools/converter-tools/tiktok-downloader',
        destination: '/utility-tools',
        statusCode: 301,
      },
      {
        source: '/utility-tools/rgb-to-pantone-converter',
        destination: '/utility-tools/converter-tools/rgb-to-pantone-converter',
        statusCode: 301,
      },
    ];
  },
};

export default nextConfig;
