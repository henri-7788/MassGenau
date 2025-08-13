/** @type {import('next').NextConfig} */
const nextConfig = {
  // Performance Optimierungen
  compress: true,
  poweredByHeader: false,
  generateEtags: true,

  // Image Optimizations
  images: {
    formats: ['image/avif', 'image/webp'],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
    imageSizes: [16, 32, 48, 64, 96, 128, 256, 384],
  },

  // Headers für bessere Performance und Sicherheit
  async headers() {
    const isProd = process.env.NODE_ENV === 'production';
    const rules = [
      {
        source: '/(.*)',
        headers: [
          // Security Headers
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-XSS-Protection', value: '1; mode=block' },
          // Performance Hint
          { key: 'X-DNS-Prefetch-Control', value: 'on' }
        ]
      }
    ];

    if (isProd) {
      // In Production: sichere, lange Caches NUR für wirklich statische Assets
      rules.push(
        {
          // Nur Next.js statische Ausgaben, keine HMR-Dateien
          source: '/_next/static/(.*)',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
          ]
        },
        {
          // Public-Assets (Bilder/Icons/Fonts)
          source: '/(.*)\\.(png|jpg|jpeg|gif|svg|woff|woff2|ttf|eot|ico)$',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }
          ]
        },
        {
          // API: kurzer Cache nur in Produktion
          source: '/api/(.*)',
          headers: [
            { key: 'Cache-Control', value: 'public, max-age=300, s-maxage=300' }
          ]
        }
      );
    }

    return rules;
  },

  // Rewrites für SEO-freundliche URLs
  async rewrites() {
    return [
      {
        source: '/markdown-to-pdf',
        destination: '/'
      },
      {
        source: '/github-markdown-to-pdf',
        destination: '/'
      },
      {
        source: '/readme-to-pdf',
        destination: '/'
      },
      {
        source: '/documentation-to-pdf',
        destination: '/'
      },
      {
        source: '/free-markdown-converter',
        destination: '/'
      },
      {
        source: '/convert',
        destination: '/'
      }
    ];
  },

  // Webpack Optimierungen
  webpack: (config, { dev, isServer }) => {
    // Produktions-Optimierungen
    if (!dev && !isServer) {
      config.optimization = {
        ...config.optimization,
        moduleIds: 'deterministic',
        splitChunks: {
          chunks: 'all',
          cacheGroups: {
            default: {
              minChunks: 2,
              priority: -20,
              reuseExistingChunk: true
            },
            vendor: {
              test: /[\\/]node_modules[\\/]/,
              name: 'vendors',
              priority: -10,
              chunks: 'all'
            },
            common: {
              minChunks: 2,
              priority: -20,
              chunks: 'all',
              reuseExistingChunk: true
            }
          }
        }
      };
    }

    return config;
  },

  // Experimentelle Features für bessere Performance
  experimental: {
    optimizePackageImports: ['lucide-react', '@headlessui/react']
  },

  // Turbopack Konfiguration (stabil in Next.js 15)
  turbopack: {
    rules: {
      '*.svg': {
        loaders: ['@svgr/webpack'],
        as: '*.js',
      },
    }
  },

  // Bundle Analyzer (nur in development)
  ...(process.env.ANALYZE === 'true' && {
    webpack: (config, { buildId, dev, isServer, defaultLoaders, webpack }) => {
      if (!dev && !isServer) {
        const { BundleAnalyzerPlugin } = require('webpack-bundle-analyzer');
        config.plugins.push(
          new BundleAnalyzerPlugin({
            analyzerMode: 'static',
            openAnalyzer: true,
            reportFilename: '../analyze/client.html'
          })
        );
      }
      return config;
    }
  })
};

export default nextConfig;