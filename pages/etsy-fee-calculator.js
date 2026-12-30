import Link from "next/link";
import SeoHead from "../components/SeoHead";
import EtsyFeeTool from "../components/EtsyFeeTool";
import {
  SALES_CHANNELS,
  calculateReverseChannelPrice,
  formatMoney,
} from "../lib/pricing";

function calcFeeBreakdown(salePrice, channelId) {
  const ch = SALES_CHANNELS[channelId];
  const fees = salePrice * (ch.percentFee / 100) + ch.fixedFee + ch.listingFee;
  return {
    fees,
    keep: salePrice - fees,
    pct: (fees / salePrice) * 100,
  };
}

export async function getStaticProps() {
  const sampleItemCost = 12;
  const sampleShipping = 6;
  const sampleTargets = [15, 30, 50].map((targetNet) => {
    const direct = calculateReverseChannelPrice({
      targetNet,
      itemCost: sampleItemCost,
      channelId: "direct",
      shippingCharged: sampleShipping,
    });
    const shopify = calculateReverseChannelPrice({
      targetNet,
      itemCost: sampleItemCost,
      channelId: "shopify",
      shippingCharged: sampleShipping,
    });
    const etsy = calculateReverseChannelPrice({
      targetNet,
      itemCost: sampleItemCost,
      channelId: "etsy",
      shippingCharged: sampleShipping,
    });
    const offsite = calculateReverseChannelPrice({
      targetNet,
      itemCost: sampleItemCost,
      channelId: "etsy_offsite",
      shippingCharged: sampleShipping,
    });
    return {
      targetNet,
      direct: direct.requiredSalePrice,
      shopify: shopify.requiredSalePrice,
      etsy: etsy.requiredSalePrice,
      offsite: offsite.requiredSalePrice,
    };
  });

  const saleTierRows = [10, 20, 50, 100].map((amount) => {
    const std = calcFeeBreakdown(amount, "etsy");
    const off12 = calcFeeBreakdown(amount, "etsy_offsite_12");
    const off15 = calcFeeBreakdown(amount, "etsy_offsite");
    return {
      amount,
      stdFees: std.fees,
      stdKeep: std.keep,
      off12Fees: off12.fees,
      off15Fees: off15.fees,
    };
  });

  const faqs = [
    {
      q: "How much does Etsy take from a $100 sale?",
      a: `On a $100 US sale (before shipping tax), standard Etsy fees total ${formatMoney(
        saleTierRows[3].stdFees
      )} (6.5% transaction + 3% processing + $0.25 order + $0.20 listing), leaving ${formatMoney(
        saleTierRows[3].stdKeep
      )}. If the order comes from Offsite Ads, total fees rise to ${formatMoney(
        saleTierRows[3].off12Fees
      )} (12%) or ${formatMoney(saleTierRows[3].off15Fees)} (15%).`,
    },
    {
      q: "How much does Etsy take from a $20 sale?",
      a: `On a $20 US sale, standard Etsy fees take ${formatMoney(
        saleTierRows[1].stdFees
      )} (~11.8%), leaving ${formatMoney(
        saleTierRows[1].stdKeep
      )} before material cost and shipping. With 15% Offsite Ads, total fees jump to ${formatMoney(
        saleTierRows[1].off15Fees
      )}.`,
    },
    {
      q: "How much does Etsy take from a $10 sale?",
      a: `On a $10 US sale, fixed fees hit harder: Etsy takes ${formatMoney(
        saleTierRows[0].stdFees
      )} (14.0%), leaving ${formatMoney(
        saleTierRows[0].stdKeep
      )}—or takes ${formatMoney(
        saleTierRows[0].off15Fees
      )} (29.0%) if triggered by 15% Offsite Ads.`,
    },
    {
      q: "How much is an Etsy shop per month (and what is the $29 setup fee)?",
      a: "Etsy Standard is $0/month. Optional Etsy Plus costs $10/month (giving 15 listing credits and $5 in Etsy Ads credit, without lowering transaction fees). Many new shops also see a one-time, non-refundable $15–$29 setup fee during onboarding depending on country.",
    },
    {
      q: "How much does Etsy charge per sale in 2026?",
      a: "For US sellers, every sale incurs 6.5% transaction fee + 3% payment processing + $0.25 per order + $0.20 listing renewal per unit sold—plus 12% or 15% if attributed to Offsite Ads.",
    },
    {
      q: "Does Etsy charge fees on shipping I collect from the buyer?",
      a: "Yes. Both the 6.5% transaction fee and the payment processing percentage apply to buyer-paid postage, so entering shipping charged prevents margin leaks on heavy or bulky orders.",
    },
  ];

  return { props: { sampleItemCost, sampleShipping, sampleTargets, saleTierRows, faqs } };
}

