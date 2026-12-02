export const pages = {
  projects: { section: 'work', title: 'Our Work | EVLOID', description: 'Explore Evloid projects and digital experiences, from websites to engineering and developer tools.' },
  services: { section: 'services', title: 'Services | EVLOID', description: 'Explore Evloid services for websites, web applications and Android development.' },
  team: { section: 'founder', title: 'Our Team | EVLOID', description: 'Meet the people behind Evloid and the digital products they create.' },
  contact: { section: 'contact', title: 'Contact | EVLOID', description: 'Contact Evloid to discuss your website, application or next digital project.' },
};

export function renderPage(source, route) {
  if (!route) return source;
  const page = pages[route];
  if (!page) return null;
  const match = source.match(new RegExp(`<section\\b[^>]*\\bid="${page.section}"[^>]*>[\\s\\S]*?<\\/section>`));
  if (!match) throw new Error(`Missing section ${page.section}`);
  const url = `https://evloid.com/${route}/`;
  return source
    .replace(/(<main id="main-content">)[\s\S]*?(<\/main>)/, `$1\n    ${match[0]}\n  $2`)
    .replace('<body id="top">', `<body id="top" data-page="${route}">`)
    .replace(/<title>[^<]*<\/title>/, `<title>${page.title}</title>`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*("\s*\/>)/, `$1${page.description}$2`)
    .replace(/(<meta property="og:title" content=")[^"]*("\s*\/>)/, `$1${page.title}$2`)
    .replace(/(<meta property="og:description" content=")[^"]*("\s*\/>)/, `$1${page.description}$2`)
    .replace(/(<meta name="twitter:title" content=")[^"]*("\s*\/>)/, `$1${page.title}$2`)
    .replace(/(<meta name="twitter:description" content=")[^"]*("\s*\/>)/, `$1${page.description}$2`)
    .replace('https://evloid.com/" />', `${url}" />`)
    .replace('<meta property="og:url" content="https://evloid.com/" />', `<meta property="og:url" content="${url}" />`);
}

export function sitemap() {
  const paths = ['', ...Object.keys(pages).map(route => `${route}/`)];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${paths.map(path => `  <url><loc>https://evloid.com/${path}</loc></url>`).join('\n')}\n</urlset>\n`;
}
