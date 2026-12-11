/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/litoral/brand/:path*',
        destination: '/brand/:path*',
      },
    ];
  },
};

export default nextConfig;
