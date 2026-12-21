import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

const SITE_URL = 'https://clik2go.in';
const SITE_NAME = 'Clik2Go';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const DEFAULT_OG_IMAGE_ALT = 'Clik2Go — Auto and Outstation Ride Booking in Kalikiri, Andhra Pradesh';

const VERIFIED_JSONLD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      alternateName: 'C2G',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'Organization',
      '@id': `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: 'C2G',
      url: `${SITE_URL}/`,
      email: 'supportclik2go@gmail.com',
      logo: `${SITE_URL}/c2g-logo-full.png`,
      description:
        'Local auto-rickshaw ride-booking and outstation car trip request platform serving Kalikiri, Annamayya District, Andhra Pradesh, India.',
      areaServed: {
        '@type': 'City',
        name: 'Kalikiri',
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: 'Annamayya District, Andhra Pradesh, India',
        },
      },
    },
    {
      '@type': 'Service',
      '@id': `${SITE_URL}/#service`,
      name: 'Clik2Go Auto & Outstation Ride Booking',
      provider: {
        '@id': `${SITE_URL}/#organization`,
      },
      serviceType: 'Auto-rickshaw ride booking and outstation car trip requests',
      areaServed: {
        '@type': 'City',
        name: 'Kalikiri',
        containedInPlace: {
          '@type': 'AdministrativeArea',
          name: 'Annamayya District, Andhra Pradesh, India',
        },
      },
      url: `${SITE_URL}/`,
    },
  ],
};

