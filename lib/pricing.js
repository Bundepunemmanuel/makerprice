export const CURRENCIES = [
  { code: "USD", symbol: "$", label: "USD ($)" },
  { code: "GBP", symbol: "£", label: "GBP (£)" },
  { code: "EUR", symbol: "€", label: "EUR (€)" },
  { code: "CAD", symbol: "CA$", label: "CAD (CA$)" },
  { code: "AUD", symbol: "A$", label: "AUD (A$)" },
];

export const SALES_CHANNELS = {
  direct: {
    id: "direct",
    label: "Direct / Invoice",
    shortLabel: "Direct",
    description: "Bank transfer, cash, or Venmo/Zelle with zero platform fees.",
    percentFee: 0,
    fixedFee: 0,
    listingFee: 0,
  },
  craft_fair: {
    id: "craft_fair",
    label: "Craft Fair (Square)",
    shortLabel: "Craft Fair",
    description: "Typical in-person card reader rate (2.6% + $0.10).",
    percentFee: 2.6,
    fixedFee: 0.1,
    listingFee: 0,
  },
  shopify: {
    id: "shopify",
    label: "Shopify Online",
    shortLabel: "Shopify",
    description: "Standard online card processing (2.9% + $0.30).",
    percentFee: 2.9,
    fixedFee: 0.3,
    listingFee: 0,
  },
  etsy: {
    id: "etsy",
    label: "Etsy US Standard",
    shortLabel: "Etsy US",
    description: "6.5% transaction + 3% processing + $0.25/order + $0.20/unit listing.",
    percentFee: 9.5,
    fixedFee: 0.25,
    listingFee: 0.2,
  },
  etsy_offsite_12: {
    id: "etsy_offsite_12",
    label: "Etsy US + Offsite Ads (12%)",
    shortLabel: "Etsy Ads 12%",
    description: "Standard US Etsy fees plus 12% Offsite Ads ($10k+/yr shops).",
    percentFee: 21.5,
    fixedFee: 0.25,
    listingFee: 0.2,
  },
  etsy_offsite: {
    id: "etsy_offsite",
    label: "Etsy US + Offsite Ads (15%)",
    shortLabel: "Etsy Ads 15%",
    description: "Standard US Etsy fees plus 15% Offsite Ads (under $10k/yr).",
    percentFee: 24.5,
    fixedFee: 0.25,
    listingFee: 0.2,
  },
  etsy_uk: {
    id: "etsy_uk",
    label: "Etsy UK Standard",
    shortLabel: "Etsy UK",
    description: "6.5% transaction + 4% processing + 0.48% regulatory + £0.20/order + ~£0.16/unit listing.",
    percentFee: 10.98,
    fixedFee: 0.2,
    listingFee: 0.16,
  },
  etsy_ca: {
    id: "etsy_ca",
    label: "Etsy Canada Standard",
    shortLabel: "Etsy CA",
    description: "6.5% transaction + 3% processing + 0.50% regulatory + CA$0.25/order + ~CA$0.27/unit listing.",
    percentFee: 10.0,
    fixedFee: 0.25,
    listingFee: 0.27,
  },
  amazon_handmade: {
    id: "amazon_handmade",
    label: "Amazon Handmade (15%)",
    shortLabel: "Amazon Handmade",
    description: "15% referral fee per order (no monthly Professional selling fee for artisans).",
    percentFee: 15.0,
    fixedFee: 0,
    listingFee: 0,
  },
  faire: {
    id: "faire",
    label: "Faire Wholesale (15% + payout)",
    shortLabel: "Faire 15%",
    description: "15% commission on marketplace reorders (use Override Fees for 25% + $10 opening orders).",
    percentFee: 15.0,
    fixedFee: 0,
    listingFee: 0,
  },
  etsy_au: {
    id: "etsy_au",
    label: "Etsy Australia Standard",
    shortLabel: "Etsy AU",
    description: "6.5% transaction + 3% processing + A$0.25/order + ~A$0.30/unit listing.",
    percentFee: 9.5,
    fixedFee: 0.25,
    listingFee: 0.3,
  },
  etsy_eu: {
    id: "etsy_eu",
    label: "Etsy EU / Eurozone",
    shortLabel: "Etsy EU",
    description: "6.5% transaction + 4% EU processing + €0.30/order + ~€0.19/unit listing.",
    percentFee: 10.5,
    fixedFee: 0.3,
    listingFee: 0.19,
  },
  tiktok_shop: {
    id: "tiktok_shop",
    label: "TikTok Shop (6% referral)",
    shortLabel: "TikTok Shop",
    description: "Standard 6% marketplace referral fee (stack affiliate commission in Override Fees if used).",
    percentFee: 6.0,
    fixedFee: 0,
    listingFee: 0,
  },
  michaels_makerplace: {
    id: "michaels_makerplace",
    label: "Michaels MakerPlace (15%)",
    shortLabel: "MakerPlace",
    description: "Basic tier 15% referral commission (or 10% on paid Pro plan via Override Fees).",
    percentFee: 15.0,
    fixedFee: 0,
    listingFee: 0,
  },
  ebay_maker: {
    id: "ebay_maker",
    label: "eBay Craft & 3D Print (13.25%)",
    shortLabel: "eBay",
    description: "Standard 13.25% final value fee + $0.30 per order up to $7,500.",
    percentFee: 13.25,
    fixedFee: 0.3,
    listingFee: 0,
  },
};

