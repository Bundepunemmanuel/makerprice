import Link from "next/link";
import SeoHead from "../components/SeoHead";
import PricingCalculator from "../components/PricingCalculator";
import { getPagesByCategory } from "../lib/catalog";
import { calculateJobQuote, formatMoney } from "../lib/pricing";
import { SITE_URL } from "../config";

const HOME_FAQS = [
  {
    q: "Why do most laser and 3D printing sellers underprice their work?",
    a: "Simple rules of thumb like '3× blank cost' or '3× filament weight' ignore setup/design time, machine wear, failed prints, consumables, and marketplace fees. On Etsy, fees alone remove roughly 10%–24% of the gross sale.",
  },
  {
    q: "What profit margin should a laser engraving or 3D print shop target?",
    a: "Most healthy small shops target 35%–50% net profit margin after paying themselves a real hourly labor rate and covering machine depreciation. Anything under 25% leaves little cash for broken parts or slow months.",
  },
  {
    q: "How do Etsy fees affect my selling price?",
    a: "US Etsy charges 6.5% transaction + 3% payment processing + $0.25/order + $0.20 per unit listing renewal—and applies percentage fees to buyer-paid shipping too. With Offsite Ads, total percentage fees jump to 21.5%–24.5%.",
  },
  {
    q: "Does this calculator save my shop rates or require an account?",
    a: "No login needed. Click Save defaults inside the calculator to store your currency, hourly rates, margin, waste buffer, and shop name locally in your browser.",
  },
];

export async function getStaticProps() {
  const sampleJobs = [
    {
      label: "Custom engraved 20 oz tumbler",
      href: "/tumbler-engraving-calculator",
      input: {
        mode: "laser",
        blankCost: 9.5,
        packagingCost: 1.6,
        extrasCost: 0.45,
        wastePct: 10,
        machineMinutes: 14,
        machineHourlyRate: 18,
        setupMinutes: 18,
        laborMinutes: 8,
        laborHourlyRate: 28,
        quantity: 1,
        targetMarginPct: 40,
      },
    },
    {
      label: "Engraved slate coaster (4-pack)",
      href: "/slate-coaster-calculator",
      input: {
        mode: "laser",
        blankCost: 4.8,
        packagingCost: 0.9,
        extrasCost: 0.35,
        wastePct: 6,
        machineMinutes: 16,
        machineHourlyRate: 8,
        setupMinutes: 10,
        laborMinutes: 6,
        laborHourlyRate: 25,
        quantity: 1,
        targetMarginPct: 45,
      },
    },
    {
      label: "Single-color FDM part (85g, 3.5 hrs)",
      href: "/3d-printing-cost-calculator",
      input: {
        mode: "3d",
        printProcess: "fdm",
        filamentGrams: 85,
        purgeGrams: 0,
        spoolGrams: 1000,
        spoolPrice: 22,
        packagingCost: 0.9,
        extrasCost: 0.25,
        wastePct: 8,
        machineMinutes: 210,
        machineHourlyRate: 1.5,
        setupMinutes: 12,
        laborMinutes: 6,
        laborHourlyRate: 25,
        quantity: 1,
        targetMarginPct: 45,
      },
    },
    {
      label: "4-color AMS print (65g + 115g purge)",
      href: "/multicolor-ams-cost-calculator",
      input: {
        mode: "3d",
        printProcess: "fdm",
        filamentGrams: 65,
        purgeGrams: 115,
        spoolGrams: 1000,
        spoolPrice: 24,
        packagingCost: 1.0,
        extrasCost: 0.25,
        wastePct: 10,
        machineMinutes: 420,
        machineHourlyRate: 2.25,
        setupMinutes: 15,
        laborMinutes: 8,
        laborHourlyRate: 25,
        quantity: 1,
        targetMarginPct: 45,
      },
    },
  ].map((job) => {
    const direct = calculateJobQuote({ ...job.input, channel: "direct" });
    const etsy = calculateJobQuote({ ...job.input, channel: "etsy" });
    return {
      label: job.label,
      href: job.href,
      cost: direct.productionCostPerUnit,
      directPrice: direct.recommendedPricePerUnit,
      etsyPrice: etsy.recommendedPricePerUnit,
      etsyProfit: etsy.netProfitPerUnit,
    };
  });

  return { props: { sampleJobs } };
}

