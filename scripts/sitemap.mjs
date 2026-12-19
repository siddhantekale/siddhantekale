// Writes dist/sitemap.xml after the static build, from the same post list the site uses.
import { writeFileSync } from 'node:fs';
import { publishedPosts } from '../src/data/posts.js';

const SITE = 'https://www.siddhantekale.com';
const paths = ['/about', '/featured', '/writings', ...publishedPosts.map((p) => `/writings/${p.id}`)];
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join('\n')}
</urlset>
`;
writeFileSync('dist/sitemap.xml', xml);
console.log(`sitemap.xml: ${paths.length} urls`);
