import { allTools } from './allTools';
import { toolCategories } from './toolCategories';

export const SITE_NAME = 'Tuitility';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://tuitility.vercel.app').replace(/\/$/, '');
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/logo.png`;

export const SITE_OWNER = {
  name: 'Muhammad Arslan Wajid',
  shortName: 'Arslan Wajid',
  role: 'Full-Stack Web Developer & Creator of Tuitility',
  location: 'Faisalabad, Pakistan',
  email: 'wajidmarslan@gmail.com',
  github: 'https://github.com/marslanwajid/',
  linkedin: 'https://www.linkedin.com/in/arslan-wajid/',
  x: 'https://x.com/marslanwajid',
  portfolio: 'https://pixelcodewizard.vercel.app',
};

export interface MetaInfo {
  title: string;
  description: string;
  keywords?: string[];
}

export const homePageMeta: MetaInfo = {
  title: `${SITE_NAME} - Free Online Calculators, Converters, PDF Tools & Utility Tools`,
  description:
    'Explore Tuitility for free online calculators, converters, finance tools, health calculators, PDF tools, science tools, and productivity utilities.',
  keywords: [
    'free online calculators',
    'utility tools',
    'pdf tools',
    'finance calculator',
    'math calculator',
    'health calculator',
    'science calculator',
    'converter tools',
  ],
};

export interface StaticPage {
  name: string;
  path: string;
  title: string;
  description: string;
}

export const staticPages: StaticPage[] = [
  {
    name: 'About',
    path: '/about',
    title: `About ${SITE_NAME}`,
    description:
      'Learn about Tuitility, creator Muhammad Arslan Wajid, and our mission to provide accurate free browser-based calculators and utilities.',
  },
  {
    name: 'Methodology',
    path: '/methodology',
    title: `How We Build & Verify Tools | ${SITE_NAME}`,
    description:
      'Learn how Tuitility designs, verifies, and maintains 114+ free calculators and browser utilities with transparent formulas and editorial standards.',
  },
  {
    name: 'Contact',
    path: '/contact',
    title: `Contact ${SITE_NAME}`,
    description:
      'Contact Tuitility for support, feedback, bug reports, formula corrections, and new tool requests.',
  },
  {
    name: 'Privacy Policy',
    path: '/privacy-policy',
    title: `${SITE_NAME} Privacy Policy`,
    description:
      'Read the Tuitility privacy policy covering local browser processing, cookies, Google Analytics, advertising disclosures, and GDPR/CCPA rights.',
  },
  {
    name: 'Terms and Conditions',
    path: '/terms-and-conditions',
    title: `${SITE_NAME} Terms and Conditions`,
    description:
      'Review the Tuitility terms and conditions for acceptable use, copyright responsibilities, disclaimers, and site policies.',
  },
  {
    name: 'Disclaimer',
    path: '/disclaimer',
    title: `Disclaimer | ${SITE_NAME}`,
    description:
      'Important disclaimer for Tuitility calculators and tools. Results are for educational and informational use and not professional financial, medical, or legal advice.',
  },
];

export const categoryPageMeta = toolCategories.map((category) => ({
  ...category,
  title: `${category.name} Tools - ${SITE_NAME}`,
  keywords: [
    `${category.name.toLowerCase()} tools`,
    `${category.name.toLowerCase()} calculators`,
    `${category.name.toLowerCase()} converter`,
    `${SITE_NAME.toLowerCase()} ${category.name.toLowerCase()}`,
  ],
}));

export const featuredToolPaths = [
  '/utility-tools/image-tools/gif-background-remover',
  '/finance/calculators/credit-card-calculator',
  '/health/calculators/ideal-body-weight-calculator',
  '/finance/calculators/tax-calculator',
  '/finance/calculators/sales-tax-calculator',
  '/utility-tools/converter-tools/code-to-svg-converter',
  '/utility-tools/markdown-file-viewer',
  '/knowledge/calculators/fuel-calculator',
];

export interface PopularOverride {
  rating: number;
  usage: string;
}

export const popularToolOverrides: Record<string, PopularOverride> = {
  '/math/calculators/fraction-calculator': { rating: 4.8, usage: '50K+' },
  '/health/calculators/bmi-calculator': { rating: 4.9, usage: '75K+' },
  '/utility-tools/converter-tools/pdf-to-image-converter': { rating: 4.9, usage: '60K+' },
  '/utility-tools/password-generator': { rating: 4.6, usage: '25K+' },
  '/math/calculators/percentage-calculator': { rating: 4.8, usage: '45K+' },
  '/finance/calculators/mortgage-calculator': { rating: 4.8, usage: '42K+' },
  '/finance/calculators/currency-calculator': { rating: 4.8, usage: '45K+' },
  '/knowledge/calculators/age-calculator': { rating: 4.5, usage: '20K+' },
};

export const allIndexablePaths = [
  '/',
  ...staticPages.map((page) => page.path),
  ...categoryPageMeta.map((category) => category.url),
  ...allTools.map((tool) => tool.url),
];
