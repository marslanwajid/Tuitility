import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_NAME, SITE_OWNER, SITE_URL } from '../../data/siteConfig';
import { allTools } from '../../data/allTools';
import { toolCategories } from '../../data/toolCategories';
import { socialMetadata, breadcrumbSchema, personSchema, ORGANIZATION_ID, SITE_LAST_MODIFIED_LABEL } from '../../lib/seo';

export const metadata: Metadata = {
  title: `About ${SITE_NAME} | Free Online Calculators & Utilities`,
  description: `Learn about ${SITE_NAME}, created and maintained by ${SITE_OWNER.name}, offering ${allTools.length}+ free, fast, privacy-first browser calculators and utilities.`,
  alternates: {
    canonical: '/about',
  },
  ...socialMetadata(
    `About ${SITE_NAME} | Free Online Calculators & Utilities`,
    `Learn about ${SITE_NAME}, created and maintained by ${SITE_OWNER.name}, offering ${allTools.length}+ free, fast, privacy-first browser calculators and utilities.`,
    '/about'
  ),
};

export default function AboutPage() {
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
  ]);

  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: `About ${SITE_NAME}`,
    url: `${SITE_URL}/about`,
    mainEntity: { '@id': ORGANIZATION_ID },
    author: personSchema,
  };

  return (
    <div className="py-6 max-w-5xl mx-auto text-slate-800">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutSchema) }}
      />

      {/* Hero Section */}
      <section className="text-center mb-14 animate-fade-in-up">
        <div className="inline-flex items-center space-x-2 bg-slate-100 border border-slate-200 text-slate-800 rounded-full px-4 py-1 text-xs font-bold uppercase tracking-wider mb-4">
          <i className="fas fa-bolt text-xs text-slate-900"></i>
          <span>About {SITE_NAME}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl font-black text-slate-900 tracking-tight leading-tight mb-4">
          Free, Fast &amp; Reliable Online Tools Built for Everyday Use
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
          {SITE_NAME} is a collection of {allTools.length}+ free web calculators, converters, PDF utilities, and developer tools organized across {toolCategories.length} categories — built to work directly in your browser without paywalls or sign-ups.
        </p>
      </section>

      {/* Core Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
        <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-slate-200 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg mb-5">
            <i className="fas fa-shield-alt"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Privacy-First Local Execution</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Most {SITE_NAME} calculators, image converters, and PDF utilities execute directly inside your browser using JavaScript and WebAssembly. Your files and numbers stay on your own device rather than being stored on a remote server.
          </p>
        </div>

        <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-slate-200 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg mb-5">
            <i className="fas fa-check-double"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Verified Formulas &amp; Guides</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Every tool is paired with a dedicated guide covering the underlying formula, step-by-step instructions, a worked numerical example, and tool-specific FAQs. Read our{' '}
            <Link href="/methodology" className="font-bold text-slate-900 underline hover:text-slate-700">
              Methodology &amp; Editorial Policy
            </Link>{' '}
            for details on how we verify calculations.
          </p>
        </div>

        <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-slate-200 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg mb-5">
            <i className="fas fa-tachometer-alt"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">Instant &amp; Accessible</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Designed to load quickly on both desktop and mobile devices with clean typography, responsive layouts, and immediate results without forcing account creation or subscriptions.
          </p>
        </div>

        <div className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm hover:border-slate-200 transition-all">
          <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-lg mb-5">
            <i className="fas fa-layer-group"></i>
          </div>
          <h2 className="text-xl font-bold text-slate-900 mb-2">6 Focused Categories</h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            From mortgage amortization and compound interest to BMI, calculus derivatives, physics formulas, JSON formatting, and PDF processing — every category is curated around real everyday workflows.
          </p>
        </div>
      </div>

      {/* Mission Banner */}
      <section className="p-8 sm:p-10 bg-slate-950 text-white rounded-3xl mb-14 relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">Our Mission</h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6">
            Many free online utility websites are slow, cluttered, or hide basic calculations behind paywalls. {SITE_NAME} was built to give students, developers, small-business owners, and everyday users one dependable home for fast, transparent, browser-based tools.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white text-slate-950 font-bold hover:bg-slate-100 transition-all active:scale-95 text-sm"
            >
              Explore All Tools
              <i className="fas fa-arrow-right ml-2 text-xs"></i>
            </Link>
            <Link
              href="/methodology"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-white/10 text-white border border-white/20 font-bold hover:bg-white/20 transition-all text-sm"
            >
              How We Build Tools
            </Link>
          </div>
        </div>
      </section>

      {/* Creator & Publisher Section (E-E-A-T) */}
      <section className="p-8 sm:p-10 border border-slate-150 rounded-3xl bg-white mb-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
              <i className="fas fa-user-check text-slate-700"></i>
              Creator &amp; Maintainer
            </span>
            <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {SITE_OWNER.name}
            </h2>
            <p className="text-sm font-semibold text-slate-600">
              {SITE_OWNER.role} &middot; {SITE_OWNER.location}
            </p>
            <p className="text-sm text-slate-600 leading-relaxed">
              {SITE_NAME} is independently designed, developed, and maintained by <strong>{SITE_OWNER.name}</strong>, a full-stack web developer based in {SITE_OWNER.location} with 3+ years of production experience building Next.js, React, TypeScript, Node.js, and WordPress web applications. Every calculator, converter, and guide on this platform is actively maintained and updated for accuracy and usability.
            </p>
            <p className="text-xs text-slate-500">
              Last reviewed: {SITE_LAST_MODIFIED_LABEL} &middot; Direct contact:{' '}
              <a href={`mailto:${SITE_OWNER.email}`} className="font-bold text-slate-700 hover:underline">
                {SITE_OWNER.email}
              </a>
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 shrink-0 md:max-w-xs md:justify-end">
            <a
              href={SITE_OWNER.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all"
            >
              <i className="fas fa-globe mr-2"></i>
              Portfolio
            </a>
            <a
              href={SITE_OWNER.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-full bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-100 transition-all"
            >
              <i className="fab fa-github mr-2"></i>
              GitHub
            </a>
            <a
              href={SITE_OWNER.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-full bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-100 transition-all"
            >
              <i className="fab fa-linkedin mr-2"></i>
              LinkedIn
            </a>
            <a
              href={SITE_OWNER.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-4 py-2.5 rounded-full bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-100 transition-all"
            >
              <i className="fab fa-x-twitter mr-2"></i>
              X / Twitter
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center px-4 py-2.5 rounded-full bg-slate-50 text-slate-800 border border-slate-200 text-xs font-bold hover:bg-slate-100 transition-all"
            >
              <i className="fas fa-paper-plane mr-2"></i>
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      {/* Policy Links Row */}
      <section className="flex flex-wrap items-center justify-center gap-4 text-xs font-bold text-slate-500">
        <Link href="/methodology" className="hover:text-slate-900 underline">Editorial Methodology</Link>
        <span>&middot;</span>
        <Link href="/disclaimer" className="hover:text-slate-900 underline">Disclaimer</Link>
        <span>&middot;</span>
        <Link href="/privacy-policy" className="hover:text-slate-900 underline">Privacy Policy</Link>
        <span>&middot;</span>
        <Link href="/terms-and-conditions" className="hover:text-slate-900 underline">Terms &amp; Conditions</Link>
      </section>
    </div>
  );
}
