import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { SITE_NAME } from '../../data/siteConfig';
import { socialMetadata } from '../../lib/seo';

const title = `Contact Us | ${SITE_NAME}`;
const description =
  'Contact the Tuitility team to report a bug, suggest a new calculator or tool, or send feedback about any page. We read every message.';

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/contact',
  },
  ...socialMetadata(title, description, '/contact'),
};

export default function ContactPage() {
  return <ContactClient />;
}