// Mirrors client/src/utils/seo.ts public indexable route definitions exactly
const PUBLIC_ROUTES = [
  {
    route: '/',
    title: 'Clik2Go — Auto & Outstation Ride Booking in Kalikiri',
    description:
      'Book point-to-point auto-rickshaw rides and outstation car trip requests in Kalikiri, Annamayya District, Andhra Pradesh with transparent fixed fares.',
    canonicalPath: '/',
    ogType: 'website',
    includeJsonLd: true,
  },
  {
    route: '/kalikiri-auto-booking',
    title: 'Kalikiri Auto Booking — Fixed-Fare Rides | Clik2Go',
    description:
      'Learn how local point-to-point auto-rickshaw booking works in Kalikiri, Annamayya District, Andhra Pradesh with upfront committee-approved fares.',
    canonicalPath: '/kalikiri-auto-booking',
    ogType: 'website',
    includeJsonLd: true,
  },
  {
    route: '/outstation-trips',
    title: 'Outstation Car Trip Requests | Clik2Go Kalikiri',
    description:
      'Request outstation car trips through Clik2Go. Submit trip details, receive a quote from the owner, accept, and pay directly outside the app.',
    canonicalPath: '/outstation-trips',
    ogType: 'website',
    includeJsonLd: true,
  },
  {
    route: '/drivers',
    title: 'Driver Registration in Kalikiri | Clik2Go',
    description:
      'Auto-rickshaw drivers in Kalikiri can register on Clik2Go, submit vehicle and license details for verification, and start receiving local ride requests.',
    canonicalPath: '/drivers',
    ogType: 'website',
    includeJsonLd: true,
  },
  {
    route: '/support',
    title: 'Help & Support | Clik2Go Kalikiri',
    description:
      'Contact Clik2Go support by email or in-app ticket for ride issues, fixed fares, cancellations, payments, and driver onboarding in Kalikiri.',
    canonicalPath: '/support',
    ogType: 'website',
    includeJsonLd: true,
  },
  {
    route: '/terms',
    title: 'Terms & Conditions | Clik2Go',
    description:
      'Read Clik2Go Terms & Conditions covering Kalikiri service area, committee-approved fares, cancellations, and direct Cash, UPI, and bank transfer payments.',
    canonicalPath: '/terms',
    ogType: 'article',
    includeJsonLd: false,
  },
  {
    route: '/privacy',
    title: 'Privacy Policy | Clik2Go',
    description:
      'Learn how Clik2Go collects, uses, retains, protects, and deletes customer and driver data for local auto rides and outstation trip requests.',
    canonicalPath: '/privacy',
    ogType: 'article',
    includeJsonLd: false,
  },
];

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function stripExistingSeoTags(html) {
  return html
    .replace(/<title>[\s\S]*?<\/title>\s*/gi, '')
    .replace(/<meta\s+name="description"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="robots"[^>]*>\s*/gi, '')
    .replace(/<link\s+rel="canonical"[^>]*>\s*/gi, '')
    .replace(/<meta\s+property="og:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<meta\s+name="twitter:[^"]+"[^>]*>\s*/gi, '')
    .replace(/<script\s+id="clik2go-jsonld"[^>]*>[\s\S]*?<\/script>\s*/gi, '');
}

function buildHeadBlock(entry) {
  const canonicalUrl = `${SITE_URL}${entry.canonicalPath}`;
  const title = escapeHtml(entry.title);
  const desc = escapeHtml(entry.description);
  const alt = escapeHtml(DEFAULT_OG_IMAGE_ALT);

  const lines = [
    `    <title>${title}</title>`,
    `    <meta name="description" content="${desc}" />`,
    `    <meta name="robots" content="index, follow" />`,
    `    <link rel="canonical" href="${canonicalUrl}" />`,
    `    <meta property="og:type" content="${entry.ogType}" />`,
    `    <meta property="og:site_name" content="${SITE_NAME}" />`,
    `    <meta property="og:locale" content="en_IN" />`,
    `    <meta property="og:title" content="${title}" />`,
    `    <meta property="og:description" content="${desc}" />`,
    `    <meta property="og:url" content="${canonicalUrl}" />`,
    `    <meta property="og:image" content="${DEFAULT_OG_IMAGE}" />`,
    `    <meta property="og:image:width" content="1200" />`,
    `    <meta property="og:image:height" content="630" />`,
    `    <meta property="og:image:alt" content="${alt}" />`,
    `    <meta name="twitter:card" content="summary_large_image" />`,
    `    <meta name="twitter:title" content="${title}" />`,
    `    <meta name="twitter:description" content="${desc}" />`,
    `    <meta name="twitter:image" content="${DEFAULT_OG_IMAGE}" />`,
  ];

  if (entry.includeJsonLd) {
    lines.push(
      `    <script id="clik2go-jsonld" type="application/ld+json">${JSON.stringify(VERIFIED_JSONLD)}</script>`
    );
  }

  return lines.join('\n') + '\n';
}

function main() {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    throw new Error(`Missing built index.html at ${INDEX_HTML_PATH}`);
  }

  const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');
  const cleanedTemplate = stripExistingSeoTags(baseHtml);

  for (const entry of PUBLIC_ROUTES) {
    const seoBlock = buildHeadBlock(entry);
    const updatedHtml = cleanedTemplate.replace(
      /<meta\s+name="referrer"[^>]*>\s*/i,
      (match) => `${match}${seoBlock}`
    );

    if (!updatedHtml.includes(`href="${SITE_URL}${entry.canonicalPath}"`)) {
      throw new Error(`Failed to inject SEO head block for route: ${entry.route}`);
    }

    if (entry.route === '/') {
      // Keep dist/index.html untouched so Vite PWA's Workbox precache revision hash stays exact.
      if (!baseHtml.includes(`href="${SITE_URL}/"`)) {
        throw new Error('Root dist/index.html is missing expected canonical URL https://clik2go.in/');
      }
      if (!baseHtml.includes('id="clik2go-jsonld"')) {
        throw new Error('Root dist/index.html is missing expected clik2go-jsonld script');
      }
      console.log('[seo-html] Verified root index.html (left untouched for Workbox hash)');
      continue;
    }

    const slug = entry.route.replace(/^\/+/, '');
    const dirOutPath = path.join(DIST_DIR, slug, 'index.html');
    const flatOutPath = path.join(DIST_DIR, `${slug}.html`);

    fs.mkdirSync(path.dirname(dirOutPath), { recursive: true });
    fs.writeFileSync(dirOutPath, updatedHtml, 'utf8');
    fs.writeFileSync(flatOutPath, updatedHtml, 'utf8');
    console.log(`[seo-html] Generated ${path.relative(DIST_DIR, dirOutPath)} & ${path.relative(DIST_DIR, flatOutPath)}`);
  }
}

main();
