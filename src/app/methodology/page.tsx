import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_NAME, SITE_OWNER } from '../../data/siteConfig';
import { allTools } from '../../data/allTools';
import { socialMetadata, breadcrumbSchema, SITE_LAST_MODIFIED_LABEL } from '../../lib/seo';

export const metadata: Metadata = {
  title: `How We Build & Verify Tools | Editorial Methodology | ${SITE_NAME}`,
  description: `Discover how ${SITE_NAME} designs, tests, and maintains ${allTools.length}+ free calculators and browser utilities with transparent formulas and editorial review.`,
  alternates: {
    canonical: '/methodology',
  },
  ...socialMetadata(
    `How We Build & Verify Tools | Editorial Methodology | ${SITE_NAME}`,
    `Discover how ${SITE_NAME} designs, tests, and maintains ${allTools.length}+ free calculators and browser utilities with transparent formulas and editorial review.`,
    '/methodology'
  ),
};

export default function MethodologyPage() {
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Methodology', path: '/methodology' },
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
          <i className="fas fa-microscope text-[9px]"></i>
          <span>Editorial &amp; Engineering Standards</span>
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-3">
          How We Build &amp; Verify Our Tools
        </h1>
        <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">
          Last reviewed: {SITE_LAST_MODIFIED_LABEL} &middot; Maintained by {SITE_OWNER.name}
        </p>
      </section>

      <div className="space-y-8 text-slate-650">
        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">1. Standard Mathematical &amp; Scientific Formulas</h2>
          <p className="text-sm leading-relaxed mb-3 font-medium">
            Every calculator on {SITE_NAME} is implemented directly from established mathematical, financial, and scientific equations rather than opaque black-box approximations:
          </p>
          <ul className="list-disc pl-6 space-y-2 text-sm font-medium">
            <li><strong>Finance tools:</strong> Standard compound interest, fixed-rate loan amortization, net present value, and published platform fee schedules.</li>
            <li><strong>Health tools:</strong> Widely cited clinical equations including WHO BMI cutoffs, Mifflin-St Jeor BMR/TDEE, U.S. Navy body-fat formulas, and Body Roundness Index (BRI).</li>
            <li><strong>Math &amp; Science tools:</strong> Exact symbolic/numeric methods, SI unit conversions, and LaTeX-rendered formulas displayed right beside each tool.</li>
            <li><strong>Developer &amp; File utilities:</strong> Deterministic browser-side libraries (such as <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">pdf-lib</code>, <code className="text-xs bg-slate-100 px-1.5 py-0.5 rounded">gpt-tokenizer</code>, and Canvas/WebAssembly codecs) so your files never leave your device.</li>
          </ul>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">2. Testing &amp; Edge-Case Verification</h2>
          <p className="text-sm leading-relaxed font-medium">
            Before publishing or updating any of our {allTools.length}+ tools, we test typical inputs, boundary values (such as zero interest rates, negative values, or unit switches), and responsive behavior on both mobile and desktop screens. Whenever a tool displays a worked example in its guide, the numbers in the example are verified against the live calculator widget.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">3. Original Guides &amp; Practical Documentation</h2>
          <p className="text-sm leading-relaxed font-medium">
            Each tool page includes an original guide written specifically for that tool: a plain-language summary, how-to steps, a worked numerical example, practical tips, and tool-specific FAQs. We avoid generic boilerplate so visitors can understand both the output and the assumptions behind it.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">4. Editorial Independence &amp; Advertising</h2>
          <p className="text-sm leading-relaxed font-medium">
            {SITE_NAME} is free to use and may be supported by display advertising. Advertising partners have zero influence over our calculator formulas, results, tool rankings, or educational guides.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">5. Corrections &amp; Ongoing Updates</h2>
          <p className="text-sm leading-relaxed font-medium">
            Rates, pricing tables, and standards evolve. If you notice a bug, rounding issue, or outdated figure on any page, please reach out through our{' '}
            <Link href="/contact" className="font-bold text-slate-900 underline">Contact page</Link>{' '}
            or email{' '}
            <a href={`mailto:${SITE_OWNER.email}`} className="font-bold text-slate-900 underline">
              {SITE_OWNER.email}
            </a>. Verified corrections are deployed directly to the site and reflected in the page&apos;s updated date.
          </p>
        </section>
      </div>
    </div>
  );
}
