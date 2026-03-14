/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://aliksha.in',
    generateRobotsTxt: true,
    sitemapSize: 5000,
    changefreq: 'weekly',
    priority: 0.7,
    transform: async (config, path) => {
        const priorityMap = {
            '/': 1.0,
            '/categories': 0.9,
            '/categories/sarees': 0.8,
            '/categories/dresses': 0.8,
            '/categories/others': 0.8,
            '/contact': 0.7,
            '/blog': 0.7,
            '/about': 0.6,
            '/factory-tour': 0.6,
            '/wholesale': 0.7,
            '/inquiry': 0.7,
            '/certifications': 0.5,
        }

        return {
            loc: path,
            changefreq: config.changefreq,
            priority: priorityMap[path] || 0.6,
            lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
        }
    },
}
