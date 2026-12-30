import Link from "next/link";
import SeoHead from "../components/SeoHead";

import { SITE_URL } from "../config";

export default function AboutPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About MakerPrice",
    url: `${SITE_URL}/about`,
  };

  return (
    <>
      <SeoHead
        title="About MakerPrice | Small-Shop Costing & Quote Tools"
        description="Why MakerPrice was built: helping independent laser engraving and 3D printing sellers price accurately, avoid hidden fee traps, and send clear quotes."
        path="/about"
        schemas={[schema]}
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">About</span>
      </nav>

      <section className="max-w-3xl space-y-6">
        <div>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
            About MakerPrice
          </h1>
          <p className="mt-3 text-base leading-relaxed text-mute">
            MakerPrice is a free collection of costing and quoting calculators
            built specifically for desktop laser engraving and 3D printing shops.
          </p>
        </div>

        <div className="rounded-card border border-line bg-surface p-6 space-y-4 text-sm leading-relaxed text-mute">
          <h2 className="font-display text-lg font-bold text-ink">
            Why this exists
          </h2>
          <p>
            Generic spreadsheets rarely account for the real-world details that
            make or break small fabrication shops: multi-color AMS purge waste,
            rotary setup on insulated tumblers, CO₂ tube replacement, resin IPA
            consumables, and marketplace fees charged on both item price and
            shipping.
          </p>
          <p>
            MakerPrice gives you one fast workspace to test your inputs, copy a
            clean text or PDF quote, share pre-filled calculations via URL, and
            double-check your true effective hourly wage before accepting an
            order.
          </p>
        </div>

        <div className="rounded-card border border-line bg-surface p-6 space-y-3 text-sm leading-relaxed text-mute">
          <h2 className="font-display text-lg font-bold text-ink">
            Accuracy & disclaimer
          </h2>
          <p>
            Default blank prices, hourly machine rates, waste buffers, and
            marketplace fee percentages are practical starting points—not tax,
            accounting, or legal advice. Always replace defaults with your real
            supplier invoices, local electricity rates, tax obligations, and
            current Etsy, Shopify, or payment-processor fee schedules.
          </p>
        </div>

        <div className="flex flex-wrap gap-4 pt-2 text-sm font-semibold">
          <Link href="/" className="text-accent hover:underline">
            Open Quote Builder →
          </Link>
          <Link href="/methodology" className="text-ink hover:text-accent hover:underline">
            Review Formulas →
          </Link>
        </div>
      </section>
    </>
  );
}
