/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
  basePath: '/Recipe-Finder-WebApp',
  assetPrefix: '/Recipe-Finder-WebApp/',
  trailingSlash: true, // 👈 important for GitHub Pages routing
};

export default nextConfig;
