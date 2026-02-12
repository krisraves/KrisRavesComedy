/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.STATIC_EXPORT === 'true' ? 'export' : undefined,
  images: {
    unoptimized: process.env.STATIC_EXPORT === 'true'
  },
  experimental: {
    typedRoutes: true
  }
};

export default nextConfig;
