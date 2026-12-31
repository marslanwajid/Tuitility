import type { Metadata } from 'next';
import { SITE_NAME, SITE_OWNER, SITE_URL } from '../data/siteConfig';

/** Date of the last site-wide content update (used for sitemap lastmod and schema dateModified). */
export const SITE_LAST_MODIFIED = '2026-12-31';
export const SITE_LAST_MODIFIED_LABEL = 'December 31, 2026';

export const OG_IMAGE = {
  url: '/images/logo.png',
  width: 800,
  height: 600,
  alt: SITE_NAME,
};

/** Build per-page Open Graph and Twitter metadata so every page shares its own title, description and URL. */
export function socialMetadata(title: string, description: string, path: string): Pick<Metadata, 'openGraph' | 'twitter'> {
  const url = path === '/' ? SITE_URL : `${SITE_URL}${path}`;
  return {
    openGraph: {
      siteName: SITE_NAME,
      title,
      description,
      type: 'website',
      url,
      locale: 'en_US',
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const PERSON_ID = `${SITE_URL}/#founder`;

export const personSchema = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE_OWNER.name,
  jobTitle: 'Full-Stack Web Developer',
  url: SITE_OWNER.portfolio,
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Faisalabad',
    addressCountry: 'PK',
  },
  sameAs: [
    SITE_OWNER.github,
    SITE_OWNER.linkedin,
    SITE_OWNER.x,
    SITE_OWNER.portfolio,
  ],
};

export const organizationSchema = {
  '@type': 'Organization',
  '@id': ORGANIZATION_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/images/logo.png`,
  },
  founder: { '@id': PERSON_ID },
  contactPoint: {
    '@type': 'ContactPoint',
    email: SITE_OWNER.email,
    contactType: 'customer support',
  },
  sameAs: [
    SITE_OWNER.github,
    SITE_OWNER.linkedin,
    SITE_OWNER.x,
  ],
};

export const websiteSchema = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  publisher: { '@id': ORGANIZATION_ID },
  inLanguage: 'en',
};

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${item.path}`,
    })),
  };
}
