import CategoryHubView from "../components/CategoryHubView";
import { getPagesByCategory } from "../lib/catalog";
import { calculateReverseChannelPrice, formatMoney } from "../lib/pricing";

export async function getStaticProps() {
  const channelPages = getPagesByCategory("channels");

  const cards = [
    {
      href: "/etsy-fee-calculator",
      kicker: "Etsy US / UK / CA & Offsite Ads",
      badge: "9.5%–24.5%",
      title: "Etsy Fee & Reverse Price Calculator",
      summary:
        "Break down $10–$100 Etsy deductions and reverse-solve the exact price needed after fees on item + shipping.",
    },
    ...channelPages.map((p) => {
      const chMap = {
        "craft-fair-pricing-calculator": "2.6% + $0.10",
        "shopify-vs-etsy-pricing-calculator": "2.9% + $0.30",
        "faire-wholesale-pricing-calculator": "15%–25%",
        "amazon-handmade-fee-calculator": "15% flat",
      };
      return {
        href: `/${p.slug}`,
        kicker: "Sales channel calculator",
        badge: chMap[p.slug] || "",
        title: p.shortTitle,
        summary: p.intro,
      };
    }),
  ];

  const sampleCost = 12;
  const sampleShipping = 6;
  const channels = [
    { id: "direct", href: "/etsy-fee-calculator", label: "Direct / Invoice (0%)" },
    { id: "craft_fair", href: "/craft-fair-pricing-calculator", label: "Craft Fair Square (2.6% + $0.10)" },
    { id: "shopify", href: "/shopify-vs-etsy-pricing-calculator", label: "Shopify Online (2.9% + $0.30)" },
    { id: "etsy", href: "/etsy-fee-calculator", label: "Etsy US Standard (9.5% + $0.45)" },
    { id: "amazon_handmade", href: "/amazon-handmade-fee-calculator", label: "Amazon Handmade (15% flat)" },
    { id: "faire", href: "/faire-wholesale-pricing-calculator", label: "Faire Wholesale (15% reorder)" },
    { id: "etsy_offsite", href: "/etsy-fee-calculator", label: "Etsy Offsite Ads (24.5% total)" },
  ];

  const tableRows = channels.map((ch) => {
    const res = calculateReverseChannelPrice({
      targetNet: 20,
      itemCost: sampleCost,
      channelId: ch.id,
      shippingCharged: sampleShipping,
    });
    return {
      href: ch.href,
      label: ch.label,
      values: [res.totalFees, `${res.effectiveFeePct.toFixed(1)}%`, res.requiredSalePrice],
    };
  });

  return { props: { cards, tableRows } };
}

export default function MarketplaceFeesHub({ cards, tableRows }) {
  return (
    <CategoryHubView
      title="Etsy, Shopify, Faire & Craft Fair Pricing Hub | MakerPrice"
      description="Compare marketplace fees across Etsy, Etsy Offsite Ads, Amazon Handmade, Faire Wholesale, Shopify, and Square Craft Fairs—with exact reverse pricing math."
      path="/marketplace-fees"
      h1="Channels & Marketplace Fee Calculators"
      leadText="Compare fee structures across marketplaces, wholesale portals, personal storefronts, and weekend markets—so you keep the exact same dollar profit regardless of where a buyer checks out."
      cards={cards}
      tableTitle="Required sale price to keep $20 net profit (across channels)"
      tableSubtitle="Modeled on a $12 production-cost item with $6 buyer-paid shipping (where marketplaces apply percentage fees to postage)."
      tableColumns={["Channel", "Platform Fees", "Effective Fee %", "Required Listing Price"]}
      tableRows={tableRows}
      notesHeading="Why single-margin percentages break across channels"
      notesBody="Using one fixed retail price across Etsy, Craft Fairs, Faire Wholesale, and Amazon Handmade forces your hourly wage to swing wildly. Reverse-calculating from your desired net profit ensures marketplace fees, shipping-fee deductions, and listing renewals are built into the sticker price on each channel."
      relatedHubs={[
        { href: "/laser-calculators", label: "Laser Engraving Calculators" },
        { href: "/3d-printing-calculators", label: "3D Printing Calculators" },
        { href: "/machine-rates", label: "Machine Hourly Rate Guides" },
      ]}
    />
  );
}
