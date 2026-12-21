import { useEffect } from 'react';

const SITE_URL = 'https://clik2go.in';
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;
const DEFAULT_OG_IMAGE_ALT = 'Clik2Go — Auto and Outstation Ride Booking in Kalikiri, Andhra Pradesh';
const SITE_NAME = 'Clik2Go';

export interface RouteSeoConfig {
  title: string;
  description: string;
  canonicalPath: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType?: 'website' | 'article';
  includeJsonLd?: boolean;
}

const DEFAULT_PUBLIC_CONFIG: RouteSeoConfig = {
  title: 'Clik2Go — Auto & Outstation Ride Booking in Kalikiri',
  description:
    'Book point-to-point auto-rickshaw rides and outstation car trip requests in Kalikiri, Annamayya District, Andhra Pradesh with transparent fixed fares.',
  canonicalPath: '/',
  robots: 'index, follow',
  ogType: 'website',
  includeJsonLd: true,
};

const ROUTE_SEO_MAP: Record<string, RouteSeoConfig> = {
  '/': DEFAULT_PUBLIC_CONFIG,
  '/kalikiri-auto-booking': {
    title: 'Kalikiri Auto Booking — Fixed-Fare Rides | Clik2Go',
    description:
      'Learn how local point-to-point auto-rickshaw booking works in Kalikiri, Annamayya District, Andhra Pradesh with upfront committee-approved fares.',
    canonicalPath: '/kalikiri-auto-booking',
    robots: 'index, follow',
    ogType: 'website',
    includeJsonLd: true,
  },
  '/outstation-trips': {
    title: 'Outstation Car Trip Requests | Clik2Go Kalikiri',
    description:
      'Request outstation car trips through Clik2Go. Submit trip details, receive a quote from the owner, accept, and pay directly outside the app.',
    canonicalPath: '/outstation-trips',
    robots: 'index, follow',
    ogType: 'website',
    includeJsonLd: true,
  },
  '/drivers': {
    title: 'Driver Registration in Kalikiri | Clik2Go',
    description:
      'Auto-rickshaw drivers in Kalikiri can register on Clik2Go, submit vehicle and license details for verification, and start receiving local ride requests.',
    canonicalPath: '/drivers',
    robots: 'index, follow',
    ogType: 'website',
    includeJsonLd: true,
  },
  '/support': {
    title: 'Help & Support | Clik2Go Kalikiri',
    description:
      'Contact Clik2Go support by email or in-app ticket for ride issues, fixed fares, cancellations, payments, and driver onboarding in Kalikiri.',
    canonicalPath: '/support',
    robots: 'index, follow',
    ogType: 'website',
    includeJsonLd: true,
  },
  '/help': {
    title: 'Help & Support | Clik2Go Kalikiri',
    description:
      'Contact Clik2Go support by email or in-app ticket for ride issues, fixed fares, cancellations, payments, and driver onboarding in Kalikiri.',
    canonicalPath: '/support',
    robots: 'index, follow',
    ogType: 'website',
    includeJsonLd: true,
  },
  '/terms': {
    title: 'Terms & Conditions | Clik2Go',
    description:
      'Read Clik2Go Terms & Conditions covering Kalikiri service area, committee-approved fares, cancellations, and direct Cash, UPI, and bank transfer payments.',
    canonicalPath: '/terms',
    robots: 'index, follow',
    ogType: 'article',
    includeJsonLd: false,
  },
  '/privacy': {
    title: 'Privacy Policy | Clik2Go',
    description:
      'Learn how Clik2Go collects, uses, retains, protects, and deletes customer and driver data for local auto rides and outstation trip requests.',
    canonicalPath: '/privacy',
    robots: 'index, follow',
    ogType: 'article',
    includeJsonLd: false,
  },
  '/login': {
    title: 'Log In | Clik2Go',
    description: 'Sign in to your Clik2Go customer or driver account.',
    canonicalPath: '/login',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/register': {
    title: 'Create Account | Clik2Go',
    description: 'Register a customer or driver partner account on Clik2Go.',
    canonicalPath: '/register',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/forgot-password': {
    title: 'Account Recovery | Clik2Go',
    description: 'Reset access to your Clik2Go account.',
    canonicalPath: '/forgot-password',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/reset-password': {
    title: 'Reset Password | Clik2Go',
    description: 'Set a new password for your Clik2Go account.',
    canonicalPath: '/reset-password',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/verify-email': {
    title: 'Verify Email | Clik2Go',
    description: 'Verify your email address to activate your Clik2Go account.',
    canonicalPath: '/verify-email',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/accept-terms': {
    title: 'Accept Terms | Clik2Go',
    description: 'Review and accept Clik2Go Terms & Conditions.',
    canonicalPath: '/accept-terms',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/owner/login': {
    title: 'Owner Sign In | Clik2Go',
    description: 'Private owner administration login for Clik2Go.',
    canonicalPath: '/owner/login',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/owner/dashboard': {
    title: 'Owner Console | Clik2Go',
    description: 'Private owner administration console for Clik2Go.',
    canonicalPath: '/owner/dashboard',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/dashboard': {
    title: 'Customer Dashboard | Clik2Go',
    description: 'Your Clik2Go booking dashboard.',
    canonicalPath: '/dashboard',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/book': {
    title: 'Book Auto | Clik2Go',
    description: 'Book a point-to-point auto ride on Clik2Go.',
    canonicalPath: '/book',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/book-auto': {
    title: 'Book Auto | Clik2Go',
    description: 'Book a point-to-point auto ride on Clik2Go.',
    canonicalPath: '/book',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/fare-estimate': {
    title: 'Book Auto | Clik2Go',
    description: 'Estimate fare and book a point-to-point auto ride on Clik2Go.',
    canonicalPath: '/book',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/my-daily-rides': {
    title: 'My Daily Rides | Clik2Go',
    description: 'View your active and past daily auto-rickshaw rides.',
    canonicalPath: '/my-daily-rides',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/my-rides': {
    title: 'My Daily Rides | Clik2Go',
    description: 'View your active and past daily auto-rickshaw rides.',
    canonicalPath: '/my-daily-rides',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/my-outstation-trips': {
    title: 'My Outstation Trips | Clik2Go',
    description: 'View your outstation car trip requests, quotes, and payment statuses.',
    canonicalPath: '/my-outstation-trips',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/all-rides': {
    title: 'All Rides | Clik2Go',
    description: 'View your complete daily and outstation ride history.',
    canonicalPath: '/all-rides',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/profile': {
    title: 'My Profile | Clik2Go',
    description: 'Manage your Clik2Go account settings.',
    canonicalPath: '/profile',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
  '/driver': {
    title: 'Driver Console | Clik2Go',
    description: 'Private driver console for Clik2Go partners.',
    canonicalPath: '/driver',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  },
};

export function getVerifiedJsonLd(): Record<string, unknown> {
  return {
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
}

export function resolveRouteSeo(pathname: string): RouteSeoConfig {
  // Always strip query strings and hash so tokens/order_ids never leak into metadata
  const cleanPath = (pathname || '/').split('?')[0].split('#')[0] || '/';
  const normalized = cleanPath.length > 1 ? cleanPath.replace(/\/+$/, '') || '/' : cleanPath;

  if (ROUTE_SEO_MAP[normalized]) {
    return ROUTE_SEO_MAP[normalized];
  }

  if (normalized.startsWith('/booking/')) {
    return {
      title: 'Booking Status | Clik2Go',
      description: 'Track your Clik2Go ride status.',
      canonicalPath: '/my-daily-rides',
      robots: 'noindex, nofollow',
      includeJsonLd: false,
    };
  }

  // Unknown / 404 route
  return {
    title: 'Page Not Found | Clik2Go',
    description: 'The requested page could not be found on Clik2Go.',
    canonicalPath: '/',
    robots: 'noindex, nofollow',
    includeJsonLd: false,
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let tag = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function removeTag(selector: string): void {
  const existing = document.head.querySelector(selector);
  if (existing) {
    existing.remove();
  }
}

export function useDocumentMeta(currentPath: string): void {
  useEffect(() => {
    const config = resolveRouteSeo(currentPath);
    const canonicalUrl = `${SITE_URL}${config.canonicalPath}`;
    const isIndexable = config.robots === 'index, follow';

    document.title = config.title;
    upsertMetaTag('name', 'description', config.description);
    upsertMetaTag('name', 'robots', config.robots);

    // Only expose canonical, OG, Twitter, and JSON-LD for public indexable routes
    if (isIndexable) {
      upsertCanonical(canonicalUrl);
      upsertMetaTag('property', 'og:type', config.ogType || 'website');
      upsertMetaTag('property', 'og:site_name', SITE_NAME);
      upsertMetaTag('property', 'og:locale', 'en_IN');
      upsertMetaTag('property', 'og:title', config.title);
      upsertMetaTag('property', 'og:description', config.description);
      upsertMetaTag('property', 'og:url', canonicalUrl);
      upsertMetaTag('property', 'og:image', DEFAULT_OG_IMAGE);
      upsertMetaTag('property', 'og:image:width', '1200');
      upsertMetaTag('property', 'og:image:height', '630');
      upsertMetaTag('property', 'og:image:alt', DEFAULT_OG_IMAGE_ALT);

      upsertMetaTag('name', 'twitter:card', 'summary_large_image');
      upsertMetaTag('name', 'twitter:title', config.title);
      upsertMetaTag('name', 'twitter:description', config.description);
      upsertMetaTag('name', 'twitter:image', DEFAULT_OG_IMAGE);
    } else {
      removeTag('link[rel="canonical"]');
      removeTag('meta[property="og:url"]');
      upsertMetaTag('property', 'og:title', config.title);
      upsertMetaTag('property', 'og:description', config.description);
      upsertMetaTag('name', 'twitter:title', config.title);
      upsertMetaTag('name', 'twitter:description', config.description);
    }

    const scriptId = 'clik2go-jsonld';
    const existingScript = document.getElementById(scriptId);
    if (config.includeJsonLd) {
      const jsonString = JSON.stringify(getVerifiedJsonLd());
      if (existingScript) {
        existingScript.textContent = jsonString;
      } else {
        const script = document.createElement('script');
        script.id = scriptId;
        script.type = 'application/ld+json';
        script.textContent = jsonString;
        document.head.appendChild(script);
      }
    } else if (existingScript) {
      existingScript.remove();
    }
  }, [currentPath]);
}
