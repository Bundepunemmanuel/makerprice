import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { MACHINE_PRESETS, calculateMachineRate, formatMoney } from "../lib/pricing";

export default function MachineRateTool({ initialPreset = "co2", initialInputs = null }) {
  const buildInputs = (id, custom) => {
    const p = MACHINE_PRESETS[id] || MACHINE_PRESETS.co2;
    return {
      purchasePrice: custom?.purchasePrice ?? p.purchasePrice,
      lifespanHours: custom?.lifespanHours ?? p.lifespanHours,
      wattage: custom?.wattage ?? p.wattage,
      electricityRate: custom?.electricityRate ?? p.electricityRate,
      annualMaintenance: custom?.annualMaintenance ?? p.annualMaintenance,
      annualHours: custom?.annualHours ?? p.annualHours,
      overheadPerHour: custom?.overheadPerHour ?? (p.mode === "laser" ? 2.0 : 0.5),
    };
  };

  const [presetId, setPresetId] = useState(initialInputs ? "custom" : initialPreset);
  const [inputs, setInputs] = useState(() => buildInputs(initialPreset, initialInputs));

  useEffect(() => {
    setPresetId(initialInputs ? "custom" : initialPreset);
    setInputs(buildInputs(initialPreset, initialInputs));
  }, [initialPreset, initialInputs]);

  const applyPreset = (id) => {
    const p = MACHINE_PRESETS[id];
    if (!p) return;
    setPresetId(id);
    setInputs(buildInputs(id, null));
  };

  const result = useMemo(() => calculateMachineRate(inputs), [inputs]);
  const suggestedCharge = Math.max(result.totalHourlyRate * 2.5, result.totalHourlyRate + 1);

  const setField = (key, val) => setInputs((prev) => ({ ...prev, [key]: val }));

  return (
    <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
      <div className="rounded-card border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
        <div className="mb-4 text-xs font-semibold text-ink">
          Load a machine preset
        </div>
        <div className="mb-6 flex flex-wrap gap-2">
          {Object.values(MACHINE_PRESETS).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                presetId === p.id
                  ? "border-accent bg-accentSoft text-accent"
                  : "border-line bg-canvas text-mute hover:text-ink"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink">
              Machine purchase price ($)
            </span>
            <input
              type="number"
              inputMode="decimal"
              value={inputs.purchasePrice}
              onChange={(e) => setField("purchasePrice", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink">
              Expected lifespan (hours)
            </span>
            <input
              type="number"
              inputMode="numeric"
              value={inputs.lifespanHours}
              onChange={(e) => setField("lifespanHours", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink">
              Average power draw (watts)
            </span>
            <input
              type="number"
              inputMode="numeric"
              value={inputs.wattage}
              onChange={(e) => setField("wattage", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink">
              Electricity cost ($/kWh)
            </span>
            <input
              type="number"
              inputMode="decimal"
              step="0.01"
              value={inputs.electricityRate}
              onChange={(e) => setField("electricityRate", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink">
              Annual maintenance / repairs ($)
            </span>
            <input
              type="number"
              inputMode="decimal"
              value={inputs.annualMaintenance}
              onChange={(e) => setField("annualMaintenance", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-ink">
              Running hours per year
            </span>
            <input
              type="number"
              inputMode="numeric"
              value={inputs.annualHours}
              onChange={(e) => setField("annualHours", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-1 block text-xs font-medium text-ink">
              Shop overhead / exhaust / software allocation ($/hr)
            </span>
            <input
              type="number"
              inputMode="decimal"
              step="0.25"
              value={inputs.overheadPerHour}
              onChange={(e) => setField("overheadPerHour", e.target.value)}
              className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
            />
          </label>
        </div>
      </div>

      <div className="rounded-card border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
        <div className="border-b border-line pb-4">
          <div className="text-xs font-medium text-mute">
            True break-even machine cost
          </div>
          <div className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ink tabular-nums">
            {formatMoney(result.totalHourlyRate)}
            <span className="ml-1 text-lg font-semibold text-mute">/hr</span>
          </div>
          <div className="mt-2 font-mono text-xs text-mute tabular-nums">
            {formatMoney(result.totalHourlyRate / 60)} per minute operating floor
          </div>
        </div>

        <dl className="space-y-2.5 py-4 text-sm">
          <div className="flex justify-between gap-2">
            <dt className="text-mute">Depreciation / replacement</dt>
            <dd className="font-mono text-ink tabular-nums">
              {formatMoney(result.depreciationPerHour)}/hr
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-mute">Electricity draw</dt>
            <dd className="font-mono text-ink tabular-nums">
              {formatMoney(result.electricityPerHour)}/hr
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-mute">Maintenance & consumables</dt>
            <dd className="font-mono text-ink tabular-nums">
              {formatMoney(result.maintenancePerHour)}/hr
            </dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt className="text-mute">Overhead allocation</dt>
            <dd className="font-mono text-ink tabular-nums">
              {formatMoney(result.overheadPerHour)}/hr
            </dd>
          </div>
        </dl>

        <div className="rounded-lg bg-accentSoft p-4">
          <div className="text-xs font-semibold text-ink">
            Suggested billed rate for quotes
          </div>
          <div className="mt-1 font-mono text-xl font-bold text-accent tabular-nums">
            {formatMoney(suggestedCharge)}/hr ({formatMoney(suggestedCharge / 60)}/min)
          </div>
          <p className="mt-1 text-xs text-mute">
            Includes margin above raw wear so busy machine time actually builds
            capital for upgrades and repairs.
          </p>
        </div>

        <div className="mt-4 flex flex-wrap gap-3 text-xs font-semibold">
          <Link
            href="/laser-engraving-pricing-calculator"
            className="text-accent hover:underline"
          >
            Use in Laser Calculator →
          </Link>
          <Link
            href="/3d-printing-cost-calculator"
            className="text-accent hover:underline"
          >
            Use in 3D Print Calculator →
          </Link>
        </div>
      </div>
    </div>
  );
}
