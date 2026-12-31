import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getToolContentByPath, getCategoryContentByPath } from '../../data/toolContent';
import { getDecorationSymbols, getDecorationPositions, getToolMetrics } from '../../data/toolDecorations';
import CategoryView from '../../components/CategoryView';
import ToolContentEnhancer from '../../components/ToolContentEnhancer';
import CalculatorWidget from '../../components/CalculatorWidget';
import FavoriteButton from '../../components/FavoriteButton';
import AdSlot from '../../components/AdSlot';
import { SITE_URL, SITE_OWNER } from '../../data/siteConfig';
import { socialMetadata, breadcrumbSchema, SITE_LAST_MODIFIED } from '../../lib/seo';
import { allTools } from '../../data/allTools';
import { toolCategories } from '../../data/toolCategories';

interface RouteParams {
  slug: string[];
}

// Pre-render every category and tool page at build time; unknown paths return 404.
export const dynamicParams = false;

export function generateStaticParams(): RouteParams[] {
  const paths = [
    ...toolCategories.map((category) => category.url),
    ...allTools.map((tool) => tool.url),
  ];
  return paths.map((path) => ({ slug: path.split('/').filter(Boolean) }));
}

export async function generateMetadata({ params }: { params: Promise<RouteParams> }): Promise<Metadata> {
  const { slug } = await params;
  const path = '/' + slug.join('/');
  
  const toolContent = getToolContentByPath(path);
  if (toolContent) {
    return {
      title: toolContent.seoTitle,
      description: toolContent.seoDescription,
      keywords: toolContent.seoKeywords,
      alternates: {
        canonical: path,
      },
      ...socialMetadata(toolContent.seoTitle, toolContent.seoDescription, path),
    };
  }

  const categoryContent = getCategoryContentByPath(path);
  if (categoryContent) {
    return {
      title: `${categoryContent.name} Tools - Free Online Calculators | Tuitility`,
      description: categoryContent.description,
      alternates: {
        canonical: path,
      },
      ...socialMetadata(
        `${categoryContent.name} Tools - Free Online Calculators | Tuitility`,
        categoryContent.description,
        path
      ),
    };
  }

  return {
    title: 'Page Not Found',
  };
}