export const MACHINE_PRESETS = {
  diode: {
    id: "diode",
    mode: "laser",
    label: "Diode Laser (10W–40W)",
    purchasePrice: 900,
    lifespanHours: 4000,
    wattage: 120,
    annualMaintenance: 120,
    annualHours: 600,
    electricityRate: 0.16,
    defaultHourlyRate: 8,
  },
  co2: {
    id: "co2",
    mode: "laser",
    label: "CO₂ Laser (40W–100W)",
    purchasePrice: 3800,
    lifespanHours: 5000,
    wattage: 450,
    annualMaintenance: 450,
    annualHours: 800,
    electricityRate: 0.16,
    defaultHourlyRate: 18,
  },
  fiber: {
    id: "fiber",
    mode: "laser",
    label: "Fiber / MOPA Laser (20W–60W)",
    purchasePrice: 4500,
    lifespanHours: 10000,
    wattage: 350,
    annualMaintenance: 250,
    annualHours: 700,
    electricityRate: 0.16,
    defaultHourlyRate: 22,
  },
  fdm: {
    id: "fdm",
    mode: "3d",
    label: "FDM 3D Printer (Single Color)",
    purchasePrice: 650,
    lifespanHours: 3500,
    wattage: 140,
    annualMaintenance: 140,
    annualHours: 1200,
    electricityRate: 0.16,
    defaultHourlyRate: 1.5,
  },
  fdm_multicolor: {
    id: "fdm_multicolor",
    mode: "3d",
    label: "FDM Multi-Color (AMS / MMU)",
    purchasePrice: 1100,
    lifespanHours: 3500,
    wattage: 165,
    annualMaintenance: 220,
    annualHours: 1200,
    electricityRate: 0.16,
    defaultHourlyRate: 2.25,
  },
  resin: {
    id: "resin",
    mode: "3d",
    label: "MSLA Resin Printer + Wash/Cure",
    purchasePrice: 700,
    lifespanHours: 2000,
    wattage: 110,
    annualMaintenance: 260,
    annualHours: 700,
    electricityRate: 0.16,
    defaultHourlyRate: 3,
  },
};

export const BULK_TIERS = [
  { qty: 1, discountPct: 0 },
  { qty: 5, discountPct: 5 },
  { qty: 10, discountPct: 10 },
  { qty: 25, discountPct: 15 },
  { qty: 50, discountPct: 20 },
  { qty: 100, discountPct: 25 },
];

