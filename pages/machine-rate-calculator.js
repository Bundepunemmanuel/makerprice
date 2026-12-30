import Link from "next/link";
import SeoHead from "../components/SeoHead";
import MachineRateTool from "../components/MachineRateTool";
import {
  MACHINE_PRESETS,
  calculateMachineRate,
  formatMoney,
} from "../lib/pricing";

const RATE_FAQS = [
  {
    q: "Why shouldn't I only count electricity cost per hour?",
    a: "A 3D printer or diode laser only pulls $0.02–$0.08/hr in electricity. The real expense is depreciation (eventually replacing the tube, LCD, or whole machine), nozzles, belts, lenses, and shop space.",
  },
  {
    q: "What is the difference between hourly floor and billed shop rate?",
    a: "Your hourly floor is pure break-even operating cost. Your billed shop rate (2× to 3× floor or higher for in-demand lasers) earns a return on your equipment investment and covers idle hours between orders.",
  },
  {
    q: "How long do CO₂ laser tubes and MSLA LCD screens last?",
    a: "Typical CO₂ glass tubes last 2,000–5,000 operating hours depending on power levels; monochrome MSLA LCD screens average ~2,000 UV hours before dimming or failing.",
  },
  {
    q: "How much electricity does a 3D printer or laser use per hour?",
    a: "At $0.16/kWh, a typical 140W FDM 3D printer costs ~$0.02/hr and a 450W CO₂ laser setup (with chiller/exhaust) runs ~$0.07/hr—small compared to wear and replacement reserves.",
  },
  {
    q: "How much per hour should I charge for a diode vs. CO₂ vs. fiber laser?",
    a: "Common small-shop billed rates run ~$6–$12/hr for diode lasers, ~$15–$30/hr for CO₂ lasers, and $20–$45+/hr for fiber/MOPA lasers—or roughly $0.25–$1.00+ per active run minute.",
  },
];

export async function getStaticProps() {
  const rows = Object.values(MACHINE_PRESETS).map((preset) => {
    const res = calculateMachineRate(preset);
    return {
      id: preset.id,
      label: preset.label,
      purchasePrice: preset.purchasePrice,
      depreciation: res.depreciationPerHour,
      electricity: res.electricityPerHour,
      maintenance: res.maintenancePerHour,
      floor: res.totalHourlyRate,
      billedRate: preset.defaultHourlyRate,
    };
  });
  return { props: { rows } };
}

export default function MachineRatePage({ rows = [] }) {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: RATE_FAQS.map((f) => ({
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
        title="How Much Per Hour for Laser or 3D Printer? (Rate Calc)"
        description="Find your exact hourly machine cost—depreciation, electricity, maintenance, and overhead—for diode, CO₂, fiber lasers, FDM, AMS, and resin 3D printers."
        path="/machine-rate-calculator"
        schemas={[faqSchema]}
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">Machine Rate Calculator</span>
      </nav>

      <section className="mb-8 max-w-4xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          How Much Per Hour Should You Charge for Your Machine?
        </h1>
        {rows.length > 0 && (
          <div className="mt-4 rounded-card border border-line border-l-4 border-l-accent bg-surface p-4 sm:p-5">
            <p className="text-sm leading-relaxed text-ink sm:text-base">
              <strong className="font-semibold text-accent">Quick answer: </strong>
              Power is only pennies per hour—tube, LCD, and nozzle wear drive
              your real operating floor. Typical billed shop rates sit well above
              raw cost:
            </p>
            <div className="mt-3 flex flex-wrap items-baseline gap-x-5 gap-y-2 border-t border-line pt-3 text-xs sm:text-sm">
              {rows
                .filter((r) => ["diode", "co2", "fdm", "resin"].includes(r.id))
                .map((r) => (
                  <div key={r.id}>
                    <span className="text-mute">
                      {r.id === "diode"
                        ? "Diode"
                        : r.id === "co2"
                        ? "CO₂"
                        : r.id === "fdm"
                        ? "FDM"
                        : "Resin"}
                      :{" "}
                    </span>
                    <span className="font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(r.floor)} floor
                    </span>
                    <span className="text-mute"> → </span>
                    <span className="font-mono font-bold text-accent tabular-nums">
                      {formatMoney(r.billedRate)}/hr
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </section>

      <MachineRateTool />

      {/* Auto-computed reference table across machine types */}
      {rows.length > 0 && (
        <section className="mt-12 rounded-card border border-line bg-surface p-5 sm:p-6">
          <h2 className="font-display text-lg font-bold text-ink">
            Typical machine hourly cost floors vs. billed shop rates
          </h2>
          <p className="mt-1.5 text-sm text-mute">
            Raw operating floors calculated from each preset at $0.16/kWh (before
            rent/overhead), compared with typical billed shop rates.
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-sm">
              <thead>
                <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                  <th className="py-2.5 pr-4">Machine type</th>
                  <th className="py-2.5 pr-4 text-right">Wear / hr</th>
                  <th className="py-2.5 pr-4 text-right">Power / hr</th>
                  <th className="py-2.5 pr-4 text-right">Maint. / hr</th>
                  <th className="py-2.5 pr-4 text-right">Floor / hr</th>
                  <th className="py-2.5 text-right">Typical billed</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr
                    key={r.id}
                    className="border-b border-line/70 last:border-0 hover:bg-canvas"
                  >
                    <td className="py-3 pr-4">
                      <div className="font-medium text-ink">{r.label}</div>
                      <div className="text-xs text-mute">
                        Est. {formatMoney(r.purchasePrice)} purchase
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(r.depreciation)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(r.electricity)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(r.maintenance)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono font-semibold text-ink tabular-nums">
                      {formatMoney(r.floor)}
                    </td>
                    <td className="py-3 text-right font-mono text-accent tabular-nums">
                      {formatMoney(r.billedRate)}/hr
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
          Formula used
        </h2>
        <div className="mt-3 rounded-lg bg-canvas p-4 font-mono text-xs text-ink sm:text-sm">
          Hourly Floor = (Purchase Price ÷ Lifespan Hours) + (Watts ÷ 1000 × $/kWh) + (Annual Maintenance ÷ Annual Hours) + Shop Overhead/hr
        </div>
        <p className="mt-3 text-sm leading-relaxed text-mute">
          Your break-even floor ensures every hour of machine wear pays for the
          next tube, LCD screen, nozzle, belt, or replacement machine. When your
          machines are booked out, multiply that floor by 2× to 3× so busy print
          or laser time earns a healthy return on equipment capital.
        </p>
      </section>

      <section className="mt-10">
        <h2 className="mb-4 font-display text-xl font-bold text-ink">
          Frequently asked questions
        </h2>
        <div className="divide-y divide-line rounded-card border border-line bg-surface">
          {RATE_FAQS.map((faq) => (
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
