import React from 'react';
import Link from 'next/link';
import { Metadata } from 'next';
import { SITE_NAME, SITE_OWNER } from '../../data/siteConfig';
import { socialMetadata, breadcrumbSchema, SITE_LAST_MODIFIED_LABEL } from '../../lib/seo';

export const metadata: Metadata = {
  title: `Disclaimer | ${SITE_NAME}`,
  description: `Important disclaimer for ${SITE_NAME} calculators, health tools, finance tools, and utilities. Outputs are for informational purposes only and not professional advice.`,
  alternates: {
    canonical: '/disclaimer',
  },
  ...socialMetadata(
    `Disclaimer | ${SITE_NAME}`,
    `Important disclaimer for ${SITE_NAME} calculators, health tools, finance tools, and utilities. Outputs are for informational purposes only and not professional advice.`,
    '/disclaimer'
  ),
};

export default function DisclaimerPage() {
  const breadcrumb = breadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Disclaimer', path: '/disclaimer' },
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
          <i className="fas fa-info-circle text-[9px]"></i>
          <span>Important Notice</span>
        </div>
        <h1 className="text-4xl font-black text-slate-900 tracking-tight leading-none mb-3">
          Disclaimer
        </h1>
        <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">
          Last updated: {SITE_LAST_MODIFIED_LABEL}
        </p>
      </section>

      <div className="space-y-8 text-slate-650">
        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">1. General Informational Purpose</h2>
          <p className="text-sm leading-relaxed font-medium">
            All calculators, converters, guides, and utilities published on <strong>{SITE_NAME}</strong> are provided for general educational and informational purposes only. While we carefully verify formulas and test every tool (see our{' '}
            <Link href="/methodology" className="font-bold text-slate-900 underline">Methodology</Link>), we make no warranty regarding completeness, timeliness, or suitability for any specific legal, financial, medical, or engineering purpose.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">2. Financial, Tax &amp; Investment Tools</h2>
          <p className="text-sm leading-relaxed font-medium">
            Our finance calculators — including mortgage, loan amortization, investment, ROI, retirement, debt payoff, sales tax, Zakat, and precious-metal melt value calculators — produce mathematical estimates based solely on the figures you enter. They do <strong>not</strong> constitute financial, investment, accounting, tax, or legal advice. Always verify terms, APRs, fees, tax rules, and market spot prices with a qualified lender, CPA, or licensed financial advisor before making financial commitments.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">3. Health, Nutrition &amp; Fitness Calculators</h2>
          <p className="text-sm leading-relaxed font-medium">
            Health calculators on {SITE_NAME} (such as BMI, Body Roundness Index, Body Fat, TDEE, Calorie, Water Intake, and Diabetes Risk estimators) rely on population-level statistical equations. They are <strong>not</strong> medical devices and cannot diagnose, treat, cure, or prevent any condition. Always consult a licensed physician or registered dietitian for personal medical or dietary decisions.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">4. Self-Assessment &amp; Personality Tools</h2>
          <p className="text-sm leading-relaxed font-medium">
            Self-assessment tools (including anxiety, trauma, career, and MBTI personality quizzes) are designed solely for educational self-reflection and are <strong>not</strong> clinical psychological evaluations. If you are experiencing distress or a mental health emergency, please seek immediate support from a licensed healthcare professional or your local emergency helpline.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">5. External Data, Rates &amp; Copyright Compliance</h2>
          <p className="text-sm leading-relaxed mb-3 font-medium">
            Currency exchange rates, AI model pricing tables, and commodity spot prices change frequently. Results should be cross-checked against live provider quotes before transacting.
          </p>
          <p className="text-sm leading-relaxed font-medium">
            For media, document, and utility tools, users are solely responsible for ensuring they hold the necessary copyright or license to process any files or URLs. {SITE_NAME} does not endorse copyright infringement or unauthorized downloading of third-party content.
          </p>
        </section>

        <section className="p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
          <h2 className="text-xl font-bold text-slate-900 mb-3">6. Report an Error or Question</h2>
          <p className="text-sm leading-relaxed font-medium">
            If you spot a formula discrepancy, outdated rate, or accessibility issue, please let us know via our{' '}
            <Link href="/contact" className="font-bold text-slate-900 underline">Contact page</Link>{' '}
            or email{' '}
            <a href={`mailto:${SITE_OWNER.email}`} className="font-bold text-slate-900 underline">
              {SITE_OWNER.email}
            </a>.
          </p>
        </section>
      </div>
    </div>
  );
}