export default function Home({ sampleJobs = [] }) {
  const laserPages = getPagesByCategory("laser");
  const printPages = getPagesByCategory("3d");
  const channelPages = getPagesByCategory("channels");
  const machinePages = getPagesByCategory("machines");

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "MakerPrice",
    url: SITE_URL,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Any",
    description:
      "Free pricing and quote calculators for laser engraving and 3D printing shops.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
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
        title="Stop Underpricing Laser & 3D Print Jobs | Free Calculator"
        description="Calculate exact laser engraving and 3D printing prices—including waste, AMS purge grams, machine wear, labor, and Etsy fees—then export a PDF quote."
        path="/"
        schemas={[websiteSchema, faqSchema]}
      />

      <section className="no-print mb-8 max-w-4xl">
        <div className="mb-2 text-xs font-medium text-mute">
          Laser engraving · 3D printing · Small-shop quoting
        </div>
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          Stop underpricing your laser and 3D printed jobs.
        </h1>
        {sampleJobs.length >= 4 && (
          <div className="mt-4 rounded-card border border-line border-l-4 border-l-accent bg-surface p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-ink sm:text-base">
              <strong className="font-semibold text-accent">The real gap: </strong>
              Multiplying blanks or filament by 3× forgets setup, wear, purge
              waste, failed jobs, and Etsy fees. On typical single-unit orders,
              real Etsy selling prices are much higher than most beginners guess:
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-3 text-xs sm:text-sm">
              <div>
                <span className="text-mute">20 oz tumbler: </span>
                <span className="font-mono font-semibold text-ink tabular-nums">
                  {formatMoney(sampleJobs[0].cost)} cost →{" "}
                </span>
                <span className="font-mono font-bold text-accent tabular-nums">
                  {formatMoney(sampleJobs[0].etsyPrice)} Etsy
                </span>
              </div>
              <div>
                <span className="text-mute">85g FDM print: </span>
                <span className="font-mono font-semibold text-ink tabular-nums">
                  {formatMoney(sampleJobs[2].cost)} cost →{" "}
                </span>
                <span className="font-mono font-bold text-accent tabular-nums">
                  {formatMoney(sampleJobs[2].etsyPrice)} Etsy
                </span>
              </div>
              <div>
                <span className="text-mute">4-color AMS print: </span>
                <span className="font-mono font-semibold text-ink tabular-nums">
                  {formatMoney(sampleJobs[3].cost)} cost →{" "}
                </span>
                <span className="font-mono font-bold text-accent tabular-nums">
                  {formatMoney(sampleJobs[3].etsyPrice)} Etsy
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      <PricingCalculator showModeSwitch pagePath="/" />

      {/* Dedicated Calculator Clusters */}
      <section className="no-print mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 flex items-end justify-between gap-3 border-b border-line pb-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                Laser Engraving Calculators
              </h2>
              <p className="mt-1 text-sm text-mute">
                Pre-loaded with typical blank costs, rotary/prep labor, and
                waste buffers for common laser shop jobs.
              </p>
            </div>
            <Link
              href="/laser-calculators"
              className="shrink-0 text-xs font-semibold text-accent hover:underline"
            >
              View directory →
            </Link>
          </div>
          <div className="divide-y divide-line rounded-card border border-line bg-surface">
            {laserPages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-canvas"
              >
                <div>
                  <div className="text-sm font-semibold text-ink group-hover:text-accent">
                    {page.name}
                  </div>
                  <div className="mt-0.5 text-xs text-mute line-clamp-1">
                    {page.intro}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-sm text-mute group-hover:text-accent">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-4 flex items-end justify-between gap-3 border-b border-line pb-3">
            <div>
              <h2 className="font-display text-xl font-bold text-ink">
                3D Printing Calculators
              </h2>
              <p className="mt-1 text-sm text-mute">
                Covers single-color FDM, multi-color AMS/MMU purge waste, MSLA
                resin consumables, and batch quotes.
              </p>
            </div>
            <Link
              href="/3d-printing-calculators"
              className="shrink-0 text-xs font-semibold text-accent hover:underline"
            >
              View directory →
            </Link>
          </div>
          <div className="divide-y divide-line rounded-card border border-line bg-surface">
            {printPages.map((page) => (
              <Link
                key={page.slug}
                href={`/${page.slug}`}
                className="group flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-canvas"
              >
                <div>
                  <div className="text-sm font-semibold text-ink group-hover:text-accent">
                    {page.name}
                  </div>
                  <div className="mt-0.5 text-xs text-mute line-clamp-1">
                    {page.intro}
                  </div>
                </div>
                <span className="shrink-0 font-mono text-sm text-mute group-hover:text-accent">
                  →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Supporting Utilities & Sales Channel Calculators */}
      <section className="no-print mt-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              Channels, Fees & Shop Rate Calculators
            </h2>
            <p className="mt-1 text-sm text-mute">
              Compare Etsy, Amazon Handmade, Faire Wholesale, Shopify, and Craft
              Fair booth pricing—and calculate true hourly machine cost.
            </p>
          </div>
          <Link
            href="/marketplace-fees"
            className="shrink-0 text-xs font-semibold text-accent hover:underline"
          >
            All fee calculators →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Link
            href="/machine-rate-calculator"
            className="group rounded-card border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <div className="text-xs font-medium text-mute">Shared utility</div>
            <div className="mt-1 font-display text-base font-bold text-ink group-hover:text-accent">
              Machine Hourly Rate Calculator →
            </div>
            <p className="mt-2 text-sm text-mute line-clamp-2">
              Calculate depreciation, electricity, and maintenance cost per hour
              for any laser or 3D printer.
            </p>
          </Link>
          <Link
            href="/etsy-fee-calculator"
            className="group rounded-card border border-line bg-surface p-5 transition-colors hover:border-accent"
          >
            <div className="text-xs font-medium text-mute">Shared utility</div>
            <div className="mt-1 font-display text-base font-bold text-ink group-hover:text-accent">
              Etsy & Channel Fee Reverse Calculator →
            </div>
            <p className="mt-2 text-sm text-mute line-clamp-2">
              See what Etsy takes from $10–$100 sales and solve what to charge
              to keep your full profit.
            </p>
          </Link>
          {channelPages.map((page) => (
            <Link
              key={page.slug}
              href={`/${page.slug}`}
              className="group rounded-card border border-line bg-surface p-5 transition-colors hover:border-accent"
            >
              <div className="text-xs font-medium text-mute">
                {page.categoryLabel}
              </div>
              <div className="mt-1 font-display text-base font-bold text-ink group-hover:text-accent">
                {page.shortTitle} Calculator →
              </div>
              <p className="mt-2 text-sm text-mute line-clamp-2">
                {page.intro}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* Hardware-Specific Machine Rate Directory */}
      <section className="no-print mt-12">
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3 border-b border-line pb-3">
          <div>
            <h2 className="font-display text-xl font-bold text-ink">
              Machine Hourly Operating Cost Guides
            </h2>
            <p className="mt-1 text-sm text-mute">
              Hardware-specific depreciation, wattage draw, and maintenance
              calculators for popular lasers and 3D printers.
            </p>
          </div>
          <Link
            href="/machine-rates"
            className="shrink-0 text-xs font-semibold text-accent hover:underline"
          >
            Compare all machines →
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {machinePages.map((m) => (
            <Link
              key={m.slug}
              href={`/${m.slug}`}
              className="group rounded-card border border-line bg-surface p-4 transition-colors hover:border-accent"
            >
              <div className="text-xs text-mute">
                {m.specs.machineClass.split("(")[0].trim()}
              </div>
              <div className="mt-1 text-sm font-semibold text-ink group-hover:text-accent">
                {m.shortTitle} Cost / Hr →
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Quick Price Benchmark Overview */}
      {sampleJobs.length > 0 && (
        <section className="no-print mt-12 rounded-card border border-line bg-surface p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            Typical laser & 3D print price benchmarks (single unit)
          </h2>
          <p className="mt-1.5 text-sm text-mute">
            Calculated live from the same engine—comparing direct invoice pricing
            against US Etsy fees. Click any row to customize the numbers.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                  <th className="py-2.5 pr-4">Job</th>
                  <th className="py-2.5 pr-4 text-right">True cost</th>
                  <th className="py-2.5 pr-4 text-right">Direct price</th>
                  <th className="py-2.5 pr-4 text-right">Etsy price</th>
                  <th className="py-2.5 text-right">Net profit (Etsy)</th>
                </tr>
              </thead>
              <tbody>
                {sampleJobs.map((job) => (
                  <tr
                    key={job.href}
                    className="border-b border-line/70 last:border-0 hover:bg-canvas"
                  >
                    <td className="py-3 pr-4">
                      <Link
                        href={job.href}
                        className="font-medium text-ink hover:text-accent hover:underline"
                      >
                        {job.label} →
                      </Link>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(job.cost)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(job.directPrice)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(job.etsyPrice)}
                    </td>
                    <td className="py-3 text-right font-mono text-ok tabular-nums">
                      {formatMoney(job.etsyProfit)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* How pricing works */}
      <section className="no-print mt-10 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-card border border-line bg-surface p-5">
          <div className="font-mono text-xs font-semibold text-accent">01</div>
          <h3 className="mt-1 font-display text-base font-bold text-ink">
            True production floor
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Add real blanks or filament (including AMS purge waste), consumables,
            a failure buffer, machine wear, and amortized design setup.
          </p>
        </div>
        <div className="rounded-card border border-line bg-surface p-5">
          <div className="font-mono text-xs font-semibold text-accent">02</div>
          <h3 className="mt-1 font-display text-base font-bold text-ink">
            Margin + channel fees
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Divide by <span className="font-mono text-xs text-ink">(1 − Fee% − Margin%)</span> so Etsy,
            Offsite Ads, Shopify, or Square fees never eat into your profit.
          </p>
        </div>
        <div className="rounded-card border border-line bg-surface p-5">
          <div className="font-mono text-xs font-semibold text-accent">03</div>
          <h3 className="mt-1 font-display text-base font-bold text-ink">
            Bulk & client-ready quote
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-mute">
            Verify your effective hourly wage across 1–100 units, save your shop
            defaults locally, and copy a quote or print a clean PDF.
          </p>
        </div>
      </section>

      {/* Homepage FAQs */}
      <section className="no-print mt-10">
        <h2 className="mb-4 font-display text-xl font-bold text-ink">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-line rounded-card border border-line bg-surface">
          {HOME_FAQS.map((faq) => (
            <div key={faq.q} className="p-5 sm:p-6">
              <h3 className="text-sm font-semibold text-ink">{faq.q}</h3>
              <p className="mt-2 text-sm leading-relaxed text-mute">{faq.a}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
