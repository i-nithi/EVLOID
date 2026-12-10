export const pages = {
  projects: { section: 'work', title: 'Selected Software Projects & Case Studies | Evloid', description: 'Explore Evloid software engineering, digital experience and business platform projects.', label: 'Selected Works' },
  services: { section: 'services', title: 'Agentic AI & Software Solutions | Evloid', description: 'Evloid delivers custom software, AI integrations, intelligent automation and premium digital experiences.', label: 'Services' },
  labs: { section: 'work', title: 'Evloid Labs | Experimental Technology & Open Source', description: 'Explore Evloid Labs: experimental technologies, open-source projects and engineering research.', label: 'Inside the Lab' },
  team: { section: 'founder', title: 'Our Team & Founder | Evloid', description: 'Meet the Evloid team building software, intelligence and digital innovation in Coimbatore, India.', label: 'Our Team' },
  contact: { section: 'contact', title: 'Contact Evloid | Software Engineering & AI Solutions', description: 'Contact Evloid to discuss custom software, AI integration, automation or a digital product.', label: 'Contact Us' },
  'why-evloid': { section: 'why-evloid', title: 'Why EVLOID? | Engineering Passport', description: 'Explore the engineering principles and delivery approach behind EVLOID digital products.', label: 'Why EVLOID?' },
};

export function renderPage(source, route) {
  if (!route) return source;
  const page = pages[route];
  if (!page) return null;
  const match = source.match(new RegExp(`<section\\b[^>]*\\bid="${page.section}"[^>]*>[\\s\\S]*?<\\/section>`));
  if (!match) throw new Error(`Missing section ${page.section}`);
  const url = `https://evloid.com/${route}/`;
  const pageTypes = { contact: 'ContactPage', team: 'AboutPage', projects: 'CollectionPage', labs: 'CollectionPage', services: 'CollectionPage', 'why-evloid': 'AboutPage' };
  const graph = [{ '@type': pageTypes[route] || 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description, isPartOf: {'@id':'https://evloid.com/#website'}, about: {'@id':'https://evloid.com/#organization'} }, {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Evloid', item: 'https://evloid.com/' },
      { '@type': 'ListItem', position: 2, name: page.label, item: url },
    ],
  }];
  if (route === 'services') {
    for (const [name, serviceType] of [
      ['Evloid Engineering', 'Custom software development, full-stack applications, Android applications and business systems'],
      ['Evloid Intelligence', 'AI integrations, intelligent automation and AI workflow management'],
      ['Evloid Experiences', 'Premium website development, UI/UX engineering and interactive digital experiences'],
      ['Evloid Labs', 'Experimental technologies, open-source projects and research'],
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
