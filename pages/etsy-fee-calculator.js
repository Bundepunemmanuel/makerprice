import Link from "next/link";
import SeoHead from "../components/SeoHead";
import EtsyFeeTool from "../components/EtsyFeeTool";

export default function EtsyFeePage() {
  return (
    <>
      <SeoHead
        title="Etsy Fee & Reverse Pricing Calculator for Makers | MakerPrice"
        description="Find out exactly what to charge on Etsy, Etsy Offsite Ads, Shopify, or Square craft fairs so you keep your full target profit after fees on item and shipping."
        path="/etsy-fee-calculator"
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">Etsy & Channel Fees</span>
      </nav>

      <section className="mb-8 max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          Etsy & Channel Fee Reverse Calculator
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">
          Work backward from the profit you actually want to keep. Compare
          required listing prices across Direct invoices, Craft Fairs, Shopify,
          standard Etsy fees, and Etsy Offsite Ads.
        </p>
      </section>

      <EtsyFeeTool />

      <section className="mt-12 rounded-card border border-line bg-surface p-6">
        <h2 className="font-display text-lg font-bold text-ink">
          Notes on marketplace fee rates
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Presets cover US Etsy (6.5% transaction + 3% processing + $0.25/order +
          $0.20/unit listing renewal), Offsite Ads (15% under $10k/yr or 12% at
          $10k+/yr), UK Etsy (includes 4% processing and 0.48% regulatory
          operating fee), and Canada Etsy (includes 3% domestic processing and
          0.50% regulatory operating fee). Because Etsy charges percentage fees on
          buyer-paid postage too, entering shipping charged prevents margin
          leaks. Note that UK processing fees are also subject to VAT and
          international currency conversion adds 2.5%.
        </p>
      </section>
    </>
  );
}