export default async function Page({ params }: { params: Promise<RouteParams> }) {
  const { slug } = await params;
  const path = '/' + slug.join('/');

  // 1. Check if it's a category page (e.g. /math, /finance)
  const categoryContent = getCategoryContentByPath(path);
  if (categoryContent) {
    const breadcrumb = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: `${categoryContent.name} Tools`, path },
    ]);
    return (
      <>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        <CategoryView categoryData={categoryContent as any} />
      </>
    );
  }

  // 2. Check if it's a calculator tool (e.g. /math/calculators/fraction-calculator)
  const toolContent = getToolContentByPath(path);
  if (toolContent) {
    const categoryLink = toolContent.category.toLowerCase() === 'utility' ? '/utility-tools' : `/${toolContent.category.toLowerCase()}`;
    const fallbackWidget = (
      <div className="w-full max-w-3xl p-10 bg-slate-50 border border-slate-100 rounded-3xl text-center font-bold text-slate-400/80 shadow-sm flex flex-col items-center gap-3">
        <div className="w-14 h-14 bg-slate-100 rounded-full flex items-center justify-center text-slate-350 text-xl border border-slate-200/50">
          <i className={`${toolContent.icon}`}></i>
        </div>
        <p className="text-sm">Loading interactive calculator for {toolContent.name}</p>
        <p className="text-xs font-medium text-slate-400">Please enable JavaScript in your browser to use this tool.</p>
      </div>
    );

    // Build WebApplication Schema
    const appSchema = {
      '@context': 'https://schema.org',
      '@type': toolContent.schema?.type || 'WebApplication',
      'name': toolContent.name,
      'url': `${SITE_URL}${path}`,
      'description': toolContent.seoDescription,
      'applicationCategory': toolContent.schema?.applicationCategory || `${toolContent.category}Application`,
      'operatingSystem': 'All',
      'browserRequirements': 'Requires HTML5 and JavaScript support',
      'featureList': toolContent.schema?.featureList || [toolContent.desc],
      'keywords': toolContent.seoKeywords?.join(', '),
      'dateModified': SITE_LAST_MODIFIED,
      'author': {
        '@type': 'Person',
        'name': SITE_OWNER.name,
        'url': SITE_OWNER.portfolio,
      },
      'audience': {
        '@type': 'Audience',
        'audienceType': toolContent.schema?.audience?.join(', ') || ''
      }
    };

    // Build FAQPage Schema if there are FAQs
    const faqSchema = toolContent.faqs && toolContent.faqs.length > 0 ? {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      'mainEntity': toolContent.faqs.map((faq: any) => ({
        '@type': 'Question',
        'name': faq.question,
        'acceptedAnswer': {
          '@type': 'Answer',
          'text': faq.answer,
        },
      })),
    } : null;

    const guide = toolContent.guide;
    const breadcrumb = breadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: `${toolContent.category} Tools`, path: categoryLink },
      { name: toolContent.name, path },
    ]);

    return (
      <div className="flex flex-col gap-12 text-left">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumb) }}
        />
        {/* Schema markup tags */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }}
        />
        {faqSchema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
          />
        )}
        {/* Tool Title and Breadcrumbs Card */}
        <div className="relative overflow-hidden bg-white border border-slate-100 rounded-3xl p-8 md:p-12 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-8 animate-fade-in-up">
          
          {/* Floating Category Backdrop Symbols */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-[0.06] text-[#1a1a1a]">
            {getDecorationSymbols(path, toolContent.category.toLowerCase()).map((sym, i) => {
              const positions = getDecorationPositions();
              return (
                <div
                  key={i}
                  className={`absolute ${positions[i % positions.length]} ${sym.className}`}
                >
                  {sym.text}
                </div>
              );
            })}
          </div>

          <div className="space-y-4 max-w-2xl z-10">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-400">
              <Link href="/" className="hover:text-slate-600 transition-colors">Home</Link>
              <i className="fas fa-chevron-right text-[8px]"></i>
              <Link href={categoryLink} className="hover:text-slate-600 transition-colors">
                {toolContent.category}
              </Link>
              <i className="fas fa-chevron-right text-[8px]"></i>
              <span className="text-slate-600">{toolContent.name}</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-none font-display flex items-center gap-3.5">
              <span>{guide?.h1 || toolContent.name}</span>
              <FavoriteButton toolUrl={path} />
            </h1>
            <p className="text-sm text-slate-500 font-medium leading-relaxed max-w-xl">
              {guide ? guide.summary : toolContent.desc}
            </p>
          </div>

          {/* Side Dashboard Metrics block */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-4 lg:gap-3 shrink-0 lg:w-48 border-t lg:border-t-0 lg:border-l border-slate-150 pt-6 lg:pt-0 lg:pl-8 z-10 text-left">
            {(() => {
              const metrics = getToolMetrics(path, toolContent.category.toLowerCase());
              return (
                <>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Method</span>
                    <span className="text-sm font-black text-slate-800 mt-1">{metrics.method}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Visualization</span>
                    <span className="text-sm font-black text-slate-800 mt-1">{metrics.visualization}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 font-extrabold uppercase tracking-wider">Precision</span>
                    <span className="text-sm font-black text-slate-800 mt-1">{metrics.precision}</span>
                  </div>
                </>
              );
            })()}
          </div>
        </div>

        {/* The Calculator Area */}
        <div className="w-full flex justify-center py-6">
          <CalculatorWidget path={path} fallback={fallbackWidget} />
        </div>

        {/* CLS-safe ad slot (inactive until NEXT_PUBLIC_ADSENSE_PUBLISHER_ID is set) */}
        <AdSlot slot="tool-below-widget" format="horizontal" />

        {/* Programmatic SEO Details */}
        <ToolContentEnhancer toolContent={toolContent as any} />
      </div>
    );
  }

  // 3. If neither, return 404 not found
  notFound();
}


