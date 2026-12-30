import { useState } from "react";
import { formatMoney, num } from "../lib/pricing";

export default function FilamentQuickCalc() {
  const [spoolPrice, setSpoolPrice] = useState(22);
  const [spoolGrams, setSpoolGrams] = useState(1000);
  const [usedGrams, setUsedGrams] = useState(120);
  const [purgeGrams, setPurgeGrams] = useState(10);

  const safeSpool = Math.max(1, num(spoolGrams, 1000));
  const pricePerGram = num(spoolPrice) / safeSpool;
  const pricePerKg = pricePerGram * 1000;
  const totalGrams = num(usedGrams) + num(purgeGrams);
  const printMaterialCost = totalGrams * pricePerGram;

  return (
    <section className="mb-8 rounded-card border border-line bg-surface p-5 sm:p-6">
      <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-display text-lg font-bold text-ink">
          Quick Spool-to-Gram Check
        </h2>
        <span className="text-xs text-mute">
          Exact raw plastic cost before machine wear and fees
        </span>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-ink">Spool price ($)</span>
          <input
            type="number"
            inputMode="decimal"
            value={spoolPrice}
            onChange={(e) => setSpoolPrice(e.target.value)}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-ink">Spool net weight (g)</span>
          <input
            type="number"
            inputMode="numeric"
            value={spoolGrams}
            onChange={(e) => setSpoolGrams(e.target.value)}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-ink">Model grams (g)</span>
          <input
            type="number"
            inputMode="numeric"
            value={usedGrams}
            onChange={(e) => setUsedGrams(e.target.value)}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-ink">Purge / support waste (g)</span>
          <input
            type="number"
            inputMode="numeric"
            value={purgeGrams}
            onChange={(e) => setPurgeGrams(e.target.value)}
            className="w-full rounded-lg border border-line bg-canvas px-3 py-2 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
          />
        </label>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-3">
        <div>
          <div className="text-xs text-mute">Cost per gram</div>
          <div className="mt-0.5 font-mono text-xl font-bold text-ink tabular-nums">
            ${pricePerGram.toFixed(4)}
          </div>
        </div>
        <div>
          <div className="text-xs text-mute">Normalized cost per kg</div>
          <div className="mt-0.5 font-mono text-xl font-bold text-ink tabular-nums">
            {formatMoney(pricePerKg)}
          </div>
        </div>
        <div>
          <div className="text-xs text-mute">Raw plastic ({totalGrams}g total)</div>
          <div className="mt-0.5 font-mono text-xl font-bold text-accent tabular-nums">
            {formatMoney(printMaterialCost)}
          </div>
        </div>
      </div>
    </section>
  );
}
