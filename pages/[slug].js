import Link from "next/link";
import SeoHead from "../components/SeoHead";
import PricingCalculator from "../components/PricingCalculator";
import MachineRateTool from "../components/MachineRateTool";
import FilamentQuickCalc from "../components/FilamentQuickCalc";
import {
  ALL_DYNAMIC_PAGES,
  getAllCalculatorSlugs,
  getPageBySlug,
} from "../lib/catalog";
import {
  CURRENCIES,
  SALES_CHANNELS,
  calculateJobQuote,
  calculateMachineRate,
  formatMoney,
} from "../lib/pricing";
import { SITE_URL } from "../config";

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
  "laser-calculators": {
    slug: "laser-calculators",
    categoryLabel: "Directory",
    shortTitle: "All Laser Calculators",
  },
  "3d-printing-calculators": {
    slug: "3d-printing-calculators",
    categoryLabel: "Directory",
    shortTitle: "All 3D Print Calculators",
  },
  "machine-rates": {
    slug: "machine-rates",
    categoryLabel: "Directory",
    shortTitle: "All Machine Rate Guides",
  },
  "marketplace-fees": {
    slug: "marketplace-fees",
    categoryLabel: "Directory",
    shortTitle: "All Channel Calculators",
  },
};

const HUB_BY_CATEGORY = {
  laser: { href: "/laser-calculators", label: "Laser Calculators" },
  "3d": { href: "/3d-printing-calculators", label: "3D Printing Calculators" },
  channels: { href: "/marketplace-fees", label: "Channels & Markets" },
  machines: { href: "/machine-rates", label: "Machine Rates" },
};

export async function getStaticPaths() {
  return {
    paths: getAllCalculatorSlugs().map((slug) => ({ params: { slug } })),
    fallback: false,
  };
}

export async function getStaticProps({ params }) {
  const page = getPageBySlug(params.slug);
  if (!page) return { notFound: true };

  if (page.pageType === "machine") {
    const rate = calculateMachineRate(page.specs);
    const machineSummary = {
      hourlyFloor: rate.totalHourlyRate,
      perMinuteFloor: rate.totalHourlyRate / 60,
      depreciationPerHour: rate.depreciationPerHour,
      electricityPerHour: rate.electricityPerHour,
      maintenancePerHour: rate.maintenancePerHour,
      overheadPerHour: rate.overheadPerHour,
      billedRate: page.specs.billedRate,
    };

    const runRows = [1, 3, 6, 12].map((hours) => ({
      hours,
      powerCost: rate.electricityPerHour * hours,
      wearAndMaint: (rate.depreciationPerHour + rate.maintenancePerHour) * hours,
      totalFloor: rate.totalHourlyRate * hours,
      suggestedCharge: page.specs.billedRate * hours,
    }));

    return {
      props: {
        page,
        machineSummary,
        runRows,
      },
    };
  }

  const currencyCode = page.defaults?.currency || "USD";
  const currencySymbol =
    (CURRENCIES.find((c) => c.code === currencyCode) || CURRENCIES[0]).symbol;
  const primaryChannelId = page.defaults?.channel || "etsy";
  const comparisonChannelId =
    primaryChannelId === "direct" ? "etsy" : primaryChannelId;
  const primaryChannel =
    SALES_CHANNELS[comparisonChannelId] || SALES_CHANNELS.etsy;

  const benchmarkRows = (page.benchmarkScenarios || []).map((scenario) => {
    const merged = { ...page.defaults, ...(scenario.overrides || {}) };
    const rowChannelId = scenario.overrides?.channel || comparisonChannelId;
    const directQuote = calculateJobQuote({ ...merged, channel: "direct" });
    const channelQuote = calculateJobQuote({
      ...merged,
      channel: rowChannelId,
    });
    return {
      label: scenario.label,
      note: scenario.note,
      quantity: directQuote.quantity,
      costPerUnit: directQuote.productionCostPerUnit,
      directPrice: directQuote.recommendedPricePerUnit,
      etsyPrice: channelQuote.recommendedPricePerUnit,
      etsyProfit: channelQuote.netProfitPerUnit,
      marginPct: channelQuote.actualMarginPct,
    };
  });

  const directDefault = calculateJobQuote({ ...page.defaults, channel: "direct" });
  const channelDefault = calculateJobQuote({
    ...page.defaults,
    channel: comparisonChannelId,
  });
  const defaultSummary = {
    quantity: directDefault.quantity,
    cost: directDefault.productionCostPerUnit,
    directPrice: directDefault.recommendedPricePerUnit,
    etsyPrice: channelDefault.recommendedPricePerUnit,
    channelLabel: primaryChannel.shortLabel,
    channelDescription: primaryChannel.description,
    currencySymbol,
    isDirectPrimary: primaryChannelId === "direct",
  };

  return { props: { page, benchmarkRows, defaultSummary } };
}

