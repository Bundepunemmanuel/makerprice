import CategoryHubView from "../components/CategoryHubView";
import { getPagesByCategory } from "../lib/catalog";
import { calculateJobQuote, formatMoney } from "../lib/pricing";

export async function getStaticProps() {
  const pages = getPagesByCategory("laser");
  const cards = pages.map((p) => {
    const etsy = calculateJobQuote({ ...p.defaults, channel: "etsy" });
    return {
      href: `/${p.slug}`,
      kicker: `${etsy.quantity} ${etsy.quantity === 1 ? "unit" : "units"} default`,
      badge: `${formatMoney(etsy.recommendedPricePerUnit)} Etsy`,
      title: p.shortTitle,
      summary: p.intro,
    };
  });

  const tableRows = pages.map((p) => {
    const d = calculateJobQuote({ ...p.defaults, channel: "direct" });
    const e = calculateJobQuote({ ...p.defaults, channel: "etsy" });
    return {
      href: `/${p.slug}`,
      label: p.shortTitle,
      values: [
        `${d.quantity}`,
        d.productionCostPerUnit,
        d.recommendedPricePerUnit,
        e.recommendedPricePerUnit,
      ],
    };
  });

  return { props: { cards, tableRows } };
}

export default function LaserCalculatorsHub({ cards, tableRows }) {
  return (
    <CategoryHubView
      title="Laser Engraving Pricing Calculators Directory | MakerPrice"
      description="All 25 specialized laser engraving calculators—tumblers, coasters, boards, lighters, cake toppers, earrings, journals, stamps, stencils, signage, and metal."
      path="/laser-calculators"
      h1="Laser Engraving Calculators"
      leadText="Pre-configured templates for diode, CO₂, and fiber laser jobs—covering blank costs, rotary alignment, sheet offcuts, spoilage buffers, and marketplace fees."
      cards={cards}
      tableTitle="Side-by-side laser job benchmark table"
      tableSubtitle="Live unit cost, Direct invoice quote, and Etsy US selling price using each calculator's default batch size."
      tableColumns={["Calculator", "Default Qty", "True Cost / Unit", "Direct Price", "Etsy Price"]}
      tableRows={tableRows}
      notesHeading="Choosing the right laser template"
      notesBody="Rotary items (tumblers and pint glasses) carry higher setup times and 10%–12% breakage buffers, while sheet-cut goods (Baltic birch ornaments, wood signs, keychains) depend heavily on nesting yield and transfer masking labor. Switch any calculator between Direct invoices, Craft Fair Square readers, Faire wholesale, and Etsy."
      relatedHubs={[
        { href: "/3d-printing-calculators", label: "3D Printing Calculators" },
        { href: "/machine-rates", label: "Machine Hourly Rate Guides" },
        { href: "/marketplace-fees", label: "Channel & Marketplace Fees" },
      ]}
    />
  );
}