export function num(value, fallback = 0) {
  const parsed = parseFloat(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : fallback;
}

export function formatMoney(value, symbol = "$") {
  const safe = Number.isFinite(value) ? value : 0;
  return `${symbol}${safe.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function calculateMachineRate({
  purchasePrice,
  lifespanHours,
  wattage,
  electricityRate,
  annualMaintenance,
  annualHours,
  overheadPerHour = 0,
}) {
  const price = num(purchasePrice);
  const life = Math.max(1, num(lifespanHours, 1));
  const watts = num(wattage);
  const kwhRate = num(electricityRate);
  const maintenanceYear = num(annualMaintenance);
  const hoursYear = Math.max(1, num(annualHours, 1));
  const overhead = num(overheadPerHour);

  const depreciationPerHour = price / life;
  const electricityPerHour = (watts / 1000) * kwhRate;
  const maintenancePerHour = maintenanceYear / hoursYear;
  const totalHourlyRate =
    depreciationPerHour + electricityPerHour + maintenancePerHour + overhead;

  return {
    depreciationPerHour,
    electricityPerHour,
    maintenancePerHour,
    overheadPerHour: overhead,
    totalHourlyRate,
  };
}

export function calculateJobQuote(raw) {
  const mode = raw.mode === "3d" ? "3d" : "laser";
  const printProcess = raw.printProcess === "resin" ? "resin" : "fdm";
  const quantity = Math.max(1, Math.round(num(raw.quantity, 1)));
  const wastePct = Math.min(80, num(raw.wastePct));
  const packagingCost = num(raw.packagingCost);
  const extrasCost = num(raw.extrasCost);

  let baseMaterialPerUnit = 0;
  let purgeMaterialPerUnit = 0;
  let materialDetailLabel = "Blank / material";

  if (mode === "laser") {
    baseMaterialPerUnit = num(raw.blankCost);
    materialDetailLabel = "Blank cost";
  } else if (printProcess === "resin") {
    const mlUsed = num(raw.resinMl);
    const bottleMl = Math.max(1, num(raw.bottleMl, 1000));
    const bottlePrice = num(raw.bottlePrice);
    baseMaterialPerUnit = (mlUsed / bottleMl) * bottlePrice;
    materialDetailLabel = "Resin used";
  } else {
    const gramsUsed = num(raw.filamentGrams);
    const purgeGrams = num(raw.purgeGrams);
    const spoolGrams = Math.max(1, num(raw.spoolGrams, 1000));
    const spoolPrice = num(raw.spoolPrice);
    baseMaterialPerUnit = (gramsUsed / spoolGrams) * spoolPrice;
    purgeMaterialPerUnit = (purgeGrams / spoolGrams) * spoolPrice;
    materialDetailLabel =
      purgeGrams > 0 ? "Filament + purge waste" : "Filament used";
  }

  const rawMaterialSubtotal = baseMaterialPerUnit + purgeMaterialPerUnit;
  const materialWithWaste = rawMaterialSubtotal * (1 + wastePct / 100);
  const wasteCostPerUnit = materialWithWaste - rawMaterialSubtotal;

  const machineHourlyRate = num(raw.machineHourlyRate);
  const runMinutes = num(raw.machineMinutes);
  const runCostBase = (runMinutes / 60) * machineHourlyRate;
  const machineCostPerUnit = runCostBase * (1 + wastePct / 100);

  const laborHourlyRate = num(raw.laborHourlyRate);
  const setupMinutesOrder = num(raw.setupMinutes);
  const laborMinutesPerUnit = num(raw.laborMinutes);
  const handsOnMinutesPerUnit = setupMinutesOrder / quantity + laborMinutesPerUnit;
  const laborCostPerUnit = (handsOnMinutesPerUnit / 60) * laborHourlyRate;

  const consumableCostPerUnit = packagingCost + extrasCost;
  const productionCostPerUnit =
    materialWithWaste + machineCostPerUnit + laborCostPerUnit + consumableCostPerUnit;

  const channel = SALES_CHANNELS[raw.channel] || SALES_CHANNELS.etsy;
  const usingCustomFixed =
    raw.customFixedFee !== undefined && raw.customFixedFee !== "";
  const percentFeeRate =
    raw.customPercentFee !== undefined && raw.customPercentFee !== ""
      ? Math.min(90, num(raw.customPercentFee)) / 100
      : channel.percentFee / 100;

  // Processing fixed fee is once per order; Etsy listing fee renews per unit sold
  const orderFixedFee = usingCustomFixed ? num(raw.customFixedFee) : channel.fixedFee;
  const listingFeePerUnit = usingCustomFixed ? 0 : channel.listingFee;
  const shippingCharged = num(raw.shippingCharged);
  const orderShippingFeeImpact = shippingCharged * percentFeeRate;
  const shippingFeePerUnit = orderShippingFeeImpact / quantity;
  const fixedFeePerOrder = orderFixedFee + listingFeePerUnit * quantity;
  const fixedFeePerUnit = orderFixedFee / quantity + listingFeePerUnit;

  const targetMarginRate = Math.min(89, num(raw.targetMarginPct, 40)) / 100;

  const breakEvenDenominator = Math.max(0.05, 1 - percentFeeRate);
  const breakEvenPricePerUnit =
    (productionCostPerUnit + fixedFeePerUnit + shippingFeePerUnit) /
    breakEvenDenominator;

  const combinedDeduction = percentFeeRate + targetMarginRate;
  const marginError = combinedDeduction >= 0.95;
  const safeDenominator = marginError ? 0.05 : 1 - combinedDeduction;
  const recommendedPricePerUnit =
    (productionCostPerUnit + fixedFeePerUnit + shippingFeePerUnit) /
    safeDenominator;

  const totalFeesPerUnit =
    recommendedPricePerUnit * percentFeeRate + fixedFeePerUnit + shippingFeePerUnit;
  const netProfitPerUnit =
    recommendedPricePerUnit - productionCostPerUnit - totalFeesPerUnit;
  const actualMarginPct =
    recommendedPricePerUnit > 0
      ? (netProfitPerUnit / recommendedPricePerUnit) * 100
      : 0;

  const orderRevenue = recommendedPricePerUnit * quantity;
  const orderCost = productionCostPerUnit * quantity;
  const orderFees = totalFeesPerUnit * quantity;
  const orderProfit = netProfitPerUnit * quantity;

  const totalHandsOnHours = (setupMinutesOrder + laborMinutesPerUnit * quantity) / 60;
  const totalCompensation = orderProfit + laborCostPerUnit * quantity;
  const effectiveHourlyWage =
    totalHandsOnHours > 0 ? totalCompensation / totalHandsOnHours : 0;

  const bulkTiers = BULK_TIERS.map(({ qty, discountPct }) => {
    const unitHandsOn = (setupMinutesOrder / qty + laborMinutesPerUnit) / 60;
    const unitCost =
      materialWithWaste +
      machineCostPerUnit +
      unitHandsOn * laborHourlyRate +
      consumableCostPerUnit;
    const unitFixed = orderFixedFee / qty + listingFeePerUnit;
    const unitShippingFee = orderShippingFeeImpact / qty;
    const baseUnitPrice = (unitCost + unitFixed + unitShippingFee) / safeDenominator;
    const discountedUnitPrice = baseUnitPrice * (1 - discountPct / 100);
    const tierFees =
      discountedUnitPrice * percentFeeRate + unitFixed + unitShippingFee;
    const tierProfit = discountedUnitPrice - unitCost - tierFees;
    const tierMargin =
      discountedUnitPrice > 0 ? (tierProfit / discountedUnitPrice) * 100 : 0;
    return {
      qty,
      discountPct,
      unitPrice: discountedUnitPrice,
      orderTotal: discountedUnitPrice * qty,
      orderProfit: tierProfit * qty,
      marginPct: tierMargin,
    };
  });

  return {
    mode,
    printProcess,
    quantity,
    channel,
    percentFeePct: percentFeeRate * 100,
    orderFixedFee,
    listingFeePerUnit,
    fixedFeePerOrder,
    shippingCharged,
    shippingFeePerUnit,
    materialDetailLabel,
    baseMaterialPerUnit,
    purgeMaterialPerUnit,
    wasteCostPerUnit,
    materialWithWaste,
    machineCostPerUnit,
    laborCostPerUnit,
    consumableCostPerUnit,
    productionCostPerUnit,
    breakEvenPricePerUnit,
    recommendedPricePerUnit,
    totalFeesPerUnit,
    netProfitPerUnit,
    actualMarginPct,
    orderRevenue,
    orderCost,
    orderFees,
    orderProfit,
    totalHandsOnHours,
    effectiveHourlyWage,
    marginError,
    bulkTiers,
  };
}

export function calculateReverseChannelPrice({
  targetNet,
  itemCost,
  channelId,
  shippingCharged = 0,
  quantity = 1,
}) {
  const channel = SALES_CHANNELS[channelId] || SALES_CHANNELS.etsy;
  const pct = channel.percentFee / 100;
  const qty = Math.max(1, Math.round(num(quantity, 1)));
  const fixed = channel.fixedFee + channel.listingFee * qty;
  const desiredNet = num(targetNet);
  const cost = num(itemCost);
  const shipping = num(shippingCharged);

  const requiredSalePrice = Math.max(
    0,
    (desiredNet + cost + fixed + shipping * pct) / Math.max(0.05, 1 - pct)
  );
  const totalFees = (requiredSalePrice + shipping) * pct + fixed;
  const payout = requiredSalePrice + shipping - totalFees;
  const netProfit = payout - cost - shipping;
  const effectiveFeePct =
    requiredSalePrice > 0 ? (totalFees / requiredSalePrice) * 100 : 0;

  return {
    channel,
    quantity: qty,
    requiredSalePrice,
    totalFees,
    payout,
    netProfit,
    effectiveFeePct,
  };
}

export function buildTextQuote({
  jobTitle,
  symbol,
  quote,
  shopName = "",
  customerName = "",
  validDays = "",
}) {
  const headerLines = [];
  if (shopName.trim()) headerLines.push(shopName.trim());
  headerLines.push(`${jobTitle} — Price Quote`);
  if (customerName.trim()) headerLines.push(`Prepared for: ${customerName.trim()}`);
  if (String(validDays).trim()) headerLines.push(`Valid for: ${String(validDays).trim()} days`);

  const lines = [
    ...headerLines,
    `Quantity: ${quote.quantity} ${quote.quantity === 1 ? "unit" : "units"}`,
    `Unit Price: ${formatMoney(quote.recommendedPricePerUnit, symbol)}`,
    `Estimated Total: ${formatMoney(quote.orderRevenue, symbol)}`,
    "",
    `Cost Summary (internal):`,
    `- Material & waste: ${formatMoney(quote.materialWithWaste, symbol)}/unit`,
    `- Machine time: ${formatMoney(quote.machineCostPerUnit, symbol)}/unit`,
    `- Labor & setup: ${formatMoney(quote.laborCostPerUnit, symbol)}/unit`,
    `- Packaging & extras: ${formatMoney(quote.consumableCostPerUnit, symbol)}/unit`,
    `- Platform fees (${quote.channel.shortLabel}): ${formatMoney(quote.totalFeesPerUnit, symbol)}/unit`,
    ...(quote.shippingFeePerUnit > 0
      ? [`- Incl. fee on ${formatMoney(quote.shippingCharged, symbol)} buyer-paid shipping`]
      : []),
    `- Net profit: ${formatMoney(quote.netProfitPerUnit, symbol)}/unit (${quote.actualMarginPct.toFixed(1)}% margin)`,
    "",
    `Generated with MakerPrice`,
  ];
  return lines.join("\n");
}
