/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://spandanclinic.com',
  generateRobotsText: true,
  changefreq: 'weekly',
  priority: 0.8,
  sitemapSize: 5000,
  generateIndexSitemap: false,
  exclude: [
    '/admin',
    '/admin/*',
    '/api/*',
    '/server-sitemap.xml',
  ],
  additionalPaths: async (config) => {
    return [
      await config.transform(config, '/services/packages'),
      await config.transform(config, '/services/tests'),
      await config.transform(config, '/resources/gallery'),
      await config.transform(config, '/resources/blog'),
    ]
  },
  robotsTxtOptions: {
    policies: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/admin',
          '/api',
          '/_next',
          '/server-sitemap.xml',
        ],
      },
    ],
    additionalSitemaps: [
      'https://spandanclinic.com/sitemap.xml',
    ],
  },
  transform: async (config, path) => {
    // Custom priority and changefreq based on path
    let priority = config.priority
    let changefreq = config.changefreq
    
    if (path === '/') {
      priority = 1.0
      changefreq = 'daily'
    } else if (path.includes('/services')) {
      priority = 0.9
      changefreq = 'weekly'
    } else if (path.includes('/resources')) {
      priority = 0.7
      changefreq = 'monthly'
    }

    return {
      loc: path,
      changefreq,
      priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    }
  },
}