export default function CalculatorPage({
  page,
  benchmarkRows = [],
  defaultSummary = null,
  machineSummary = null,
  runRows = [],
}) {
  const sym = defaultSummary?.currencySymbol || "$";
  const chLabel = defaultSummary?.channelLabel || "Etsy US";
  const chShort =
    chLabel === "Etsy US" ? "Etsy" : chLabel;
  const related = (page.relatedSlugs || [])
    .map(
      (slug) =>
        ALL_DYNAMIC_PAGES.find((p) => p.slug === slug) || STATIC_RELATED[slug]
    )
    .filter(Boolean);

  const pageUrl = `${SITE_URL}/${page.slug}`;
  const hubLink = HUB_BY_CATEGORY[page.category];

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
      priceCurrency: page.defaults?.currency || "USD",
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
      ...(hubLink
        ? [
            {
              "@type": "ListItem",
              position: 2,
              name: hubLink.label,
              item: `${SITE_URL}${hubLink.href}`,
            },
            {
              "@type": "ListItem",
              position: 3,
              name: page.shortTitle,
              item: pageUrl,
            },
          ]
        : [
            {
              "@type": "ListItem",
              position: 2,
              name: page.shortTitle,
              item: pageUrl,
            },
          ]),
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

  if (page.pageType === "machine" && machineSummary) {
    return (
      <>
        <SeoHead
          title={page.title}
          description={page.description}
          path={`/${page.slug}`}
          schemas={[appSchema, breadcrumbSchema, faqSchema]}
        />

        <nav className="no-print mb-5 flex flex-wrap items-center gap-2 text-xs text-mute">
          <Link href="/" className="hover:text-accent">
            MakerPrice
          </Link>
          <span aria-hidden="true">/</span>
          {hubLink ? (
            <Link href={hubLink.href} className="hover:text-accent">
              {page.categoryLabel}
            </Link>
          ) : (
            <span>{page.categoryLabel}</span>
          )}
          <span aria-hidden="true">/</span>
          <span className="text-ink">{page.shortTitle}</span>
        </nav>

        <section className="no-print mb-8 max-w-4xl">
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
            {page.name}
          </h1>
          <div className="mt-4 rounded-card border border-line border-l-4 border-l-accent bg-surface p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-ink sm:text-base">
              {page.intro}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-3">
              <div>
                <span className="text-xs text-mute">Operating floor </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(machineSummary.hourlyFloor)}/hr
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Power draw </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(machineSummary.electricityPerHour)}/hr
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Suggested shop rate </span>
                <span className="font-mono text-lg font-extrabold text-accent tabular-nums">
                  {formatMoney(machineSummary.billedRate)}/hr
                </span>
              </div>
              <span className="text-xs text-mute">
                ({page.specs.machineClass})
              </span>
            </div>
          </div>
        </section>

        <MachineRateTool
          key={page.slug}
          initialPreset={page.presetId}
          initialInputs={page.specs}
        />

        {/* Run duration table (1hr, 3hr, 6hr, 12hr) */}
        {runRows.length > 0 && (
          <section className="no-print mt-12 rounded-card border border-line bg-surface p-5 sm:p-6">
            <h2 className="font-display text-lg font-bold text-ink">
              {page.shortTitle} cost by job duration
            </h2>
            <p className="mt-1.5 text-sm text-mute">
              Auto-calculated electricity, hardware wear reserve, and suggested
              machine billing across typical single and overnight jobs.
            </p>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-sm">
                <thead>
                  <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                    <th className="py-2.5 pr-4">Run duration</th>
                    <th className="py-2.5 pr-4 text-right">Power cost</th>
                    <th className="py-2.5 pr-4 text-right">Wear & parts</th>
                    <th className="py-2.5 pr-4 text-right">Total floor</th>
                    <th className="py-2.5 text-right">Suggested machine fee</th>
                  </tr>
                </thead>
                <tbody>
                  {runRows.map((row) => (
                    <tr
                      key={row.hours}
                      className="border-b border-line/70 last:border-0 hover:bg-canvas"
                    >
                      <td className="py-3 pr-4 font-medium text-ink">
                        {row.hours} {row.hours === 1 ? "hour" : "hours"} run
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                        {formatMoney(row.powerCost)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                        {formatMoney(row.wearAndMaint)}
                      </td>
                      <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                        {formatMoney(row.totalFloor)}
                      </td>
                      <td className="py-3 text-right font-mono font-semibold text-accent tabular-nums">
                        {formatMoney(row.suggestedCharge)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Specs & Maintenance */}
        <section className="no-print mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="rounded-card border border-line bg-surface p-6 lg:col-span-5">
            <h2 className="font-display text-lg font-bold text-ink">
              Hardware baseline specs
            </h2>
            <dl className="mt-4 divide-y divide-line text-sm">
              <div className="flex justify-between gap-3 py-2.5">
                <dt className="text-mute">Machine class</dt>
                <dd className="text-right font-medium text-ink">
                  {page.specs.machineClass}
                </dd>
              </div>
              <div className="flex justify-between gap-3 py-2.5">
                <dt className="text-mute">Est. purchase price</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(page.specs.purchasePrice)}
                </dd>
              </div>
              <div className="flex justify-between gap-3 py-2.5">
                <dt className="text-mute">Accounting lifespan</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {page.specs.lifespanHours.toLocaleString()} hrs
                </dd>
              </div>
              <div className="flex justify-between gap-3 py-2.5">
                <dt className="text-mute">Power profile</dt>
                <dd className="text-right text-ink">{page.specs.typicalPowerNote}</dd>
              </div>
              <div className="py-2.5">
                <dt className="text-mute">Key wear consumables</dt>
                <dd className="mt-1 text-ink">{page.specs.keyConsumables}</dd>
              </div>
            </dl>
          </div>

          <div className="rounded-card border border-line bg-surface p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-bold text-ink">
              Wear parts & maintenance schedule
            </h2>
            <dl className="mt-4 divide-y divide-line">
              {page.maintenanceItems.map((item) => (
                <div key={item.part} className="py-3 first:pt-0 last:pb-0">
                  <dt className="text-sm font-semibold text-ink">
                    {item.part}{" "}
                    <span className="font-mono text-xs font-normal text-mute">
                      · {item.interval}
                    </span>
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-mute">
                    {item.impact}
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

        {/* Related */}
        {related.length > 0 && (
          <section className="no-print mt-10">
            <h2 className="mb-4 font-display text-lg font-bold text-ink">
              Use this rate in a quote calculator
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

  return (
    <>
      <SeoHead
        title={page.title}
        description={page.description}
        path={`/${page.slug}`}
        schemas={[appSchema, breadcrumbSchema, faqSchema]}
      />

      <nav className="no-print mb-5 flex flex-wrap items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        {hubLink ? (
          <Link href={hubLink.href} className="hover:text-accent">
            {page.categoryLabel}
          </Link>
        ) : (
          <span>{page.categoryLabel}</span>
        )}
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
              <strong className="font-semibold text-accent">Quick benchmark: </strong>
              {page.quickAnswerLead}
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-3">
              <div>
                <span className="text-xs text-mute">True cost / unit </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(defaultSummary.cost, sym)}
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Direct price </span>
                <span
                  className={`font-mono font-bold tabular-nums ${
                    defaultSummary.isDirectPrimary
                      ? "text-lg font-extrabold text-accent"
                      : "text-base text-ink"
                  }`}
                >
                  {formatMoney(defaultSummary.directPrice, sym)}
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">{chShort} price </span>
                <span
                  className={`font-mono font-extrabold tabular-nums ${
                    defaultSummary.isDirectPrimary
                      ? "text-base text-ink"
                      : "text-lg text-accent"
                  }`}
                >
                  {formatMoney(defaultSummary.etsyPrice, sym)}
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
                  <th className="py-2.5 pr-4 text-right">{chShort} price</th>
                  <th className="py-2.5 text-right">{chShort} profit / unit</th>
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
                      {formatMoney(row.costPerUnit, sym)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(row.directPrice, sym)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(row.etsyPrice, sym)}
                    </td>
                    <td className="py-3 text-right font-mono text-ok tabular-nums">
                      {formatMoney(row.etsyProfit, sym)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs text-mute">
            Direct prices exclude marketplace fees; {chShort} prices reflect{" "}
            {defaultSummary?.channelDescription ||
              "6.5% transaction + 3% processing + $0.25/order + $0.20/unit listing renewal"}
            {" "}Target margin: {page.defaults.targetMarginPct}%.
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
            Key cost factors to verify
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
