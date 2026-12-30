import Link from "next/link";
import SeoHead from "../components/SeoHead";
import PricingCalculator from "../components/PricingCalculator";
import { getPagesByCategory } from "../lib/catalog";
import { SITE_URL } from "../config";

export default function Home() {
  const laserPages = getPagesByCategory("laser");
  const printPages = getPagesByCategory("3d");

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

  return (
    <>
      <SeoHead
        title="MakerPrice | Laser Engraving & 3D Printing Pricing Calculators"
        description="Calculate your true laser engraving and 3D printing costs—including waste, machine wear, AMS purge grams, labor, and Etsy fees—then export a clean quote."
        path="/"
        schemas={[websiteSchema]}
      />

      <section className="no-print mb-8 max-w-3xl">
        <div className="mb-2 text-xs font-medium text-mute">
          Laser engraving · 3D printing · Small-shop quoting
        </div>
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          Stop underpricing your laser and 3D printed jobs.
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">
          Enter your real blanks or filament, purge waste, machine time, labor,
          and Etsy or direct fees. See your true break-even floor, effective
          hourly wage, and bulk discount tiers in seconds.
        </p>
      </section>

      <PricingCalculator showModeSwitch pagePath="/" />

      {/* Dedicated Calculator Clusters */}
      <section className="no-print mt-14 grid grid-cols-1 gap-10 lg:grid-cols-2">
        <div>
          <div className="mb-4 border-b border-line pb-3">
            <h2 className="font-display text-xl font-bold text-ink">
              Laser Engraving Calculators
            </h2>
            <p className="mt-1 text-sm text-mute">
              Pre-loaded with typical blank costs, rotary/prep labor, and waste
              buffers for common laser shop jobs.
            </p>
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
          <div className="mb-4 border-b border-line pb-3">
            <h2 className="font-display text-xl font-bold text-ink">
              3D Printing Calculators
            </h2>
            <p className="mt-1 text-sm text-mute">
              Covers single-color FDM, multi-color AMS/MMU purge waste, MSLA
              resin consumables, and batch quotes.
            </p>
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

      {/* Supporting Utilities */}
      <section className="no-print mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Link
          href="/machine-rate-calculator"
          className="group rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent"
        >
          <div className="text-xs font-medium text-mute">Shared utility</div>
          <div className="mt-1 font-display text-lg font-bold text-ink group-hover:text-accent">
            Machine Hourly Rate Calculator →
          </div>
          <p className="mt-2 text-sm text-mute">
            Find the real depreciation, electricity, and maintenance cost per
            hour for diode, CO₂, fiber, FDM, and resin machines.
          </p>
        </Link>
        <Link
          href="/etsy-fee-calculator"
          className="group rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent"
        >
          <div className="text-xs font-medium text-mute">Shared utility</div>
          <div className="mt-1 font-display text-lg font-bold text-ink group-hover:text-accent">
            Etsy & Channel Fee Reverse Calculator →
          </div>
          <p className="mt-2 text-sm text-mute">
            See exactly what to charge on Etsy, Offsite Ads, Shopify, or Square
            so you keep the same dollar profit per order.
          </p>
        </Link>
      </section>
    </>
  );
}
