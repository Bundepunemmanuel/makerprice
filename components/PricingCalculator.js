import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/router";
import Link from "next/link";
import {
  CURRENCIES,
  SALES_CHANNELS,
  MACHINE_PRESETS,
  calculateJobQuote,
  formatMoney,
  buildTextQuote,
} from "../lib/pricing";
import { SITE_URL } from "../config";

const DEFAULT_LASER = {
  mode: "laser",
  printProcess: "fdm",
  jobTitle: "Custom Laser Engraved Item",
  machinePreset: "co2",
  blankCost: 4.5,
  filamentGrams: 85,
  purgeGrams: 0,
  spoolGrams: 1000,
  spoolPrice: 22,
  resinMl: 65,
  bottleMl: 1000,
  bottlePrice: 36,
  packagingCost: 0.75,
  extrasCost: 0.35,
  wastePct: 8,
  machineMinutes: 6,
  machineHourlyRate: 18,
  setupMinutes: 15,
  laborMinutes: 5,
  laborHourlyRate: 28,
  quantity: 1,
  channel: "etsy",
  targetMarginPct: 40,
  customPercentFee: "",
  customFixedFee: "",
  shippingCharged: 0,
  currency: "USD",
  shopName: "",
  customerName: "",
  validDays: "14",
};

const STORAGE_KEY = "makerprice_shop_defaults_v1";

function readSavedDefaults() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

const DEFAULT_3D = {
  ...DEFAULT_LASER,
  mode: "3d",
  printProcess: "fdm",
  jobTitle: "Custom 3D Printed Part",
  machinePreset: "fdm",
  filamentGrams: 85,
  purgeGrams: 0,
  spoolGrams: 1000,
  spoolPrice: 22,
  packagingCost: 0.9,
  extrasCost: 0.25,
  wastePct: 8,
  machineMinutes: 210,
  machineHourlyRate: 1.5,
  setupMinutes: 12,
  laborMinutes: 6,
  laborHourlyRate: 25,
  quantity: 1,
  channel: "etsy",
  targetMarginPct: 45,
};

function mergeInitial(initialValues) {
  const base = initialValues?.mode === "3d" ? DEFAULT_3D : DEFAULT_LASER;
  return { ...base, ...initialValues };
}

function InputField({ label, value, onChange, prefix, suffix, step = "0.01", min = "0", hint }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-ink">{label}</span>
      <div className="flex items-center rounded-lg border border-line bg-canvas transition-colors focus-within:border-accent focus-within:bg-surface">
        {prefix && (
          <span className="pl-3 font-mono text-xs text-mute select-none">{prefix}</span>
        )}
        <input
          type="number"
          inputMode="decimal"
          min={min}
          step={step}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-transparent px-3 py-2.5 font-mono text-sm font-medium text-ink tabular-nums outline-none"
        />
        {suffix && (
          <span className="pr-3 font-mono text-xs text-mute select-none whitespace-nowrap">
            {suffix}
          </span>
        )}
      </div>
      {hint && <span className="mt-1 block text-[11px] text-mute">{hint}</span>}
    </label>
  );
}

