import Link from "next/link";
import SeoHead from "../components/SeoHead";
import PricingCalculator from "../components/PricingCalculator";
import FilamentQuickCalc from "../components/FilamentQuickCalc";
import {
  CALCULATOR_PAGES,
  getAllCalculatorSlugs,
  getPageBySlug,
} from "../lib/catalog";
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
  return { props: { page } };
}

export default function CalculatorPage({ page }) {
  const related = (page.relatedSlugs || [])
    .map((slug) => CALCULATOR_PAGES.find((p) => p.slug === slug))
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
        name: page.name,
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

      <section className="no-print mb-8 max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          {page.name}
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">
          {page.intro}
        </p>
      </section>

      {page.hasFilamentHelper && <FilamentQuickCalc />}

      <PricingCalculator
        initialValues={page.defaults}
        pagePath={`/${page.slug}`}
      />

      {/* Worked Example & Product-Specific Pitfalls */}
      <section className="no-print mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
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
