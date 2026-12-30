import CategoryHubView from "../components/CategoryHubView";
import { getPagesByCategory } from "../lib/catalog";
import { calculateJobQuote, formatMoney } from "../lib/pricing";

export async function getStaticProps() {
  const pages = getPagesByCategory("3d");
  const cards = pages.map((p) => {
    const etsy = calculateJobQuote({ ...p.defaults, channel: "etsy" });
    return {
      href: `/${p.slug}`,
      kicker:
        p.defaults.printProcess === "resin"
          ? "MSLA Resin"
          : `${etsy.quantity} ${etsy.quantity === 1 ? "unit" : "units"} FDM`,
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

export default function ThreeDCalculatorsHub({ cards, tableRows }) {
  return (
    <CategoryHubView
      title="3D Printing Cost & Quoting Calculators | MakerPrice"
      description="Complete suite of 3D printing pricing tools—FDM, Bambu AMS purge waste, MSLA resin, lithophanes, Gridfinity, cosplay props, TPU/CF-Nylon, and farm batches."
      path="/3d-printing-calculators"
      h1="3D Printing Cost Calculators"
      leadText="Dedicated quoting calculators for single-color FDM, multi-color AMS/MMU purge waste, MSLA resin wash & cure consumables, specialty engineering filaments, and multi-unit print farm batches."
      cards={cards}
      tableTitle="Side-by-side 3D printing quote benchmarks"
      tableSubtitle="Live unit production cost, Direct price, and Etsy US selling price across every pre-loaded 3D print template."
      tableColumns={["Calculator", "Default Qty", "True Cost / Unit", "Direct Price", "Etsy Price"]}
      tableRows={tableRows}
      notesHeading="Key variables across 3D printing workflows"
      notesBody="Multi-color AMS/MMU prints often flush more filament into purge chutes than the model itself consumes—so separating Purge Waste from Model Grams reveals huge per-unit savings when batching full plates. Resin jobs depend heavily on IPA, gloves, and 2,000-hour LCD lifespan, while engineering filaments (TPU, ASA, PA6-CF) require adjustments for 500g/750g spool weights and slower speeds."
      relatedHubs={[
        { href: "/laser-calculators", label: "Laser Engraving Calculators" },
        { href: "/machine-rates", label: "Machine Hourly Rate Guides" },
        { href: "/marketplace-fees", label: "Channel & Marketplace Fees" },
      ]}
    />
  );
}
