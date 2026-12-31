import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_NAME, SITE_OWNER } from '../../data/siteConfig';
import { socialMetadata, breadcrumbSchema, SITE_LAST_MODIFIED_LABEL } from '../../lib/seo';

export const metadata: Metadata = {
  title: `Terms & Conditions | ${SITE_NAME}`,
  description: `Review the ${SITE_NAME} terms of use covering acceptable use, copyright compliance, disclaimers of professional advice, and limitation of liability.`,
  alternates: {
    canonical: '/terms-and-conditions',
  },
  ...socialMetadata(
    `Terms & Conditions | ${SITE_NAME}`,
    `Review the ${SITE_NAME} terms of use covering acceptable use, copyright compliance, disclaimers of professional advice, and limitation of liability.`,
    '/terms-and-conditions'
  ),
};

export default function TermsPage() {
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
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
          <i className="fas fa-file-contract text-[9px]"></i>
          <span>Usage Guidelines</span>
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-3">
          Terms &amp; Conditions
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
              <i className="fas fa-handshake text-xs"></i>
            </span>
            1. Agreement to Terms
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            By accessing or using <strong>{SITE_NAME}</strong>, operated by {SITE_OWNER.name}, you agree to be bound by these Terms &amp; Conditions, our{' '}
            <Link href="/privacy-policy" className="font-bold text-slate-900 underline">Privacy Policy</Link>, and our{' '}
            <Link href="/disclaimer" className="font-bold text-slate-900 underline">Disclaimer</Link>. If you do not agree with these terms, please discontinue use of the website.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-check-circle text-xs"></i>
            </span>
            2. Permitted Use &amp; Copyright Responsibility
          </h2>
          <p className="text-sm leading-relaxed mb-3 font-medium">
            {SITE_NAME} provides free calculators, converters, and browser utilities for lawful personal, educational, and commercial workflows. You agree that you will not:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm font-medium">
            <li>Use any media, PDF, image, or text utility to infringe copyrights, trademarks, or third-party platform terms of service. You must only process files or content that you own or have explicit permission to use.</li>
            <li>Attempt to disrupt, scrape aggressively, reverse-engineer API routes, or overload our hosting infrastructure.</li>
            <li>Use automated bots to abuse contact forms or third-party API endpoints.</li>
          </ul>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-exclamation-triangle text-xs"></i>
            </span>
            3. Informational Purpose &amp; No Professional Advice
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            All calculators, converters, guides, and assessment tools on {SITE_NAME} are provided strictly for general informational and educational purposes &ldquo;as is&rdquo; and &ldquo;as available.&rdquo; They do not constitute financial, tax, legal, medical, or mental health advice. Please review our full{' '}
            <Link href="/disclaimer" className="font-bold text-slate-900 underline">Disclaimer</Link>{' '}
            before relying on any calculation for critical decisions.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-shield-alt text-xs"></i>
            </span>
            4. Limitation of Liability
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            To the fullest extent permitted by law, {SITE_NAME} and {SITE_OWNER.name} shall not be liable for any direct, indirect, incidental, or consequential damages arising from your use of our tools, reliance on calculated outputs, or temporary service interruptions.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-copyright text-xs"></i>
            </span>
            5. Intellectual Property &amp; Third-Party Links
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            The {SITE_NAME} brand, interface design, custom guides, and original source code are protected by applicable intellectual property laws. Our site may display links to third-party resources or advertisements; we do not endorse or assume responsibility for external websites.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
            <span className="w-8 h-8 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0">
              <i className="fas fa-sync-alt text-xs"></i>
            </span>
            6. Changes &amp; Contact
          </h2>
          <p className="text-sm leading-relaxed font-medium">
            We may update these Terms &amp; Conditions periodically to reflect new tools or regulatory requirements. Questions about these terms can be sent to{' '}
            <a href={`mailto:${SITE_OWNER.email}`} className="font-bold text-slate-900 underline">
              {SITE_OWNER.email}
            </a>{' '}
            or through our{' '}
            <Link href="/contact" className="font-bold text-slate-900 underline">Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
