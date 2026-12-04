// RSS feed of lessons, newest first, so readers hear about new ones.
import type { APIRoute } from 'astro';

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = ({ site, url }) => {
  const origin = site ?? url;
  const home = new URL(import.meta.env.BASE_URL.replace(/\/?$/, '/'), origin).href;
  const lessons = Object.values(import.meta.glob('./lessons/*.mdx', { eager: true })) as any[];
  const items = lessons
    .sort((a, b) => b.url.localeCompare(a.url))
    .map(({ url: path, frontmatter: { title, description, published } }) => {
      const link = new URL(`${path}/`, origin).href;
      return `    <item>
      <title>${escape(title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${escape(description)}</description>
      <pubDate>${new Date(published).toUTCString()}</pubDate>
    </item>`;
    })
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>LLMs for the Rest of Us</title>
    <link>${home}</link>
    <description>Interactive lessons on how LLMs work, for builders with no ML background. A new item for every new lesson.</description>
    <language>en</language>
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
