import { MetadataRoute } from 'next';
import { allIndexablePaths, SITE_URL } from '../data/siteConfig';
import { SITE_LAST_MODIFIED } from '../lib/seo';

export default function sitemap(): MetadataRoute.Sitemap {
  return allIndexablePaths.map((path) => {
    let priority = 0.5;
    if (path === '/') {
      priority = 1.0;
    } else if (path === '/about' || path === '/contact' || path === '/methodology') {
      priority = 0.7;
    } else if (path === '/privacy-policy' || path === '/terms-and-conditions' || path === '/disclaimer') {
      priority = 0.4;
    } else if (
      path === '/math' ||
      path === '/finance' ||
      path === '/science' ||
      path === '/health' ||
      path === '/utility-tools' ||
      path === '/knowledge'
    ) {
      priority = 0.8;
    } else {
      priority = 1.0;
    }

    let changeFrequency: 'daily' | 'weekly' | 'monthly' = 'weekly';
    if (path === '/') {
      changeFrequency = 'daily';
    } else if (path === '/privacy-policy' || path === '/terms-and-conditions' || path === '/disclaimer') {
      changeFrequency = 'monthly';
    }

    return {
      url: `${SITE_URL}${path}`,
      lastModified: SITE_LAST_MODIFIED,
      changeFrequency,
      priority,
    };
  });
}
