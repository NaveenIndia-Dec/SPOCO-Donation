/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: [
      'localhost',
      'spoco.org',
      process.env.NEXT_PUBLIC_DOMAIN || 'yourdomain.com',
      `api.${process.env.NEXT_PUBLIC_DOMAIN || 'yourdomain.com'}`
    ].filter(Boolean),
    unoptimized: true,
  },
  env: {
    NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL || (process.env.NODE_ENV === 'production' 
      ? 'https://api.yourdomain.com/api' 
      : 'http://localhost:8000/api'),
    NEXT_PUBLIC_GA_ID: process.env.NEXT_PUBLIC_GA_ID || 'G-BM1SM01P9W',
    NEXT_PUBLIC_FACEBOOK_PIXEL_ID: process.env.NEXT_PUBLIC_FACEBOOK_PIXEL_ID || '1549451036251789',
    NEXT_PUBLIC_WHATSAPP_NUMBER: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+919370374550',
  },
  // Production optimizations - temporarily disabled for memory-constrained builds
  // compress: true, // Disabled to reduce memory usage
  poweredByHeader: false,
  generateEtags: true,
  
  // Optimize build memory usage - disabled to reduce memory pressure
  // swcMinify: true, // Commented out to reduce memory usage during build
  
  // Disable source maps to save memory
  productionBrowserSourceMaps: false,
  
  // Handle PayU redirects - allow forwarded headers from PayU
  async headers() {
    return [
      {
        source: '/donation/:path*',
        headers: [
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
        ],
      },
    ]
  },
  
  // Configure to handle PayU redirects properly
  // PayU redirects users back with origin header from secure.payu.in
  // but x-forwarded-host is donate.spoco.org
  // Next.js needs to trust the forwarded headers from Nginx proxy
  experimental: {
    serverActions: {
      bodySizeLimit: '2mb',
      // Allow server actions from PayU redirects
      allowedOrigins: [
        'donate.spoco.org',
        'secure.payu.in',
        'test.payu.in',
        'https://donate.spoco.org',
        'https://secure.payu.in',
        'https://test.payu.in',
        'localhost:3002',
      ],
    },
  },
  
  // Trust proxy headers (Nginx forwards requests)
  // This helps Next.js understand the real origin when behind a proxy
  // Note: This might need to be set via Nginx headers too
}

module.exports = nextConfig



