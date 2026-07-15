/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' },
      // Add the CMS/asset host here once one is chosen (see README > CMS integration).
    ],
  },
  async headers() {
    return [
      {
        // Smart Property Widget loads its own assets from this origin — do not
        // add a restrictive CSP here without allow-listing smartpropertywidget.com.
        source: '/:path*',
        headers: [{ key: 'X-Content-Type-Options', value: 'nosniff' }],
      },
    ];
  },
};

export default nextConfig;