export default function PricingCalculator({
  initialValues,
  showModeSwitch = false,
  pagePath = "/",
}) {
  const router = useRouter();
  const [form, setForm] = useState(() => mergeInitial(initialValues));
  const [copiedState, setCopiedState] = useState(null);
  const [showCustomFees, setShowCustomFees] = useState(false);
  const [showQuoteHeader, setShowQuoteHeader] = useState(false);
  const [hasSavedDefaults, setHasSavedDefaults] = useState(false);
  const [saveFeedback, setSaveFeedback] = useState(null);

  // Sync defaults on page change, apply localStorage shop defaults, or load shared URL query parameters
  useEffect(() => {
    const base = mergeInitial(initialValues);
    const saved = readSavedDefaults();
    setHasSavedDefaults(Boolean(saved));
    const lockDefaults = Boolean(initialValues?.lockPageDefaults);
    const savedOverlay = saved
      ? {
          currency:
            !lockDefaults && saved.currency && CURRENCIES.some((c) => c.code === saved.currency)
              ? saved.currency
              : base.currency,
          channel:
            !lockDefaults && saved.channel && SALES_CHANNELS[saved.channel]
              ? saved.channel
              : base.channel,
          laborHourlyRate: saved.laborHourlyRate ?? base.laborHourlyRate,
          targetMarginPct: saved.targetMarginPct ?? base.targetMarginPct,
          wastePct: saved.wastePct ?? base.wastePct,
          shopName: typeof saved.shopName === "string" ? saved.shopName : "",
          validDays:
            saved.validDays !== undefined ? String(saved.validDays) : base.validDays,
          ...(saved.modeRates?.[base.mode] !== undefined
            ? { machineHourlyRate: saved.modeRates[base.mode] }
            : {}),
        }
      : {};
    const mergedBase = { ...base, ...savedOverlay };

    const q = router.query;
    const shareKeys = [
      "shared", "m", "pp", "t", "bc", "fg", "pg", "sg", "sp",
      "rm", "bm", "bp", "pk", "ex", "w", "mm", "mr", "sm",
      "lm", "lr", "qty", "ch", "mg", "sh", "cur", "cpf", "cff",
    ];
    const hasSharedParams = shareKeys.some((k) => q[k] !== undefined);
    if (!router.isReady || !hasSharedParams) {
      setForm(mergedBase);
      setShowCustomFees(false);
      return;
    }
    const hasCustomFees = q.cpf !== undefined || q.cff !== undefined;
    setShowCustomFees(hasCustomFees);
    setForm({
      ...base,
      mode: q.m === "3d" ? "3d" : q.m === "laser" ? "laser" : base.mode,
      printProcess:
        q.pp === "resin" ? "resin" : q.pp === "fdm" ? "fdm" : base.printProcess,
      jobTitle:
        typeof q.t === "string" && q.t.trim() ? q.t.slice(0, 80) : base.jobTitle,
      blankCost: q.bc ?? base.blankCost,
      filamentGrams: q.fg ?? base.filamentGrams,
      purgeGrams: q.pg ?? base.purgeGrams,
      spoolGrams: q.sg ?? base.spoolGrams,
      spoolPrice: q.sp ?? base.spoolPrice,
      resinMl: q.rm ?? base.resinMl,
      bottleMl: q.bm ?? base.bottleMl,
      bottlePrice: q.bp ?? base.bottlePrice,
      packagingCost: q.pk ?? base.packagingCost,
      extrasCost: q.ex ?? base.extrasCost,
      wastePct: q.w ?? base.wastePct,
      machineMinutes: q.mm ?? base.machineMinutes,
      machineHourlyRate: q.mr ?? base.machineHourlyRate,
      setupMinutes: q.sm ?? base.setupMinutes,
      laborMinutes: q.lm ?? base.laborMinutes,
      laborHourlyRate: q.lr ?? base.laborHourlyRate,
      quantity: q.qty ?? base.quantity,
      channel:
        typeof q.ch === "string" && SALES_CHANNELS[q.ch] ? q.ch : base.channel,
      targetMarginPct: q.mg ?? base.targetMarginPct,
      customPercentFee: typeof q.cpf === "string" ? q.cpf : "",
      customFixedFee: typeof q.cff === "string" ? q.cff : "",
      shippingCharged: q.sh ?? base.shippingCharged,
      currency:
        typeof q.cur === "string" && CURRENCIES.some((c) => c.code === q.cur)
          ? q.cur
          : base.currency,
    });
  }, [pagePath, router.isReady, router.asPath]);

  const currencyObj =
    CURRENCIES.find((c) => c.code === form.currency) || CURRENCIES[0];
  const sym = currencyObj.symbol;

  const quote = useMemo(() => calculateJobQuote(form), [form]);

  const setField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const switchMode = (newMode) => {
    if (newMode === form.mode) return;
    setForm((prev) => ({
      ...(newMode === "3d" ? DEFAULT_3D : DEFAULT_LASER),
      currency: prev.currency,
      channel: prev.channel,
    }));
  };

  const handleMachinePreset = (presetId) => {
    const preset = MACHINE_PRESETS[presetId];
    if (!preset) return;
    setForm((prev) => ({
      ...prev,
      machinePreset: presetId,
      machineHourlyRate: preset.defaultHourlyRate,
      printProcess:
        presetId === "resin"
          ? "resin"
          : preset.mode === "3d"
          ? "fdm"
          : prev.printProcess,
    }));
  };

  const handleReset = () => {
    setForm(mergeInitial(initialValues));
    setShowCustomFees(false);
  };

  const handleSaveShopDefaults = () => {
    try {
      const existing = readSavedDefaults() || {};
      const next = {
        ...existing,
        currency: form.currency,
        channel: form.channel,
        laborHourlyRate: form.laborHourlyRate,
        targetMarginPct: form.targetMarginPct,
        wastePct: form.wastePct,
        shopName: form.shopName,
        validDays: form.validDays,
        modeRates: {
          ...(existing.modeRates || {}),
          [form.mode]: form.machineHourlyRate,
        },
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      setHasSavedDefaults(true);
      setSaveFeedback("Saved");
      setTimeout(() => setSaveFeedback(null), 2000);
    } catch {
      setSaveFeedback("Unavailable");
      setTimeout(() => setSaveFeedback(null), 2000);
    }
  };

  const handleClearShopDefaults = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      setHasSavedDefaults(false);
      setSaveFeedback("Cleared");
      setTimeout(() => setSaveFeedback(null), 2000);
    } catch {
      // ignore storage errors
    }
  };

  const copyWithFeedback = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedState(key);
      setTimeout(() => setCopiedState(null), 2000);
    } catch {
      setCopiedState("error");
      setTimeout(() => setCopiedState(null), 2000);
    }
  };

  const handleCopyQuote = () => {
    const text = buildTextQuote({
      jobTitle: form.jobTitle || "Custom Job",
      symbol: sym,
      quote,
      shopName: form.shopName,
      customerName: form.customerName,
      validDays: form.validDays,
    });
    copyWithFeedback("quote", text);
  };

  const handleCopyLink = () => {
    const base = mergeInitial(initialValues);
    const params = new URLSearchParams();
    const addIfChanged = (key, field, force = false) => {
      const current = String(form[field] ?? "");
      const initial = String(base[field] ?? "");
      if (force || current !== initial) {
        params.set(key, current);
      }
    };

    const modeChanged = form.mode !== base.mode;
    addIfChanged("m", "mode");
    if (form.mode === "3d") {
      addIfChanged("pp", "printProcess", modeChanged);
    }
    if ((form.jobTitle || "").trim() && form.jobTitle !== base.jobTitle) {
      params.set("t", form.jobTitle.trim());
    }

    if (form.mode === "laser") {
      addIfChanged("bc", "blankCost", modeChanged);
    } else if (form.printProcess === "resin") {
      addIfChanged("rm", "resinMl", modeChanged || form.printProcess !== base.printProcess);
      addIfChanged("bm", "bottleMl");
      addIfChanged("bp", "bottlePrice");
    } else {
      addIfChanged("fg", "filamentGrams", modeChanged || form.printProcess !== base.printProcess);
      addIfChanged("pg", "purgeGrams");
      addIfChanged("sg", "spoolGrams");
      addIfChanged("sp", "spoolPrice");
    }

    addIfChanged("pk", "packagingCost");
    addIfChanged("ex", "extrasCost");
    addIfChanged("w", "wastePct");
    addIfChanged("mm", "machineMinutes");
    addIfChanged("mr", "machineHourlyRate");
    addIfChanged("sm", "setupMinutes");
    addIfChanged("lm", "laborMinutes");
    addIfChanged("lr", "laborHourlyRate");
    addIfChanged("qty", "quantity");
    addIfChanged("ch", "channel");
    addIfChanged("mg", "targetMarginPct");
    addIfChanged("sh", "shippingCharged");
    addIfChanged("cur", "currency");
    if (form.customPercentFee !== "") params.set("cpf", String(form.customPercentFee));
    if (form.customFixedFee !== "") params.set("cff", String(form.customFixedFee));

    const cleanPath = pagePath === "/" ? "" : pagePath;
    const qs = params.toString();
    const shareUrl = qs
      ? `${SITE_URL}${cleanPath}?${qs}`
      : `${SITE_URL}${cleanPath || "/"}`;
    copyWithFeedback("link", shareUrl);
  };

  const handlePrint = () => {
    window.print();
  };

  const modePresets = Object.values(MACHINE_PRESETS).filter(
    (p) => p.mode === form.mode
  );

  const wageStatus =
    quote.effectiveHourlyWage >= parseFloat(form.laborHourlyRate || 0) * 1.15
      ? { label: "Healthy wage", color: "text-ok" }
      : quote.effectiveHourlyWage >= parseFloat(form.laborHourlyRate || 0) * 0.85
      ? { label: "Tight wage", color: "text-warn" }
      : { label: "Below target wage", color: "text-bad" };

  return (
    <div id="calculator" className="space-y-8">
      {/* Main 12-column workspace */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left: Inputs panel */}
        <div className="no-print rounded-card border border-line bg-surface p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
            {showModeSwitch ? (
              <div className="flex items-center gap-1 rounded-lg bg-subtle p-1">
                <button
                  type="button"
                  onClick={() => switchMode("laser")}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    form.mode === "laser"
                      ? "bg-surface text-ink shadow-sm"
                      : "text-mute hover:text-ink"
                  }`}
                >
                  Laser Engraving
                </button>
                <button
                  type="button"
                  onClick={() => switchMode("3d")}
                  className={`whitespace-nowrap rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                    form.mode === "3d"
                      ? "bg-surface text-ink shadow-sm"
                      : "text-mute hover:text-ink"
                  }`}
                >
                  3D Printing
                </button>
              </div>
            ) : (
              <div className="text-sm font-semibold text-ink">
                {form.mode === "laser" ? "Laser job inputs" : "3D print job inputs"}
              </div>
            )}

            <div className="flex items-center gap-3">
              <select
                aria-label="Currency"
                value={form.currency}
                onChange={(e) => setField("currency", e.target.value)}
                className="rounded-lg border border-line bg-canvas px-2.5 py-2 font-mono text-xs font-medium text-ink outline-none focus:border-accent"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={handleSaveShopDefaults}
                className="whitespace-nowrap rounded-lg border border-line bg-canvas px-2.5 py-2 text-xs font-medium text-ink transition-colors hover:bg-subtle"
              >
                {saveFeedback || "Save defaults"}
              </button>
              {hasSavedDefaults && (
                <button
                  type="button"
                  onClick={handleClearShopDefaults}
                  className="whitespace-nowrap text-xs font-medium text-mute transition-colors hover:text-bad"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={handleReset}
                className="whitespace-nowrap text-xs font-medium text-mute hover:text-ink transition-colors"
              >
                Reset
              </button>
            </div>
          </div>

          {/* Job Name & Quantity */}
          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <label className="block sm:col-span-2">
              <span className="mb-1 block text-xs font-medium text-ink">
                Job name (used on quote)
              </span>
              <input
                type="text"
                value={form.jobTitle}
                onChange={(e) => setField("jobTitle", e.target.value)}
                placeholder="Engraved Slate Coaster Set"
                className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-accent focus:bg-surface"
              />
            </label>
            <InputField
              label="Order quantity"
              value={form.quantity}
              onChange={(v) => setField("quantity", v)}
              step="1"
              min="1"
              suffix="units"
            />
          </div>

          {/* Material Section */}
          <div className="mt-6 border-t border-line pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-ink">
                1. Material & Waste
              </h3>
              {form.mode === "3d" && (
                <div className="flex items-center gap-1 rounded-lg bg-subtle p-1">
                  <button
                    type="button"
                    onClick={() => setField("printProcess", "fdm")}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      form.printProcess === "fdm"
                        ? "bg-surface text-ink shadow-sm"
                        : "text-mute hover:text-ink"
                    }`}
                  >
                    FDM Filament
                  </button>
                  <button
                    type="button"
                    onClick={() => setField("printProcess", "resin")}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      form.printProcess === "resin"
                        ? "bg-surface text-ink shadow-sm"
                        : "text-mute hover:text-ink"
                    }`}
                  >
                    MSLA Resin
                  </button>
                </div>
              )}
            </div>

            {form.mode === "laser" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <InputField
                  label="Blank cost / unit"
                  prefix={sym}
                  value={form.blankCost}
                  onChange={(v) => setField("blankCost", v)}
                />
                <InputField
                  label="Packaging / unit"
                  prefix={sym}
                  value={form.packagingCost}
                  onChange={(v) => setField("packagingCost", v)}
                />
                <InputField
                  label="Tape / oil / extras"
                  prefix={sym}
                  value={form.extrasCost}
                  onChange={(v) => setField("extrasCost", v)}
                />
                <InputField
                  label="Waste / fail buffer"
                  suffix="%"
                  step="1"
                  value={form.wastePct}
                  onChange={(v) => setField("wastePct", v)}
                />
              </div>
            ) : form.printProcess === "resin" ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InputField
                  label="Resin used / unit"
                  suffix="mL"
                  step="1"
                  value={form.resinMl}
                  onChange={(v) => setField("resinMl", v)}
                />
                <InputField
                  label="Bottle volume"
                  suffix="mL"
                  step="50"
                  value={form.bottleMl}
                  onChange={(v) => setField("bottleMl", v)}
                />
                <InputField
                  label="Bottle price"
                  prefix={sym}
                  value={form.bottlePrice}
                  onChange={(v) => setField("bottlePrice", v)}
                />
                <InputField
                  label="IPA / gloves / FEP"
                  prefix={sym}
                  value={form.extrasCost}
                  onChange={(v) => setField("extrasCost", v)}
                />
                <InputField
                  label="Packaging / unit"
                  prefix={sym}
                  value={form.packagingCost}
                  onChange={(v) => setField("packagingCost", v)}
                />
                <InputField
                  label="Failure buffer"
                  suffix="%"
                  step="1"
                  value={form.wastePct}
                  onChange={(v) => setField("wastePct", v)}
                />
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <InputField
                  label="Model filament"
                  suffix="g"
                  step="1"
                  value={form.filamentGrams}
                  onChange={(v) => setField("filamentGrams", v)}
                />
                <InputField
                  label="Purge / tower waste"
                  suffix="g"
                  step="1"
                  value={form.purgeGrams}
                  onChange={(v) => setField("purgeGrams", v)}
                  hint="AMS / MMU flushed grams"
                />
                <InputField
                  label="Spool price"
                  prefix={sym}
                  value={form.spoolPrice}
                  onChange={(v) => setField("spoolPrice", v)}
                />
                <InputField
                  label="Spool net weight"
                  suffix="g"
                  step="50"
                  value={form.spoolGrams}
                  onChange={(v) => setField("spoolGrams", v)}
                />
                <InputField
                  label="Packaging / unit"
                  prefix={sym}
                  value={form.packagingCost}
                  onChange={(v) => setField("packagingCost", v)}
                />
                <InputField
                  label="Hardware / inserts"
                  prefix={sym}
                  value={form.extrasCost}
                  onChange={(v) => setField("extrasCost", v)}
                  hint="Magnets, screws, glue"
                />
                <InputField
                  label="Failure buffer"
                  suffix="%"
                  step="1"
                  value={form.wastePct}
                  onChange={(v) => setField("wastePct", v)}
                />
              </div>
            )}
          </div>

          {/* Machine & Labor Section */}
          <div className="mt-6 border-t border-line pt-5">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-bold text-ink">
                2. Machine Time & Labor
              </h3>
              <Link
                href="/machine-rate-calculator"
                className="text-xs font-medium text-accent hover:underline"
              >
                Calculate exact hourly rate →
              </Link>
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {modePresets.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => handleMachinePreset(preset.id)}
                  className={`whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    form.machinePreset === preset.id
                      ? "border-accent bg-accentSoft text-accent"
                      : "border-line bg-canvas text-mute hover:text-ink"
                  }`}
                >
                  {preset.label} ({sym}
                  {preset.defaultHourlyRate}/hr)
                </button>
              ))}
            </div>
            <p className="mb-4 text-[11px] text-mute">
              Presets are typical billed shop rates (overhead & capacity), not raw wear/power floors.
            </p>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              <InputField
                label="Machine run / unit"
                suffix="min"
                step="1"
                value={form.machineMinutes}
                onChange={(v) => setField("machineMinutes", v)}
              />
              <InputField
                label="Machine rate"
                prefix={sym}
                suffix="/hr"
                value={form.machineHourlyRate}
                onChange={(v) => setField("machineHourlyRate", v)}
              />
              <InputField
                label="Your labor rate"
                prefix={sym}
                suffix="/hr"
                value={form.laborHourlyRate}
                onChange={(v) => setField("laborHourlyRate", v)}
              />
              <InputField
                label="Setup / design (once)"
                suffix="min"
                step="1"
                value={form.setupMinutes}
                onChange={(v) => setField("setupMinutes", v)}
                hint={`Amortized across ${quote.quantity} unit${quote.quantity > 1 ? "s" : ""}`}
              />
              <InputField
                label="Hands-on / unit"
                suffix="min"
                step="0.5"
                value={form.laborMinutes}
                onChange={(v) => setField("laborMinutes", v)}
                hint={
                  form.mode === "laser"
                    ? "Weeding, cleaning, packing"
                    : "Supports, wash/cure, packing"
                }
              />
            </div>
          </div>

          {/* Channel & Margin Section */}
          <div className="mt-6 border-t border-line pt-5">
            <h3 className="mb-3 font-display text-sm font-bold text-ink">
              3. Sales Channel & Target Margin
            </h3>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <label className="block sm:col-span-2">
                <span className="mb-1 block text-xs font-medium text-ink">
                  Sales channel
                </span>
                <select
                  value={form.channel}
                  onChange={(e) => setField("channel", e.target.value)}
                  className="w-full rounded-lg border border-line bg-canvas px-3 py-2.5 text-sm font-medium text-ink outline-none focus:border-accent focus:bg-surface"
                >
                  {Object.values(SALES_CHANNELS).map((ch) => (
                    <option key={ch.id} value={ch.id}>
                      {ch.label} ({ch.percentFee}%
                      {ch.fixedFee > 0 ? ` + ${sym}${ch.fixedFee.toFixed(2)}` : ""}
                      {ch.listingFee > 0 ? ` + ${sym}${ch.listingFee.toFixed(2)}/unit` : ""}
                      )
                    </option>
                  ))}
                </select>
                <span className="mt-1 block text-[11px] text-mute">
                  {SALES_CHANNELS[form.channel]?.description}
                </span>
              </label>

              <InputField
                label="Target net profit margin"
                suffix="%"
                step="1"
                value={form.targetMarginPct}
                onChange={(v) => setField("targetMarginPct", v)}
                hint="True margin of sale price"
              />
            </div>

            <div className="mt-4 max-w-xs">
              <InputField
                label="Buyer-paid shipping (optional / order)"
                prefix={sym}
                value={form.shippingCharged}
                onChange={(v) => setField("shippingCharged", v)}
                hint="Covers channel % fee charged on postage"
              />
            </div>

            <button
              type="button"
              onClick={() => setShowCustomFees((s) => !s)}
              className="mt-3 text-xs font-medium text-mute hover:text-ink transition-colors"
            >
              {showCustomFees ? "Hide custom fee override" : "Override channel fees manually"}
            </button>

            {showCustomFees && (
              <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <InputField
                  label="Custom percentage fee"
                  suffix="%"
                  value={form.customPercentFee}
                  onChange={(v) => setField("customPercentFee", v)}
                  hint="Leave blank to use selected channel"
                />
                <InputField
                  label="Custom fixed fee / order"
                  prefix={sym}
                  value={form.customFixedFee}
                  onChange={(v) => setField("customFixedFee", v)}
                />
              </div>
            )}

            <div className="mt-5 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setShowQuoteHeader((s) => !s)}
                className="text-xs font-medium text-ink hover:text-accent transition-colors"
              >
                {showQuoteHeader
                  ? "Hide client quote details"
                  : "+ Add shop name, customer & validity for PDF quote"}
              </button>

              {showQuoteHeader && (
                <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-ink">
                      Your shop name
                    </span>
                    <input
                      type="text"
                      value={form.shopName}
                      onChange={(e) => setField("shopName", e.target.value)}
                      placeholder="Cedar & Spark Studio"
                      className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:bg-surface"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs font-medium text-ink">
                      Prepared for
                    </span>
                    <input
                      type="text"
                      value={form.customerName}
                      onChange={(e) => setField("customerName", e.target.value)}
                      placeholder="Customer / company"
                      className="w-full rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-ink outline-none focus:border-accent focus:bg-surface"
                    />
                  </label>
                  <InputField
                    label="Quote valid for"
                    suffix="days"
                    step="1"
                    value={form.validDays}
                    onChange={(v) => setField("validDays", v)}
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Live quote summary panel (sticky on desktop & printable) */}
        <div className="print-only-area rounded-card border border-line bg-surface p-5 sm:p-6 lg:sticky lg:top-24 lg:col-span-5">
          {(form.shopName?.trim() || form.customerName?.trim()) && (
            <div className="mb-4 border-b border-line pb-3 text-xs">
              {form.shopName?.trim() && (
                <div className="font-display text-sm font-bold text-ink">
                  {form.shopName.trim()}
                </div>
              )}
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 text-mute">
                {form.customerName?.trim() && (
                  <span>Prepared for {form.customerName.trim()}</span>
                )}
                {form.customerName?.trim() && String(form.validDays).trim() && (
                  <span aria-hidden="true">·</span>
                )}
                {String(form.validDays).trim() && (
                  <span>Valid {form.validDays} days</span>
                )}
              </div>
            </div>
          )}
          <div className="border-b border-line pb-4">
            <div className="flex items-baseline justify-between gap-2">
              <div className="text-xs font-medium text-mute">
                Recommended price per unit
              </div>
              <div className={`text-xs font-semibold ${wageStatus.color}`}>
                {wageStatus.label}
              </div>
            </div>
            <div className="mt-1 font-display text-4xl font-extrabold tracking-tight text-ink tabular-nums sm:text-5xl">
              {formatMoney(quote.recommendedPricePerUnit, sym)}
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 text-xs text-mute">
              <span className="font-medium text-ink">{form.jobTitle || "Custom Job"}</span>
              <span aria-hidden="true">·</span>
              <span>
                {quote.quantity} {quote.quantity === 1 ? "unit" : "units"}
              </span>
              <span aria-hidden="true">·</span>
              <span>{quote.channel.shortLabel}</span>
            </div>

            {quote.marginError && (
              <p className="mt-3 rounded-lg bg-red-50 px-3 py-2 text-xs font-medium text-bad">
                Combined fees and target margin exceed 95%. Lower target margin
                or choose a lower-fee sales channel.
              </p>
            )}
          </div>

          {/* Key order metrics */}
          <div className="grid grid-cols-2 gap-4 border-b border-line py-4">
            <div>
              <div className="text-xs text-mute">Order quote total</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-ink tabular-nums">
                {formatMoney(quote.orderRevenue, sym)}
              </div>
            </div>
            <div>
              <div className="text-xs text-mute">Break-even floor / unit</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-ink tabular-nums">
                {formatMoney(quote.breakEvenPricePerUnit, sym)}
              </div>
            </div>
            <div>
              <div className="text-xs text-mute">Net profit (order)</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-ok tabular-nums">
                {formatMoney(quote.orderProfit, sym)}
              </div>
            </div>
            <div>
              <div className="text-xs text-mute">Effective hourly wage</div>
              <div className="mt-0.5 font-mono text-lg font-semibold text-ink tabular-nums">
                {formatMoney(quote.effectiveHourlyWage, sym)}/hr
              </div>
            </div>
          </div>

          {/* Per-unit cost breakdown */}
          <div className="py-4">
            <div className="mb-2.5 text-xs font-semibold text-ink">
              Per-unit breakdown
            </div>
            <dl className="space-y-2 text-sm">
              <div className="flex items-center justify-between gap-2">
                <dt className="text-mute">{quote.materialDetailLabel}</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.baseMaterialPerUnit + quote.purgeMaterialPerUnit, sym)}
                </dd>
              </div>
              {quote.purgeMaterialPerUnit > 0 && (
                <div className="flex items-center justify-between gap-2 pl-3 text-xs">
                  <dt className="text-mute">Includes flush/purge waste</dt>
                  <dd className="font-mono text-mute tabular-nums">
                    {formatMoney(quote.purgeMaterialPerUnit, sym)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-2">
                <dt className="text-mute">Waste / fail buffer ({form.wastePct}%)</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.wasteCostPerUnit, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-mute">Machine time & wear</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.machineCostPerUnit, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-mute">Setup & hands-on labor</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.laborCostPerUnit, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-mute">Packaging & consumables</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.consumableCostPerUnit, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2 border-t border-line pt-2 font-medium">
                <dt className="text-ink">Total production cost</dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.productionCostPerUnit, sym)}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-2">
                <dt className="text-mute">
                  Platform fees ({quote.percentFeePct.toFixed(1)}%)
                </dt>
                <dd className="font-mono text-ink tabular-nums">
                  {formatMoney(quote.totalFeesPerUnit, sym)}
                </dd>
              </div>
              {quote.shippingFeePerUnit > 0 && (
                <div className="flex items-center justify-between gap-2 pl-3 text-xs">
                  <dt className="text-mute">
                    Includes fee on {formatMoney(quote.shippingCharged, sym)} shipping
                  </dt>
                  <dd className="font-mono text-mute tabular-nums">
                    {formatMoney(quote.shippingFeePerUnit, sym)}
                  </dd>
                </div>
              )}
              {quote.listingFeePerUnit > 0 && quote.quantity > 1 && (
                <div className="flex items-center justify-between gap-2 pl-3 text-xs">
                  <dt className="text-mute">
                    Includes {formatMoney(quote.listingFeePerUnit, sym)}/unit listing fee
                  </dt>
                  <dd className="font-mono text-mute tabular-nums">
                    {formatMoney(quote.listingFeePerUnit, sym)}
                  </dd>
                </div>
              )}
              <div className="flex items-center justify-between gap-2 border-t border-line pt-2 font-semibold">
                <dt className="text-ok">Net profit ({quote.actualMarginPct.toFixed(1)}%)</dt>
                <dd className="font-mono text-ok tabular-nums">
                  {formatMoney(quote.netProfitPerUnit, sym)}
                </dd>
              </div>
            </dl>
          </div>

          {/* Actions */}
          <div className="no-print flex flex-wrap gap-2 border-t border-line pt-4">
            <button
              type="button"
              onClick={handleCopyQuote}
              className="flex-1 whitespace-nowrap rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-accentDark"
            >
              {copiedState === "quote" ? "Quote copied" : "Copy Quote"}
            </button>
            <button
              type="button"
              onClick={handleCopyLink}
              className="flex-1 whitespace-nowrap rounded-lg border border-line bg-canvas px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-subtle"
            >
              {copiedState === "link" ? "Link copied" : "Share Link"}
            </button>
            <button
              type="button"
              onClick={handlePrint}
              className="whitespace-nowrap rounded-lg border border-line bg-surface px-4 py-2.5 text-xs font-semibold text-ink transition-colors hover:bg-subtle"
            >
              Print / PDF
            </button>
          </div>
          {copiedState === "error" && (
            <p className="mt-2 text-xs text-bad">
              Clipboard access blocked by browser. Use Print / PDF instead.
            </p>
          )}
        </div>
      </div>

      {/* Bulk / quantity discount table */}
      <section className="rounded-card border border-line bg-surface p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="font-display text-lg font-bold text-ink">
              Bulk & Wholesale Pricing Tiers
            </h3>
            <p className="mt-1 text-sm text-mute">
              Automatically amortizes your {form.setupMinutes}-minute setup across
              each order size with standard volume discounts.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead>
              <tr className="border-b border-line text-left text-xs font-semibold text-mute">
                <th className="py-2.5 pr-4">Quantity</th>
                <th className="py-2.5 pr-4">Discount</th>
                <th className="py-2.5 pr-4 text-right">Unit price</th>
                <th className="py-2.5 pr-4 text-right">Order total</th>
                <th className="py-2.5 pr-4 text-right">Order profit</th>
                <th className="py-2.5 text-right">Net margin</th>
              </tr>
            </thead>
            <tbody>
              {quote.bulkTiers.map((tier) => {
                const isSelected = tier.qty === quote.quantity;
                const marginColor =
                  tier.marginPct >= 30
                    ? "text-ok"
                    : tier.marginPct >= 15
                    ? "text-warn"
                    : "text-bad";
                return (
                  <tr
                    key={tier.qty}
                    className={`border-b border-line/70 last:border-0 ${
                      isSelected ? "bg-accentSoft/70 font-semibold" : "hover:bg-canvas"
                    }`}
                  >
                    <td className="py-3 pr-4 font-mono text-ink tabular-nums">
                      {tier.qty} {tier.qty === 1 ? "unit" : "units"}
                    </td>
                    <td className="py-3 pr-4 font-mono text-mute tabular-nums">
                      {tier.discountPct > 0 ? `${tier.discountPct}% off` : "Standard"}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(tier.unitPrice, sym)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(tier.orderTotal, sym)}
                    </td>
                    <td className="py-3 pr-4 text-right font-mono text-ink tabular-nums">
                      {formatMoney(tier.orderProfit, sym)}
                    </td>
                    <td className={`py-3 text-right font-mono tabular-nums ${marginColor}`}>
                      {tier.marginPct.toFixed(1)}%
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
