import Link from "next/link";
import SeoHead from "../components/SeoHead";
import PricingCalculator from "../components/PricingCalculator";
import FilamentQuickCalc from "../components/FilamentQuickCalc";
import {
  CALCULATOR_PAGES,
  getAllCalculatorSlugs,
  getPageBySlug,
} from "../lib/catalog";
import { calculateJobQuote, formatMoney } from "../lib/pricing";
import { SITE_URL } from "../config";

export async function getStaticPaths() {
  return {
    paths: getAllCalculatorSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const page = getPageBySlug(params.slug);
  if (!page) return { notFound: true };

  const benchmarkRows = (page.benchmarkScenarios || []).map((scenario) => {
    const merged = { ...page.defaults, ...(scenario.overrides || {}) };
    const directQuote = calculateJobQuote({ ...merged, channel: "direct" });
    const etsyQuote = calculateJobQuote({ ...merged, channel: "etsy" });
    return {
      label: scenario.label,
      note: scenario.note,
      quantity: directQuote.quantity,
      costPerUnit: directQuote.productionCostPerUnit,
      directPrice: directQuote.recommendedPricePerUnit,
      etsyPrice: etsyQuote.recommendedPricePerUnit,
      etsyProfit: etsyQuote.netProfitPerUnit,
      marginPct: etsyQuote.actualMarginPct,
    };
  });

  const directDefault = calculateJobQuote({ ...page.defaults, channel: "direct" });
  const etsyDefault = calculateJobQuote({ ...page.defaults, channel: "etsy" });
  const defaultSummary = {
    quantity: directDefault.quantity,
    cost: directDefault.productionCostPerUnit,
    directPrice: directDefault.recommendedPricePerUnit,
    etsyPrice: etsyDefault.recommendedPricePerUnit,
  };

  return { props: { page, benchmarkRows, defaultSummary } };
}

export default function CalculatorPage({ page, benchmarkRows = [], defaultSummary }) {
  const STATIC_RELATED = {
    "etsy-fee-calculator": {
      slug: "etsy-fee-calculator",
      categoryLabel: "Channels & Fees",
      shortTitle: "Etsy Fee Reverse Calc",
    },
    "machine-rate-calculator": {
      slug: "machine-rate-calculator",
      categoryLabel: "Shop Overhead",
      shortTitle: "Machine Hourly Rate",
    },
  };
  const related = (page.relatedSlugs || [])
    .map(
      (slug) =>
        CALCULATOR_PAGES.find((p) => p.slug === slug) || STATIC_RELATED[slug]
    )
    .filter(Boolean);

  const pageUrl = `${SITE_URL}/${page.slug}`;

  const appSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: page.name,
    url: pageUrl,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "MakerPrice",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: page.shortTitle,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: page.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.a,
      },
    })),
  };

  return (
    <>
      <SeoHead
        title={page.title}
        description={page.description}
        path={`/${page.slug}`}
        schemas={[appSchema, breadcrumbSchema, faqSchema]}
      />

      <nav className="no-print mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span>{page.categoryLabel}</span>
        <span aria-hidden="true">/</span>
        <span className="text-ink">{page.shortTitle}</span>
      </nav>

      <section className="no-print mb-8 max-w-4xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          {page.name}
        </h1>
        {defaultSummary && page.quickAnswerLead ? (
          <div className="mt-4 rounded-card border border-line border-l-4 border-l-accent bg-surface p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-ink sm:text-base">
              <strong className="font-semibold text-accent">Quick answer: </strong>
              {page.quickAnswerLead}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-3">
              <div>
                <span className="text-xs text-mute">True cost / unit </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(defaultSummary.cost)}
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Direct price </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(defaultSummary.directPrice)}
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Etsy price </span>
                <span className="font-mono text-lg font-extrabold text-accent tabular-nums">
                  {formatMoney(defaultSummary.etsyPrice)}
                </span>
              </div>
              <span className="text-xs text-mute">
                ({defaultSummary.quantity}{" "}
                {defaultSummary.quantity === 1 ? "unit" : "units"} · adjust below)
              </span>
            </div>
          </div>
        ) : (
          <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">
            {page.intro}
          </p>
        )}
      </section>

      {page.hasFilamentHelper && <FilamentQuickCalc />}

      <PricingCalculator
        initialValues={page.defaults}
        pagePath={`/${page.slug}`}
      />

      {/* Programmatically Computed Price Benchmark Table */}
      {benchmarkRows.length > 0 && (
        <section className="no-print mt-12 rounded-card border border-line bg-surface p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            {page.benchmarkHeading}
          </h2>
          <p className="mt-1.5 text-sm text-mute">{page.benchmarkIntro}</p>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                  <th className="py-2.5 pr-4">Scenario</th>
                  <th className="py-2.5 pr-4 text-right">Cost / unit</th>
                  <th className="py-2.5 pr-4 text-right">Direct price</th>
                  <th className="py-2.5 pr-4 text-right">Etsy price</th>
                  <th className="py-2.5 text-right">Etsy profit / unit</th>
                </tr>
              </thead>
              <tbody>
                {benchmarkRows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-line/70 last:border-0 hover:bg-canvas"
                  >
                    <td className="py-3 pr-4">
                      <div className="font-medium text-ink">{row.label}</div>
                      <div className="text-xs text-mute">{row.note}</div>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(row.costPerUnit)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(row.directPrice)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(row.etsyPrice)}
                    </td>
                    <td className="py-3 text-right font-mono text-ok tabular-nums">
                      {formatMoney(row.etsyProfit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-mute">
            Direct prices exclude marketplace fees; Etsy prices include US
            6.5% transaction + 3% processing + $0.25/order + $0.20/unit listing
            renewal. Target margin: {page.defaults.targetMarginPct}%.
          </p>
        </section>
      )}

      {/* Worked Example & Product-Specific Pitfalls */}
      <section className="no-print mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="rounded-card border border-line bg-surface p-6 lg:col-span-5">
          <h2 className="font-display text-lg font-bold text-ink">
            {page.workedExample.heading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            {page.workedExample.body}
          </p>
          <Link
            href="/methodology"
            className="mt-4 inline-block text-xs font-semibold text-accent hover:underline"
          >
            See full pricing formulas →
          </Link>
        </div>

        <div className="rounded-card border border-line bg-surface p-6 lg:col-span-7">
          <h2 className="font-display text-lg font-bold text-ink">
            Common pricing traps to avoid
          </h2>
          <dl className="mt-4 divide-y divide-line">
            {page.pitfalls.map((item) => (
              <div key={item.title} className="py-3 first:pt-0 last:pb-0">
                <dt className="text-sm font-semibold text-ink">{item.title}</dt>
                <dd className="mt-1 text-sm leading-relaxed text-mute">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* FAQs */}
      <section className="no-print mt-10">
        <h2 className="mb-4 font-display text-xl font-bold text-ink">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-line rounded-card border border-line bg-surface">
          {page.faqs.map((faq) => (
            <div key={faq.q} className="p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Related Calculators */}
      {related.length > 0 && (
        <section className="no-print mt-10">
          <h2 className="mb-4 font-display text-lg font-bold text-ink">
            Related calculators
          </h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.slug}
                href={`/${r.slug}`}
                className="group rounded-card border border-line bg-surface p-4 transition-colors hover:border-accent"
              >
                <div className="text-xs text-mute">{r.categoryLabel}</div>
                <div className="mt-1 text-sm font-semibold text-ink group-hover:text-accent">
                  {r.shortTitle} →
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
