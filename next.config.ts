import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    // Vercel 이미지 최적화 한도 초과(402) 방지를 위한 원본 직접 제공
    unoptimized: true,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'osbmvrexgrlrdwswhrrg.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
