import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_NAME, SITE_OWNER } from '../../data/siteConfig';
import { socialMetadata, breadcrumbSchema, SITE_LAST_MODIFIED_LABEL } from '../../lib/seo';

export const metadata: Metadata = {
  title: `Privacy Policy | ${SITE_NAME}`,
  description: `Read the ${SITE_NAME} privacy policy covering browser-local processing, cookies, Google Analytics 4, Google AdSense advertising disclosures, and GDPR/CCPA privacy rights.`,
  alternates: {
    canonical: '/privacy-policy',
  },
  ...socialMetadata(
    `Privacy Policy | ${SITE_NAME}`,
    `Read the ${SITE_NAME} privacy policy covering browser-local processing, cookies, Google Analytics 4, Google AdSense advertising disclosures, and GDPR/CCPA privacy rights.`,
    '/privacy-policy'
  ),
};

export default function PrivacyPolicyPage() {
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Privacy Policy', path: '/privacy-policy' },
  ]);

  return (
    <div className="py-6 max-w-4xl mx-auto text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />

      {/* Header */}
      <section className="mb-12 border-b border-slate-150 pb-8 text-left">
        <div className="inline-flex items-center space-x-1.5 bg-slate-100 border border-slate-200 text-slate-800 rounded-full px-4 py-1 text-[10px] font-extrabold uppercase tracking-wider mb-3">
          <i className="fas fa-shield-alt text-[9px]"></i>
          <span>Privacy &amp; Consent</span>
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-3">
          Privacy Policy
        </h1>
        <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">
          Last updated: {SITE_LAST_MODIFIED_LABEL}
        </p>
      </section>

      {/* Main Content */}
      <div className="space-y-8 text-slate-650">
        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-desktop text-xs"></i>
            </span>
            1. Browser-First Local Processing
          </h2>
          <p className="text-sm leading-relaxed mb-4 font-medium">
            At <strong>{SITE_NAME}</strong>, the vast majority of our calculators, image converters, PDF utilities, and text tools execute <strong>entirely inside your browser</strong> using client-side JavaScript and WebAssembly.
          </p>
          <p className="text-sm leading-relaxed font-medium">
            When you calculate a mortgage, convert an image, merge a PDF, or format JSON, those operations run locally on your device. We <strong>do not</strong> upload or permanently store your calculation inputs or local files on our servers. A small number of optional server-assisted features (such as live currency exchange rate lookups, the contact form, and optional AI chat/analysis helpers) send only the specific request payload required to fulfill that action.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-database text-xs"></i>
            </span>
            2. Information We Collect
          </h2>
          <p className="text-sm leading-relaxed mb-4 font-medium">
            We do not require account registration, sign-ups, or payment information to use {SITE_NAME}. We may collect or process the following limited categories of information:
          </p>
          <ul className="list-disc pl-6 space-y-2.5 text-sm font-medium">
            <li>
              <strong>Contact &amp; Feedback Submissions:</strong> When you submit our contact form or tool feedback form, we collect your name, email address, and message so we can respond to your inquiry. We never sell or rent your contact details.
            </li>
            <li>
              <strong>Google Analytics 4 (GA4):</strong> With your consent, we use Google Analytics 4 (measurement ID <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">G-J5D6X4QFD9</code>) configured with Google Consent Mode v2 to understand aggregated traffic, page performance, and popular tools. Analytics does not inspect your private calculator inputs or local files.
            </li>
            <li>
              <strong>Standard Server Logs:</strong> Our hosting provider (Vercel) automatically processes standard HTTP request metadata (such as IP address, user-agent, and request path) to deliver pages securely and prevent abuse.
            </li>
          </ul>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-cookie-bite text-xs"></i>
            </span>
            3. Cookies, Local Storage &amp; Consent Choices
          </h2>
          <p className="text-sm leading-relaxed mb-4 font-medium">
            We use browser cookies and Local Storage for essential functionality (such as remembering your cookie consent choice and favorite tools) and, where you grant consent, analytics and advertising preferences.
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm font-medium mb-4">
            <li><strong>Essential storage:</strong> Stores your consent choice (<code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">tuitility-cookie-consent</code>) and starred favorite tools locally.</li>
            <li><strong>Analytics cookies:</strong> Only activated after you consent via our cookie settings banner.</li>
            <li><strong>Advertising cookies:</strong> Disabled by default until you consent, and we honor browser Global Privacy Control (GPC) signals.</li>
          </ul>
          <p className="text-sm leading-relaxed font-medium">
            You can update or withdraw your consent at any time using the <strong>Cookie Preferences</strong> link in the site footer, or by clearing cookies in your browser settings.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-ad text-xs"></i>
            </span>
            4. Advertising, Google AdSense &amp; Third-Party Vendors
          </h2>
          <p className="text-sm leading-relaxed mb-4 font-medium">
            To keep {SITE_NAME} free for everyone, we may display third-party advertisements, including through <strong>Google AdSense</strong>.
          </p>
          <ul className="list-disc pl-6 space-y-2.5 text-sm font-medium mb-4">
            <li>
              Third-party vendors, including <strong>Google</strong>, use cookies (including the Google advertising / DoubleClick cookie) to serve ads based on a user&apos;s prior visits to {SITE_NAME} or other websites.
            </li>
            <li>
              Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the Internet.
            </li>
            <li>
              You may opt out of personalized advertising by visiting{' '}
              <a href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline">
                Google My Ad Center
              </a>{' '}
              or{' '}
              <a href="https://adssettings.google.com/" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline">
                Google Ads Settings
              </a>.
            </li>
            <li>
              You can also opt out of third-party vendors&apos; use of cookies for personalized advertising via the{' '}
              <a href="https://optout.networkadvertising.org/" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline">
                Network Advertising Initiative (NAI)
              </a>,{' '}
              <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline">
                Digital Advertising Alliance (DAA)
              </a>, or (for European users){' '}
              <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline">
                Your Online Choices
              </a>.
            </li>
          </ul>
          <p className="text-sm leading-relaxed font-medium">
            To learn more about how Google uses data when you use our site, visit{' '}
            <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer" className="font-bold text-slate-900 underline">
              How Google uses information from sites or apps that use our services
            </a>.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-balance-scale text-xs"></i>
            </span>
            5. Your Privacy Rights (GDPR, UK GDPR &amp; CCPA/CPRA)
          </h2>
          <p className="text-sm leading-relaxed mb-4 font-medium">
            Depending on your location — including the European Economic Area (EEA), the United Kingdom, Switzerland, and California — you may have the right to:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm font-medium mb-4">
            <li>Request access to or deletion of any personal information you submitted via our contact form.</li>
            <li>Withdraw consent for analytics or personalized advertising cookies at any time via Cookie Preferences.</li>
            <li>Opt out of the &ldquo;sale&rdquo; or &ldquo;sharing&rdquo; of personal information for cross-context behavioral advertising (including via Global Privacy Control).</li>
          </ul>
          <p className="text-sm leading-relaxed font-medium">
            To exercise any of these rights, email us at{' '}
            <a href={`mailto:${SITE_OWNER.email}`} className="font-bold text-slate-900 underline">
              {SITE_OWNER.email}
            </a>.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-child text-xs"></i>
            </span>
            6. Children&apos;s Privacy &amp; Third-Party Services
          </h2>
          <p className="text-sm leading-relaxed mb-3 font-medium">
            {SITE_NAME} is a general-audience utility website and is not directed to children under the age of 13. We do not knowingly collect personal information from children under 13.
          </p>
          <p className="text-sm leading-relaxed font-medium">
            Our optional assistant widget (<strong>TuitiBot</strong>) and optional AI-enhanced assessments transmit only the text you explicitly submit in those widgets to third-party API providers to generate a response. Please do not submit sensitive personal, medical, or financial account details into those prompts.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-envelope text-xs"></i>
            </span>
            7. Contact &amp; Data Controller
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            {SITE_NAME} is operated by <strong>{SITE_OWNER.name}</strong> ({SITE_OWNER.location}). For privacy questions or data deletion requests, contact{' '}
            <a href={`mailto:${SITE_OWNER.email}`} className="font-bold text-slate-900 underline">
              {SITE_OWNER.email}
            </a>{' '}
            or use our{' '}
            <Link href="/contact" className="font-bold text-slate-900 underline">
              Contact page
            </Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
