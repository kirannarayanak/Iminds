/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      'localhost',
      'iminds-storage.s3.amazonaws.com',
      'your-account-id.r2.cloudflarestorage.com',
      'image.mux.com',
    ],
  },
  env: {
    CUSTOM_KEY: process.env.CUSTOM_KEY,
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: '/admin',
        destination: '/admin/dashboard',
        permanent: false,
      },
      {
        source: '/teacher',
        destination: '/teacher/dashboard',
        permanent: false,
      },
      {
        source: '/student',
        destination: '/student/dashboard',
        permanent: false,
      },
    ];
  },
};

module.exports = nextConfig;
