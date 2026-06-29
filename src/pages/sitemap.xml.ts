import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const watches = await getCollection('watches');
  const base = site ? site.toString().replace(/\/$/, '') : 'https://luminate-horology.com';

  const staticPages = [
    { loc: `${base}/`, priority: '1.0', changefreq: 'monthly' },
    { loc: `${base}/collection`, priority: '0.9', changefreq: 'monthly' },
    { loc: `${base}/about`, priority: '0.7', changefreq: 'yearly' },
    { loc: `${base}/contact`, priority: '0.8', changefreq: 'yearly' },
  ];

  const watchPages = watches.map((watch) => ({
    loc: `${base}/collection/${watch.slug}`,
    priority: '0.8',
    changefreq: 'yearly',
  }));

  const allPages = [...staticPages, ...watchPages];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allPages
  .map(
    (page) => `  <url>
    <loc>${page.loc}</loc>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600',
    },
  });
};
