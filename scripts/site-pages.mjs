export const pages = {
  projects: { section: 'work', title: 'Software & Website Projects | Evloid', description: 'Explore Evloid’s websites, scientific portfolio, business software and developer tools, including Campion and KaiForge.', label: 'Our Work' },
  services: { section: 'services', title: 'Web, App & AI Development Services | Evloid', description: 'Explore Evloid services for custom websites, full-stack and Android apps, AI integrations and business automation.', label: 'Services' },
  team: { section: 'founder', title: 'Our Team & Founder | Evloid', description: 'Meet Evloid founder Antonius Jairus R and the team building digital products in Coimbatore, India.', label: 'Our Team' },
  contact: { section: 'contact', title: 'Contact Evloid | Start a Software Project', description: 'Contact Evloid in Coimbatore to discuss a website, application, AI integration or automation project.', label: 'Start a project' },
};

export function renderPage(source, route) {
  if (!route) return source;
  const page = pages[route];
  if (!page) return null;
  const match = source.match(new RegExp(`<section\\b[^>]*\\bid="${page.section}"[^>]*>[\\s\\S]*?<\\/section>`));
  if (!match) throw new Error(`Missing section ${page.section}`);
  const url = `https://evloid.com/${route}/`;
  const graph = [{
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Evloid', item: 'https://evloid.com/' },
      { '@type': 'ListItem', position: 2, name: page.label, item: url },
    ],
  }];
  if (route === 'services') {
    for (const [name, serviceType] of [
      ['Websites And Portfolios', 'Custom website development'],
      ['Web Applications', 'Full-stack web application development'],
      ['Android Development', 'Android application development'],
    ]) graph.push({ '@type': 'Service', name, serviceType, provider: { '@id': 'https://evloid.com/#organization' }, url });
  }
  return source
    .replace('</head>', `  <script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })}</script>\n</head>`)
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
