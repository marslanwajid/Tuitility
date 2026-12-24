import { allTools } from './allTools';
import { toolCategories } from './toolCategories';

export const SITE_NAME = 'Tuitility';
export const SITE_URL = 'https://tuitility.vercel.app';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/logo.png`;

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
      'Learn about Tuitility, our calculator platform, and our mission to provide accurate free tools online.',
  },
  {
    name: 'Contact',
    path: '/contact',
    title: `Contact ${SITE_NAME}`,
    description:
      'Contact Tuitility for support, feedback, partnerships, and calculator improvement suggestions.',
  },
  {
    name: 'Privacy Policy',
    path: '/privacy-policy',
    title: `${SITE_NAME} Privacy Policy`,
    description:
      'Read the Tuitility privacy policy for information about data handling, browser processing, and user privacy.',
  },
  {
    name: 'Terms and Conditions',
    path: '/terms-and-conditions',
    title: `${SITE_NAME} Terms and Conditions`,
    description:
      'Review the Tuitility terms and conditions for acceptable use, content expectations, disclaimers, and site policies.',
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
  '/math/calculators/fraction-calculator',
  '/math/calculators/percentage-calculator',
  '/finance/calculators/mortgage-calculator',
  '/finance/calculators/currency-calculator',
  '/health/calculators/bmi-calculator',
  '/utility-tools/qr-code-generator',
  '/utility-tools/converter-tools/pdf-to-image-converter',
  '/knowledge/calculators/age-calculator',
];

export const popularToolPaths = [
  '/math/calculators/fraction-calculator',
  '/health/calculators/bmi-calculator',
  '/utility-tools/converter-tools/pdf-to-image-converter',
  '/utility-tools/password-generator',
  '/math/calculators/percentage-calculator',
  '/finance/calculators/mortgage-calculator',
  '/finance/calculators/currency-calculator',
  '/knowledge/calculators/age-calculator',
];

export const allIndexablePaths = [
  '/',
  ...staticPages.map((page) => page.path),
  ...categoryPageMeta.map((category) => category.url),
  ...allTools.map((tool) => tool.url),
];