export default function EtsyFeePage({
  sampleItemCost = 12,
  sampleShipping = 6,
  sampleTargets = [],
  saleTierRows = [],
  faqs = [],
}) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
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
        title="Etsy Fee Calculator: How Much to Charge After Ads & Fees"
        description="See how much Etsy takes from $10, $20, $50, and $100 sales—and work backward to find exactly what to charge after fees, shipping, and Offsite Ads."
        path="/etsy-fee-calculator"
        schemas={[faqSchema]}
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">Etsy & Channel Fees</span>
      </nav>

      <section className="mb-8 max-w-4xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          How Much Must You Charge on Etsy to Keep Your Full Profit?
        </h1>
        {sampleTargets[1] && (
          <div className="mt-4 rounded-card border border-line border-l-4 border-l-accent bg-surface p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-ink sm:text-base">
              <strong className="font-semibold text-accent">Quick answer: </strong>
              To keep <strong className="font-semibold">$30 net profit</strong> on
              a {formatMoney(sampleItemCost)}-cost item with{" "}
              {formatMoney(sampleShipping)} buyer-paid shipping, you must charge
              much more on Etsy than on a direct invoice:
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-t border-line pt-3">
              <div>
                <span className="text-xs text-mute">Direct invoice </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(sampleTargets[1].direct)}
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Etsy US </span>
                <span className="font-mono text-base font-bold text-ink tabular-nums">
                  {formatMoney(sampleTargets[1].etsy)}
                </span>
              </div>
              <div>
                <span className="text-xs text-mute">Etsy Offsite Ads (15%) </span>
                <span className="font-mono text-lg font-extrabold text-accent tabular-nums">
                  {formatMoney(sampleTargets[1].offsite)}
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      <EtsyFeeTool />

      {/* Direct PAA table: How much does Etsy take from $10, $20, $50, $100? */}
      {saleTierRows.length > 0 && (
        <section className="mt-12 rounded-card border border-line bg-surface p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            How much does Etsy take from a $10, $20, $50, or $100 sale?
          </h2>
          <p className="mt-1.5 text-sm text-mute">
            Exact US fee deductions per single-unit order (6.5% transaction + 3%
            processing + $0.25 order + $0.20 listing renewal), before shipping.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                  <th className="py-2.5 pr-4">Sale price</th>
                  <th className="py-2.5 pr-4 text-right">Standard fees</th>
                  <th className="py-2.5 pr-4 text-right">You keep</th>
                  <th className="py-2.5 pr-4 text-right">Offsite Ads (12%)</th>
                  <th className="py-2.5 text-right">Offsite Ads (15%)</th>
                </tr>
              </thead>
              <tbody>
                {saleTierRows.map((row) => (
                  <tr
                    key={row.amount}
                    className="border-b border-line/70 last:border-0 hover:bg-canvas"
                  >
                    <td className="py-3 pr-4 font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(row.amount)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(row.stdFees)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-ok tabular-nums">
                      {formatMoney(row.stdKeep)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-warn tabular-nums">
                      {formatMoney(row.off12Fees)}
                    </td>
                    <td className="py-3 text-right font-mono text-bad tabular-nums">
                      {formatMoney(row.off15Fees)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Auto-computed channel comparison */}
      {sampleTargets.length > 0 && (
        <section className="mt-10 rounded-card border border-line bg-surface p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            Same profit, different listing price across channels
          </h2>
          <p className="mt-1.5 text-sm text-mute">
            Example for a single item costing {formatMoney(sampleItemCost)} to
            make with {formatMoney(sampleShipping)} buyer-paid shipping.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                  <th className="py-2.5 pr-4">Target net profit</th>
                  <th className="py-2.5 pr-4 text-right">Direct</th>
                  <th className="py-2.5 pr-4 text-right">Shopify</th>
                  <th className="py-2.5 pr-4 text-right">Etsy US</th>
                  <th className="py-2.5 text-right">Etsy Offsite (15%)</th>
                </tr>
              </thead>
              <tbody>
                {sampleTargets.map((row) => (
                  <tr
                    key={row.targetNet}
                    className="border-b border-line/70 last:border-0 hover:bg-canvas"
                  >
                    <td className="py-3 pr-4 font-semibold text-ok">
                      Keep {formatMoney(row.targetNet)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(row.direct)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(row.shopify)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(row.etsy)}
                    </td>
                    <td className="py-3 text-right font-mono text-warn tabular-nums">
                      {formatMoney(row.offsite)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      <section className="mt-10 rounded-card border border-line bg-surface p-6">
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

      <section className="mt-10">
        <h2 className="mb-4 font-display text-xl font-bold text-ink">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-line rounded-card border border-line bg-surface">
          {faqs.map((faq) => (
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
