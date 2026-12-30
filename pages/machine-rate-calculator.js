import Link from "next/link";
import SeoHead from "../components/SeoHead";
import MachineRateTool from "../components/MachineRateTool";

export default function MachineRatePage() {
  return (
    <>
      <SeoHead
        title="Laser & 3D Printer Hourly Rate Calculator | Depreciation & Power | MakerPrice"
        description="Calculate the real operating cost per hour for diode, CO₂, and fiber lasers plus FDM and MSLA resin 3D printers—depreciation, electricity, maintenance, and overhead."
        path="/machine-rate-calculator"
      />

      <nav className="mb-5 flex items-center gap-2 text-xs text-mute">
        <Link href="/" className="hover:text-accent">
          MakerPrice
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-ink">Machine Rate Calculator</span>
      </nav>

      <section className="mb-8 max-w-3xl">
        <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl [text-wrap:balance]">
          Laser & 3D Printer Hourly Rate Calculator
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-mute">
          Don’t guess your per-minute machine rate. Calculate true hourly
          depreciation, power draw, maintenance reserves, and shop overhead for
          any diode, CO₂, fiber, FDM, or resin machine.
        </p>
      </section>

      <MachineRateTool />

      <section className="mt-12 rounded-card border border-line bg-surface p-6">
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
    </>
  );
}
