import Link from "next/link";
import SeoHead from "../components/SeoHead";

import { SITE_URL } from "../config";

export default function MethodologyPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Pricing Methodology & Formulas",
    url: `${SITE_URL}/methodology`,
  };

  return (
    <>
      <SeoHead
        title="Pricing Methodology & Formulas | MakerPrice"
        description="Exact formulas MakerPrice uses for laser and 3D print pricing: waste buffers, machine depreciation, setup amortization, margin vs. markup, and channel fees."
        path="/methodology"
        schemas={[schema]}
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">Methodology</span>
      </nav>

      <section className="mb-8 max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
          Pricing Methodology & Formulas
        </h1>
        <p className="mt-3 text-base leading-relaxed text-mute">
          Every number on MakerPrice uses standard unit-economics math with zero
          hidden multipliers. Here are the exact equations and assumptions behind
          the calculators.
        </p>
      </section>

      <div className="space-y-6">
        <section className="rounded-card border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            01. Production cost floor per unit
          </h2>
          <div className="mt-3 rounded-lg bg-canvas p-4 font-mono text-xs text-ink sm:text-sm">
            Unit Cost = (Material × (1 + Waste%)) + (Machine Cost × (1 + Waste%)) + ((Setup ÷ Qty + Labor) ÷ 60 × Labor Rate) + Packaging & Extras
          </div>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Notice that the waste/failure buffer applies to <strong>both</strong>{" "}
            material and machine time—when a tumbler or 6-hour print fails, you
            lose the blank or filament <em>and</em> the machine hours spent
            running it.
          </p>
        </section>

        <section className="rounded-card border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            02. Margin vs. markup (why we divide)
          </h2>
          <div className="mt-3 rounded-lg bg-canvas p-4 font-mono text-xs text-ink sm:text-sm">
            Sale Price = (Unit Cost + Listing Fee/Unit + (Order Fixed Fee + Shipping × Fee%) ÷ Qty) ÷ (1 − Channel Fee% − Target Margin%)
          </div>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            Most beginners multiply costs by 1.4 expecting a 40% profit margin,
            which actually produces only 28.6% gross margin before fees. Dividing
            by <span className="font-mono text-ink">(1 − Fee% − Margin%)</span>{" "}
            solves directly for the true share of the sale price you keep.
          </p>
        </section>

        <section className="rounded-card border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            03. Multi-color purge waste & resin consumables
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            For multi-color FDM (Bambu AMS, Prusa MMU), purged filament and prime
            towers are summed directly with model grams before dividing by net
            spool weight. For MSLA resin, liquid resin cost is computed from
            slicer mL divided by bottle volume, while IPA, gloves, paper towels,
            and FEP film belong in the per-job consumables input.
          </p>
        </section>

        <section className="rounded-card border border-line bg-surface p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            04. Effective hourly wage
          </h2>
          <div className="mt-3 rounded-lg bg-canvas p-4 font-mono text-xs text-ink sm:text-sm">
            Effective Wage = (Order Net Profit + Order Labor Budget) ÷ Total Hands-On Hours
          </div>
          <p className="mt-3 text-sm leading-relaxed text-mute">
            This tells you what the entire job actually pays you per hour of
            your own active time (designing, slicing, loading, weeding, washing,
            and packing)—including the profit margin earned on top of your base
            wage.
          </p>
        </section>
      </div>
    </>
  );
}
