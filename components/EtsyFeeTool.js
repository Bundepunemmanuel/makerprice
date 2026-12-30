import { useMemo, useState } from "react";
import {
  SALES_CHANNELS,
  calculateReverseChannelPrice,
  formatMoney,
} from "../lib/pricing";

export default function EtsyFeeTool() {
  const [itemCost, setItemCost] = useState(8.5);
  const [targetNet, setTargetNet] = useState(14.0);
  const [shippingCharged, setShippingCharged] = useState(6.0);
  const [quantity, setQuantity] = useState(1);
  const [selectedChannel, setSelectedChannel] = useState("etsy");

  const comparisons = useMemo(
    () =>
      Object.keys(SALES_CHANNELS).map((id) =>
        calculateReverseChannelPrice({
          itemCost,
          targetNet,
          channelId: id,
          shippingCharged,
          quantity,
        })
      ),
    [itemCost, targetNet, shippingCharged, quantity]
  );

  const active =
    comparisons.find((c) => c.channel.id === selectedChannel) || comparisons[0];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        <div className="rounded-card border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
          <h2 className="mb-4 font-display text-lg font-bold text-ink">
            Reverse-price your target profit
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-ink">
                Your total item cost ($)
              </span>
              <input
                type="number"
                inputMode="decimal"
                step="0.25"
                value={itemCost}
                onChange={(e) => setItemCost(e.target.value)}
                className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-ink">
                Profit you want to keep ($)
              </span>
              <input
                type="number"
                inputMode="decimal"
                step="0.25"
                value={targetNet}
                onChange={(e) => setTargetNet(e.target.value)}
                className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
              />
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-ink">
                Shipping charged to buyer ($)
              </span>
              <input
                type="number"
                inputMode="decimal"
                step="0.25"
                value={shippingCharged}
                onChange={(e) => setShippingCharged(e.target.value)}
                className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
              />
              <span className="mt-1 block text-[11px] text-mute">
                Etsy charges transaction & processing fees on shipping too.
              </span>
            </label>
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-ink">
                Highlight channel
              </span>
              <select
                value={selectedChannel}
                onChange={(e) => setSelectedChannel(e.target.value)}
                className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-accent"
              >
                {Object.values(SALES_CHANNELS).map((ch) => (
                  <option key={ch.id} value={ch.id}>
                    {ch.label}
                  </option>
                ))}
              </select>
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-ink">
                Quantity in this order (for per-unit Etsy listing fees)
              </span>
              <input
                type="number"
                inputMode="numeric"
                min="1"
                step="1"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="w-full max-w-[160px] rounded-lg border border-line bg-canvas px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none focus:border-accent"
              />
            </label>
          </div>
        </div>

        <div className="rounded-card border border-line bg-surface p-5 sm:p-6 lg:col-span-5">
          <div className="text-xs font-medium text-mute">
            Required listing price ({active.channel.label})
          </div>
          <div className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ink tabular-nums">
            {formatMoney(active.requiredSalePrice)}
          </div>
          <dl className="mt-4 space-y-2 border-t border-line pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-mute">Total channel fees</dt>
              <dd className="font-mono text-ink tabular-nums">
                {formatMoney(active.totalFees)} ({active.effectiveFeePct.toFixed(1)}%)
              </dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mute">Est. payout (incl. shipping)</dt>
              <dd className="font-mono text-ink tabular-nums">
                {formatMoney(active.payout)}
              </dd>
            </div>
            <div className="flex justify-between font-semibold">
              <dt className="text-ok">Profit kept after item & shipping</dt>
              <dd className="font-mono text-ok tabular-nums">
                {formatMoney(active.netProfit)}
              </dd>
            </div>
          </dl>
        </div>
      </div>

      <section className="rounded-card border border-line bg-surface p-5 sm:p-6">
        <h3 className="mb-4 font-display text-lg font-bold text-ink">
          Side-by-side price required to keep {formatMoney(parseFloat(targetNet) || 0)}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                <th className="py-2.5 pr-4">Channel</th>
                <th className="py-2.5 pr-4 text-right">Listing price needed</th>
                <th className="py-2.5 pr-4 text-right">Fees paid</th>
                <th className="py-2.5 text-right">Effective fee %</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row) => (
                <tr
                  key={row.channel.id}
                  className={`border-b border-line/70 last:border-0 ${
                    row.channel.id === selectedChannel ? "bg-accentSoft/70 font-semibold" : ""
                  }`}
                >
                  <td className="py-3 pr-4 text-ink">{row.channel.label}</td>
                  <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                    {formatMoney(row.requiredSalePrice)}
                  </td>
                  <td className="py-3 pr-4 text-right font-mono text-mute tabular-nums">
                    {formatMoney(row.totalFees)}
                  </td>
                  <td className="py-3 text-right font-mono text-ink tabular-nums">
                    {row.effectiveFeePct.toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
