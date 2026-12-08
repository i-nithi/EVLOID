import { createHash } from 'node:crypto';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { transform } from 'esbuild';
import { web3FormsConfigScript } from './web3forms-config.mjs';
import { chatConfigScript } from './chat-config.mjs';
import { pages, renderPage, sitemap } from './site-pages.mjs';

await rm('dist', { recursive: true, force: true });
await mkdir('dist', { recursive: true });
const source = await readFile('index.html', 'utf8');
// Serve one local stylesheet in production. The source files stay separate for
// maintainability, while the browser no longer blocks first render on 17 CSS
// requests.
const cssFiles = ['tokens.css', 'layout.css', 'sections.css', 'work.css', 'mobile.css', 'lab-exhibition.css', 'gambit.css', 'dsa.css', 'liquid-nav.css', 'promise-hero.css', 'team.css', 'sections-theme.css', 'morena.css', 'palette.css', 'connect-editorial.css', 'brand.css', 'pages.css'];
const cssBundle = (await Promise.all(cssFiles.map((file) => readFile(`static/css/${file}`, 'utf8')))).join('\n');
const { code: minifiedCss } = await transform(cssBundle, { loader: 'css', minify: true });
const cssHash = createHash('sha256').update(minifiedCss).digest('hex').slice(0, 8);
const cssFileName = `main-${cssHash}.css`;
const productionSource = source.replace(/(?:\s*<link rel="stylesheet" href="\/static\/css\/[^\"]+" \/>){1,}/, `\n  <link rel="stylesheet" href="/static/css/${cssFileName}" />`);
await writeFile('dist/index.html', renderPage(productionSource, ''));
for (const route of Object.keys(pages)) {
  await mkdir(`dist/${route}`, { recursive: true });
  await writeFile(`dist/${route}/index.html`, renderPage(productionSource, route));
}
await writeFile('dist/sitemap.xml', sitemap());
await writeFile('dist/robots.txt', 'User-agent: Googlebot\nAllow: /\n\nUser-agent: Googlebot-Image\nAllow: /\n\n# ChatGPT Search discovery. GPTBot remains separately opted out below.\nUser-agent: OAI-SearchBot\nAllow: /\n\n# GPTBot may be used for model training; do not allow it without owner approval.\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: https://evloid.com/sitemap.xml\n');
await writeFile('dist/llms.txt', `# EVLOID\n\n> EVLOID is a software engineering and digital innovation company in Coimbatore, Tamil Nadu, India. It builds premium websites, custom software, interactive digital experiences, AI integrations and intelligent business automation.\n\n## Official information\n\n- Website: https://evloid.com/\n- Services: https://evloid.com/services/\n- Selected work: https://evloid.com/projects/\n- Engineering experiments and open-source work: https://evloid.com/labs/\n- Team: https://evloid.com/team/\n- Contact: https://evloid.com/contact/\n\n## Core services\n\n- Custom software development, full-stack applications, Android applications and business systems\n- AI integrations, AI workflow automation and intelligent business automation\n- Premium website development, UI/UX engineering and interactive digital experiences\n\n## Selected public work\n\n- Campion: educational institution website redesign\n- Rajamanickam Chit Fund: private financial-management application\n- Yogesh Kumar: scientific portfolio and personal-branding website\n- KaiForge: table-tennis performance-tracking product\n\nEVLOID's official slogan is: Beyond Ordinary.\n`);
const llmsPath = 'dist/llms.txt';
const llmsLinks = new Map([
  ['- Website: https://evloid.com/', '- [Website](https://evloid.com/)'],
  ['- Services: https://evloid.com/services/', '- [Services](https://evloid.com/services/)'],
  ['- Selected work: https://evloid.com/projects/', '- [Selected work](https://evloid.com/projects/)'],
  ['- Engineering experiments and open-source work: https://evloid.com/labs/', '- [Engineering experiments and open-source work](https://evloid.com/labs/)'],
  ['- Team: https://evloid.com/team/', '- [Team](https://evloid.com/team/)'],
  ['- Contact: https://evloid.com/contact/', '- [Contact](https://evloid.com/contact/)'],
]);
let llms = await readFile(llmsPath, 'utf8');
for (const [plain, markdown] of llmsLinks) llms = llms.replace(plain, markdown);
await writeFile(llmsPath, llms);

await writeFile('dist/llms-full.txt', `# EVLOID — Public company and services summary\n\nEVLOID is a software engineering and digital innovation company based in Coimbatore, Tamil Nadu, India. The company delivers custom websites, full-stack applications, Android applications, artificial-intelligence integrations, workflow automation and business-management software.\n\n## Services\n\n### Custom software engineering\nEVLOID builds full-stack applications, Android applications and business systems for organisations with needs that cannot be met by a generic template or off-the-shelf workflow.\n\n### AI integration and intelligent automation\nEVLOID integrates AI capabilities and workflow automation into digital products and business processes.\n\n### Premium digital experiences\nEVLOID designs and engineers premium websites, UI/UX systems and interactive digital experiences, including WebGL and Three.js work where appropriate.\n\n## Public projects and experiments\n\n- Campion: an educational-institution website redesign. https://campiontrichy.com/\n- Rajamanickam Chit Fund: a private client financial-management application.\n- Yogesh Kumar: a scientific portfolio and personal-branding website. https://yogesh-teal.vercel.app/\n- KaiForge: a table-tennis performance-tracking product. https://kaiforge.antoniusjairus.in/\n- Mfalmion: an open-source chess analysis experiment. https://github.com/antoniusjairus4/Mfalmion\n\n## Company information\n\n- Official website: https://evloid.com/\n- Services: https://evloid.com/services/\n- Contact: https://evloid.com/contact/\n- Team: https://evloid.com/team/\n- Location: Coimbatore, Tamil Nadu, India\n- Public contact email: antoniusjairus@evloid.com\n- Public contact phone: +91 94433 85650\n- Slogan: Beyond Ordinary.\n`);
await cp('manifest.webmanifest', 'dist/manifest.webmanifest');
await cp('static/img/favicon.ico', 'dist/favicon.ico');
// Retain editable source artwork locally but do not publish retired brand assets.
const retiredAssets = /(?:pseudocode|pallindrome|palindrome)/i;
await cp('static', 'dist/static', { recursive: true, filter: (source) => !source.includes('/ts/') && !source.endsWith('/ts') && !retiredAssets.test(source) });
await writeFile(`dist/static/css/${cssFileName}`, minifiedCss);
await writeFile('dist/static/js/web3forms-config.js', web3FormsConfigScript());
await writeFile('dist/static/js/chat-config.js', chatConfigScript());
