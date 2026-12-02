import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { web3FormsConfigScript } from './web3forms-config.mjs';
import { pages, renderPage, sitemap } from './site-pages.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
const source = await readFile('index.html', 'utf8');
await writeFile('dist/index.html', renderPage(source, ''));
for (const route of Object.keys(pages)) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, renderPage(source, route));
}
await writeFile('dist/sitemap.xml', sitemap());
await writeFile('dist/robots.txt', 'User-agent: Googlebot\nAllow: /\n\nUser-agent: Googlebot-Image\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://evloid.com/sitemap.xml\n');
await cp('manifest.webmanifest', 'dist/manifest.webmanifest');
await cp('static/img/favicon.ico', 'dist/favicon.ico');
// Retain editable source artwork locally but do not publish retired brand assets.
const retiredAssets = /(?:pseudocode|pallindrome|palindrome)/i;
await cp('static', 'dist/static', { recursive: true, filter: (source) => !source.includes('/ts/') && !source.endsWith('/ts') && !retiredAssets.test(source) });
await writeFile('dist/static/js/web3forms-config.js', web3FormsConfigScript());
