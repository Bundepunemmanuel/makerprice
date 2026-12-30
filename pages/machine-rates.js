import CategoryHubView from "../components/CategoryHubView";
import { MACHINE_PAGES } from "../lib/catalog";
import { calculateMachineRate, formatMoney } from "../lib/pricing";

export async function getStaticProps() {
  const cards = MACHINE_PAGES.map((m) => {
    const res = calculateMachineRate(m.specs);
    return {
      href: `/${m.slug}`,
      kicker: m.specs.machineClass.split("(")[0].trim(),
      badge: `${formatMoney(res.totalHourlyRate)}/hr floor`,
      title: m.shortTitle,
      summary: m.intro,
    };
  });

  const tableRows = MACHINE_PAGES.map((m) => {
    const res = calculateMachineRate(m.specs);
    return {
      href: `/${m.slug}`,
      label: m.shortTitle,
      values: [
        res.depreciationPerHour,
        res.electricityPerHour,
        res.maintenancePerHour,
        res.totalHourlyRate,
        m.specs.billedRate,
      ],
    };
  });

  return { props: { cards, tableRows } };
}

export default function MachineRatesHub({ cards, tableRows }) {
  return (
    <CategoryHubView
      title="Laser & 3D Printer Hourly Cost Directory | MakerPrice"
      description="Compare true hourly operating floors, tube/LCD wear, power draw, and shop billing rates across Bambu, Prusa, Elegoo, xTool, Glowforge, OMTech, and Fiber."
      path="/machine-rates"
      h1="Machine Hourly Rate Directory"
      leadText="Hardware-specific hourly operating calculators pre-loaded with realistic purchase prices, tube/LCD/nozzle lifespan hours, wattage draw, and annual maintenance schedules."
      cards={cards}
      tableTitle="Machine operating floors vs. suggested shop rates"
      tableSubtitle="Calculated at $0.16/kWh electricity from each machine's hardware profile (depreciation + power + maintenance + light overhead allocation)."
      tableColumns={["Machine", "Wear / hr", "Power / hr", "Maint. / hr", "Total Floor", "Suggested Billed"]}
      tableRows={tableRows}
      notesHeading="Operating floor vs. billed shop rate"
      notesBody="Your raw operating floor covers machine replacement, electricity, and parts—never running equipment for free. When quoting client jobs, commercial print farms and laser shops typically charge 2× to 4× raw floor to account for idle hours between orders, setup overhead, and equipment reinvestment."
      relatedHubs={[
        { href: "/laser-calculators", label: "Laser Engraving Calculators" },
        { href: "/3d-printing-calculators", label: "3D Printing Calculators" },
        { href: "/marketplace-fees", label: "Channel & Marketplace Fees" },
      ]}
    />
  );
}
