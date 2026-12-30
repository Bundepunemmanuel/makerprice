export const BATCH4_CALCULATOR_PAGES = [
  {
    slug: "etsy-uk-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Etsy UK (GBP & VAT)",
    name: "Etsy UK Pricing & GBP Fee Calculator",
    title: "Etsy UK Pricing & GBP Fee Calculator (VAT Ready)",
    description:
      "Calculate UK Etsy prices in GBP (£) with 6.5% transaction, 4% payment processing, 0.48% regulatory fee, £0.20 order fee, listing fee, and UK VAT notes.",
    intro:
      "Pre-configured in GBP (£) for UK laser and 3D printing sellers—modeling Etsy UK's 10.98% combined transaction/processing/regulatory rate plus £0.20 order and £0.16 listing fees.",
    quickAnswerLead:
      "Modeled GBP benchmark for a UK laser or 3D print item (£6.50 production inputs, 12 min setup, 40% target net margin on Etsy UK):",
    defaults: {
      mode: "laser",
      jobTitle: "UK Laser / 3D Printed Custom Item",
      machinePreset: "co2",
      currency: "GBP",
      lockPageDefaults: true,
      blankCost: 3.6,
      packagingCost: 0.7,
      extrasCost: 0.3,
      wastePct: 7,
      machineMinutes: 7,
      machineHourlyRate: 14,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 22,
      quantity: 1,
      channel: "etsy_uk",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Etsy UK GBP pricing across order sizes",
    benchmarkIntro:
      "Auto-calculated in British Pounds comparing Direct UK bank transfer quotes against Etsy UK Standard and Offsite Ads.",
    benchmarkScenarios: [
      {
        label: "Single personalized UK gift (Etsy UK)",
        note: "10.98% + £0.36 fixed fees · £3.60 blank",
        overrides: { quantity: 1 },
      },
      {
        label: "Same single item with 15% Offsite Ads",
        note: "25.98% combined UK fee + ads",
        overrides: { channel: "etsy_offsite" },
      },
      {
        label: "UK family bundle (4 identical units)",
        note: "Shared setup · 10.98% + £0.20 order fee",
        overrides: { quantity: 4, setupMinutes: 14, laborMinutes: 3.5 },
      },
      {
        label: "Trade / local school order (20 units)",
        note: "Bulk setup spread cleanly",
        overrides: { quantity: 20, setupMinutes: 16, laborMinutes: 2.5 },
      },
    ],
    workedExample: {
      heading: "UK 10.98% fee stack vs. US 9.5% baseline",
      body: "UK Etsy sellers pay 6.5% transaction + 4.0% UK Payments processing + 0.48% Regulatory Operating Fee (10.98% total before Offsite Ads), plus VAT on Etsy's seller fees unless VAT-registered. Always set Currency to GBP and Channel to Etsy UK Standard.",
    },
    pitfalls: [
      {
        title: "Pricing UK Etsy products with US 9.5% calculator presets",
        detail:
          "Between 4% UK payment processing, the 0.48% UK regulatory surcharge, and 20% VAT on Etsy seller fees (if non-VAT registered), UK deductions run ~2%–3% higher than US figures.",
      },
      {
        title: "Excluding Royal Mail Tracked packaging fees from fee math",
        detail:
          "Etsy applies its 10.98% transaction and processing percentage to buyer-paid Royal Mail postage—enter postage inside Shipping Charged to Buyer below.",
      },
    ],
    faqs: [
      {
        q: "What are the exact Etsy seller fees in the UK?",
        a: "UK Etsy shops pay 6.5% transaction fee, 4% + £0.20 Etsy Payments fee, 0.48% UK regulatory operating fee, and a $0.20 USD (~£0.16) listing renewal per unit sold.",
      },
      {
        q: "How does UK VAT affect Etsy seller fees?",
        a: "If your shop is below the UK £90,000 VAT threshold and not VAT-registered, Etsy adds 20% VAT onto its own seller fees—raising the effective 10.98% deduction closer to ~13.2%.",
      },
      {
        q: "Should I toggle Override channel fees if I'm not VAT-registered?",
        a: "Yes—tick Override channel fees and set Custom Fee % to ~13.18% (or ~11% if VAT-registered and reclaiming input tax) for penny-exact UK margins.",
      },
      {
        q: "Does Etsy UK charge fees on Royal Mail postage?",
        a: "Yes—the 6.5%, 4%, and 0.48% rates apply to the total order amount including Royal Mail Tracked 24/48 delivery.",
      },
      {
        q: "Can I use this for UK 3D printing jobs as well as laser work?",
        a: "Yes—simply use a 3D print template or enter your filament weight and printer hourly rate while keeping GBP (£) and Etsy UK selected.",
      },
      {
        q: "How do I price UK craft markets vs. Etsy UK?",
        a: "Compare Etsy UK against Square/SumUp UK in-person card reader fees (~1.69%–1.75% via Override Fees) to keep booth and online margins aligned.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "shopify-uk-europe-pricing-calculator",
      "amazon-handmade-uk-eu-calculator",
      "etsy-eu-eurozone-pricing-calculator",
    ],
  },
  {
    slug: "etsy-canada-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Etsy Canada (CAD)",
    name: "Etsy Canada Pricing & CAD Fee Calculator",
    title: "Etsy Canada Pricing & CAD Fee Calculator (GST/HST)",
    description:
      "Calculate Canadian Etsy prices in CAD (CA$) with 6.5% transaction, 3% processing, 0.50% Canada regulatory fee, CA$0.25 order fee, and Canada Post fees.",
    intro:
      "Built in Canadian Dollars (CA$) for Canadian makers—incorporating Etsy Canada's 10.0% combined fee structure, CA$0.25 fixed processing, ~CA$0.27 USD-indexed listing renewal, and Canada Post fee math.",
    quickAnswerLead:
      "Modeled CAD benchmark for a Canadian custom gift (CA$5.50 blank, 12 min setup, 40% net margin under Etsy Canada fees):",
    defaults: {
      mode: "laser",
      jobTitle: "Canadian Custom Laser / 3D Product",
      machinePreset: "co2",
      currency: "CAD",
      lockPageDefaults: true,
      blankCost: 5.5,
      packagingCost: 1.0,
      extrasCost: 0.4,
      wastePct: 7,
      machineMinutes: 7,
      machineHourlyRate: 22,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 32,
      quantity: 1,
      channel: "etsy_ca",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Etsy Canada CAD pricing across batch sizes",
    benchmarkIntro:
      "Live CAD unit prices accounting for Etsy Canada's 0.50% regulatory fee and USD-converted listing charges.",
    benchmarkScenarios: [
      {
        label: "Single custom CA item (Etsy Canada)",
        note: "10.0% + CA$0.52 total fixed fee · CA$5.50 blank",
        overrides: { quantity: 1 },
      },
      {
        label: "Cross-border US buyer order (currency conversion)",
        note: "Add 2.5% conversion if shop currency differs",
        overrides: {
          customPercentFee: 12.5,
          customFixedFee: 0.52,
        },
      },
      {
        label: "Canadian craft batch (5 units)",
        note: "Shared setup · CA$0.27/unit listing fee",
        overrides: { quantity: 5, setupMinutes: 15, laborMinutes: 3.5 },
      },
      {
        label: "Local team / corporate order (20 units)",
        note: "Amortized Canada shop setup",
        overrides: { quantity: 20, setupMinutes: 18, laborMinutes: 2.5 },
      },
    ],
    workedExample: {
      heading: "Canada's 0.50% regulatory fee & USD $0.20 listing conversion",
      body: "In Canada, Etsy collects 6.5% transaction + 3% processing + 0.50% Digital Services Tax/regulatory surcharge (10.0% total) plus CA$0.25 per order and a $0.20 USD (~CA$0.27–$0.28) listing fee. When Canada Post parcel rates run CA$14–$22, fees on postage add another CA$1.40–$2.20 per shipment.",
    },
    pitfalls: [
      {
        title: "Using US $1.00 = CA$1.00 assumptions on blanks and spools",
        detail:
          "Imported Baltic birch, acrylic, and specialty PLA filaments carry CAD exchange costs—enter local Canadian landed spool/blank pricing directly in CAD.",
      },
      {
        title: "Omitting Etsy's 10% deduction on expensive Canada Post shipping",
        detail:
          "Tracked Canada Post Expedited Parcels cost much more than USPS Ground Advantage; enter typical buyer-paid postage in Shipping Charged to Buyer.",
      },
    ],
    faqs: [
      {
        q: "What are the Etsy seller fees in Canada?",
        a: "Canadian Etsy shops pay 6.5% transaction fee, 3% + CA$0.25 payment processing, a 0.50% Canada regulatory operating fee (10.0% total), plus a $0.20 USD (~CA$0.27) listing renewal.",
      },
      {
        q: "Does Etsy Canada charge GST/HST on seller fees?",
        a: "Etsy collects GST/HST/QST on its seller service fees unless you enter a valid Canadian GST/HST registration number in your Etsy Billing settings.",
      },
      {
        q: "How do I account for 2.5% Etsy currency conversion fees?",
        a: "Keep your shop currency and bank payout currency matched in CAD—or tick Override channel fees if listing in USD while settling into a CAD bank account.",
      },
      {
        q: "Does Etsy charge fees on Canada Post shipping amounts?",
        a: "Yes—10.0% of total Canada Post shipping collected from buyers is deducted automatically in Etsy fees.",
      },
      {
        q: "What hourly labor rate works well in Canadian Dollars?",
        a: "Many Canadian maker shops target CA$30–$42/hr labor plus CA$20–$30/hr CO₂ or CA$2.50/hr FDM machine rates.",
      },
      {
        q: "How does Square Canada compare to Etsy for weekend markets?",
        a: "Square Canada charges 2.65% tap/chip processing with zero per-unit listing renewals—saving roughly ~7.5%+ per transaction at local Ontario, BC, or Alberta markets.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "etsy-uk-pricing-calculator",
      "etsy-australia-pricing-calculator",
      "craft-fair-pricing-calculator",
    ],
  },
  {
    slug: "etsy-australia-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Etsy Australia (AUD)",
    name: "Etsy Australia Pricing & AUD Fee Calculator",
    title: "Etsy Australia Pricing & AUD Fee Calculator (GST)",
    description:
      "Calculate Australian Etsy selling prices in AUD (A$) with 6.5% transaction, 3% processing, A$0.25 order fee, ~A$0.30 USD-indexed listing fee, and 10% GST notes.",
    intro:
      "Configured in Australian Dollars (A$) for AU laser cutters and 3D print shops—modeling Etsy AU's 9.5% percentage fees, A$0.25 order charge, USD-converted ~A$0.30 listing fee, and Australia Post tracked costs.",
    quickAnswerLead:
      "Modeled AUD benchmark for an Australian laser or 3D print item (A$6.50 material inputs, 12 min setup, 40% margin on Etsy AU):",
    defaults: {
      mode: "laser",
      jobTitle: "Australian Custom Laser / 3D Item",
      machinePreset: "co2",
      currency: "AUD",
      lockPageDefaults: true,
      blankCost: 6.5,
      packagingCost: 1.2,
      extrasCost: 0.45,
      wastePct: 7,
      machineMinutes: 7,
      machineHourlyRate: 25,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 35,
      quantity: 1,
      channel: "etsy_au",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Etsy Australia AUD pricing across quantities",
    benchmarkIntro:
      "Compares single AU Etsy listings against multi-pack bundles and Direct ABN business invoices.",
    benchmarkScenarios: [
      {
        label: "Single personalized AU gift (Etsy AU)",
        note: "9.5% + A$0.55 fixed · A$6.50 material",
        overrides: { quantity: 1 },
      },
      {
        label: "AU seller + 10% GST on Etsy seller fees",
        note: "Non-GST-registered effective ~10.45% fee",
        overrides: { customPercentFee: 10.45, customFixedFee: 0.6 },
      },
      {
        label: "AU wedding / market bundle (5 units)",
        note: "Shared setup · AusPost satchel",
        overrides: { quantity: 5, setupMinutes: 15, laborMinutes: 3.5 },
      },
      {
        label: "Local Aussie trade order (20 units)",
        note: "Bulk unit drop · ABN invoice comparison",
        overrides: { quantity: 20, setupMinutes: 18, laborMinutes: 2.5 },
      },
    ],
    workedExample: {
      heading: "AUD exchange impact on USD $0.20 listing fees & AusPost",
      body: "Because Etsy sets listing renewals at $0.20 USD, Australian sellers pay roughly A$0.30–$0.32 per unit sold depending on the AUD/USD rate—and pay 10% GST on Etsy's seller fees unless registered for Australian GST with an ABN.",
    },
    pitfalls: [
      {
        title: "Leaving 10% GST on Etsy fees uncounted for non-registered shops",
        detail:
          "If you haven't registered for GST (required above A$75,000 turnover), Etsy charges 10% GST on top of its transaction and listing fees.",
      },
      {
        title: "Under-pricing Australia Post flat-rate satchel fees",
        detail:
          "Even a small A$10.95 AusPost tracked parcel attracts ~A$1.04 in Etsy transaction and processing fees—enter postage inside Shipping Charged to Buyer.",
      },
    ],
    faqs: [
      {
        q: "What are Etsy fees in Australia?",
        a: "Australian Etsy sellers pay 6.5% transaction fee, 3% + A$0.25 Etsy Payments processing, and a $0.20 USD (~A$0.30) per-unit listing fee—plus 10% GST on seller fees if not GST-registered.",
      },
      {
        q: "Should I price AusPost tracked shipping separately or built-in?",
        a: "Either way, Etsy charges 9.5% on the total buyer payment (item + shipping). Add your AusPost parcel charge in Shipping Charged to Buyer so fees are covered automatically.",
      },
      {
        q: "What hourly shop wage makes sense in Australia?",
        a: "Most Aussie custom makers model A$32–$45/hr skilled labor plus A$20–$35/hr for CO₂ lasers or A$2.50–$3.50/hr for FDM printers.",
      },
      {
        q: "How do I include 10% GST in my listed price if GST-registered?",
        a: "If registered for Australian GST, factor 1/11th of your GST-inclusive domestic retail price or raise Target Margin / Custom Fee % accordingly.",
      },
      {
        q: "How does Square Australia compare at weekend markets?",
        a: "Square AU charges ~1.6%–1.9% in-person tap fees with zero listing renewals—leaving considerably more margin on weekend craft fair sales.",
      },
      {
        q: "Can I quote direct ABN business invoices in AUD here?",
        a: "Yes—switch Channel to Direct / Invoice and generate clean AUD quotes for local cafes, realtors, and schools.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "etsy-uk-pricing-calculator",
      "etsy-canada-pricing-calculator",
      "craft-fair-pricing-calculator",
    ],
  },
  {
    slug: "etsy-eu-eurozone-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Etsy EU (EUR & VAT)",
    name: "Etsy EU & Eurozone Pricing Calculator (EUR)",
    title: "Etsy EU & Eurozone Pricing Calculator (EUR & VAT)",
    description:
      "Calculate European Etsy prices in Euros (€) with 6.5% transaction, 4% EU payment processing, €0.30 order fee, ~€0.19 listing renewal, and VAT considerations.",
    intro:
      "Pre-configured in Euros (€) for makers in Germany, France, Netherlands, Ireland, and Spain—covering Etsy's 10.5% combined EU fee stack, €0.30 order fee, and EU VAT pricing math.",
    quickAnswerLead:
      "Modeled EUR benchmark for an EU laser or 3D printed order (€4.20 blank, 12 min setup, 40% margin on Etsy Eurozone):",
    defaults: {
      mode: "laser",
      jobTitle: "EU Laser / 3D Printed Custom Item",
      machinePreset: "co2",
      currency: "EUR",
      lockPageDefaults: true,
      blankCost: 4.2,
      packagingCost: 0.85,
      extrasCost: 0.35,
      wastePct: 7,
      machineMinutes: 7,
      machineHourlyRate: 16,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy_eu",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Etsy EU Eurozone quotes by batch & VAT treatment",
    benchmarkIntro:
      "Calculated in Euros comparing standard EU Etsy rates, VAT-on-fees scenarios, and bulk order amortization.",
    benchmarkScenarios: [
      {
        label: "Single personalized EU gift (Etsy EU)",
        note: "10.5% + €0.49 fixed fee · €4.20 blank",
        overrides: { quantity: 1 },
      },
      {
        label: "Small-business EU VAT on seller fees (~19–21%)",
        note: "Adjusted effective ~12.6% total fee deduction",
        overrides: { customPercentFee: 12.6, customFixedFee: 0.59 },
      },
      {
        label: "EU family bundle (4 identical items)",
        note: "Shared setup & EU parcel label",
        overrides: { quantity: 4, setupMinutes: 14, laborMinutes: 3.5 },
      },
      {
        label: "Local studio / boutique batch (20 units)",
        note: "Direct EU SEPA transfer vs. Etsy",
        overrides: { quantity: 20, setupMinutes: 16, laborMinutes: 2.5 },
      },
    ],
    workedExample: {
      heading: "EU 4% + €0.30 processing + country VAT adjustments",
      body: "Across most Eurozone countries, Etsy Payments charges 4% + €0.30 per order alongside the 6.5% transaction fee and $0.20 USD (~€0.19) listing renewal. Small sellers under national Kleinunternehmer/VAT thresholds who aren't VAT-registered also see local VAT added onto Etsy's monthly fee bill.",
    },
    pitfalls: [
      {
        title: "Using US 3% + $0.25 processing rates for Eurozone orders",
        detail:
          "Eurozone processing runs 4% + €0.30—plus 0.35%–0.40% regulatory operating fees in several EU states such as France, Italy, and Spain.",
      },
      {
        title: "Forgetting LUCID / EPR packaging compliance costs in Germany & France",
        detail:
          "Annual packaging registry fees and recycled mailer stock belong inside Packaging Cost (€0.85–€1.20/unit) on EU orders.",
      },
    ],
    faqs: [
      {
        q: "What fees does Etsy charge in Germany and the EU?",
        a: "Most Eurozone sellers pay 6.5% transaction fee, 4% + €0.30 Etsy Payments processing, ~$0.20 USD (~€0.19) per listing renewal, plus country regulatory fees (0.25%–0.40% in countries like FR/ES/IT).",
      },
      {
        q: "How do I include French, Italian, or Spanish regulatory fees?",
        a: "Tick Override channel fees and add 0.25%–0.40% to the 10.5% base rate (e.g., 10.90% total) for country-exact payout modeling.",
      },
      {
        q: "Do EU sellers pay VAT on Etsy fees?",
        a: "Unless you supply a valid EU VAT ID (reverse-charge mechanism), Etsy adds your local country's standard VAT rate (19%–23%) to its seller invoice.",
      },
      {
        q: "How should I factor high European electricity rates into machine hourly cost?",
        a: "In Germany or the Netherlands where power averages €0.30–€0.42/kWh instead of $0.16/kWh, adjust electricity rate inside our Machine Rate Calculator before pricing multi-hour prints.",
      },
      {
        q: "Does Etsy deduct 10.5% on DHL or PostNL shipping charged to buyers?",
        a: "Yes—enter buyer-paid EU postage in Shipping Charged to Buyer so transaction and payment fees on postage are automatically recovered.",
      },
      {
        q: "What direct payment options save fees for EU B2B clients?",
        a: "Accepting direct SEPA bank transfers via Invoice reduces payment fees to 0% on corporate or workshop bulk quotes.",
      },
    ],
    relatedSlugs: [
      "etsy-uk-pricing-calculator",
      "etsy-fee-calculator",
      "shopify-uk-europe-pricing-calculator",
      "amazon-handmade-uk-eu-calculator",
    ],
  },
  {
    slug: "etsy-offsite-ads-margin-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Etsy Offsite Ads (12%/15%)",
    name: "Etsy 12% vs. 15% Offsite Ads Margin Calculator",
    title: "Etsy 12% vs. 15% Offsite Ads Margin Calculator",
    description:
      "Model exact Etsy prices under 12% mandatory and 15% optional Offsite Ads—protecting net margin across 21.5% and 24.5% total marketplace deductions.",
    intro:
      "Pre-loaded with Etsy US + 15% Offsite Ads (24.5% percentage + $0.45 fixed) so you can see immediately how ad-attributed orders change required listing prices vs. 12% ($10k+/yr shops) and organic sales.",
    quickAnswerLead:
      "Modeled Offsite Ads benchmark ($6.50 material inputs, 14 min setup, 40% target net margin after 24.5% fees):",
    defaults: {
      mode: "laser",
      jobTitle: "Etsy Offsite Ads Protected Product",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 6.5,
      packagingCost: 1.0,
      extrasCost: 0.45,
      wastePct: 8,
      machineMinutes: 8,
      machineHourlyRate: 18,
      setupMinutes: 14,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy_offsite",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Organic Etsy vs. 12% Offsite Ads vs. 15% Offsite Ads",
    benchmarkIntro:
      "Side-by-side price comparison showing how blended ad attribution affects your required sticker price and net profit.",
    benchmarkScenarios: [
      {
        label: "Same job on Etsy Standard (0% Offsite Ads)",
        note: "9.5% + $0.45 fixed fees · organic search buyer",
        overrides: { channel: "etsy" },
      },
      {
        label: "Mandatory 12% Offsite Ads ($10k+/yr shop tier)",
        note: "21.5% combined fee + $0.45 fixed",
        overrides: { channel: "etsy_offsite_12" },
      },
      {
        label: "Standard 15% Offsite Ads (<$10k/yr shop tier)",
        note: "24.5% combined fee + $0.45 fixed",
        overrides: { channel: "etsy_offsite" },
      },
      {
        label: "Blended 30% Offsite Ad attribution strategy",
        note: "~14.0% weighted average fee (if 30% orders click ads)",
        overrides: { customPercentFee: 14.0, customFixedFee: 0.45 },
      },
    ],
    workedExample: {
      heading: "Blended margin math beats pricing 100% of listings for ads",
      body: "On a 15% Offsite Ads order, Etsy takes 24.5% ($9.5% standard + 15% ad) capped at $100 per order—turning a $40 sale into nearly $10.25 of fees. If 25% of your shop's revenue comes from Offsite Ads, your blended effective fee is roughly +3.0%–3.75% across all orders.",
    },
    pitfalls: [
      {
        title: "Running 25% net margins once crossing $10,000/yr Etsy revenue",
        detail:
          "Crossing $10k triggers mandatory 12% Offsite Ads participation—leaving a 25% margin item with just 13% profit (or near zero once shipping fees hit) on ad orders.",
      },
      {
        title: "Assuming the buyer only buys 1 item after clicking an Offsite Ad",
        detail:
          "Etsy charges the 12% or 15% Offsite Ad fee on ALL orders placed by that buyer within 30 days—and applies it to buyer-paid shipping too.",
      },
    ],
    faqs: [
      {
        q: "How much does Etsy Offsite Ads cost in total fees?",
        a: "Shops under $10,000/year pay 15% Offsite Ads on top of 9.5% standard fees (24.5% total + $0.45 fixed). Shops over $10,000/year pay 12% Offsite Ads (21.5% total + $0.45 fixed), capped at $100 per order.",
      },
      {
        q: "Should I raise all my Etsy prices by 15% to cover Offsite Ads?",
        a: "Raising every price by the full 15% can hurt organic conversion. Instead, calculate your blended rate (e.g., if 20% of sales are ad-attributed at 12%, add ~2.4%–3.5% across your catalog).",
      },
      {
        q: "Does Etsy charge the 12%/15% Offsite Ads fee on shipping too?",
        a: "Yes—unless shipping is free, Etsy applies Offsite Ads percentages to the total order paid by the buyer including shipping charges.",
      },
      {
        q: "Can I opt out of Offsite Ads after reaching $10,000/year?",
        a: "No—once any shop passes $10,000 USD in any trailing 12-month period, Offsite Ads participation becomes permanent at the discounted 12% tier.",
      },
      {
        q: "Why does the $100 max Offsite Ad cap help high-ticket orders?",
        a: "On large $1,000+ neon/acrylic signs or wholesale bundles, Etsy's Offsite Ad fee stops at $100—lowering the effective percentage on big-ticket items.",
      },
      {
        q: "How can I calculate a blended ad rate in MakerPrice?",
        a: "Check Override channel fees and enter your blended rate (for example, 9.5% + (0.25 × 12%) = 12.5% total percentage fee).",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "shopify-vs-etsy-pricing-calculator",
      "free-shipping-threshold-calculator",
      "shopify-uk-europe-pricing-calculator",
    ],
  },
  {
    slug: "shopify-uk-europe-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Shopify UK & EU Fees",
    name: "Shopify UK & EU Maker Store Pricing Calculator",
    title: "Shopify UK & EU Maker Store Pricing Calculator",
    description:
      "Calculate UK and European Shopify store pricing in GBP (£) or EUR (€) with Shopify Payments card fees (1.5%–2% + £0.25), PayPal rates, and Etsy fee savings.",
    intro:
      "Compare owning a Shopify storefront in the UK or Eurozone against Etsy UK/EU—accounting for lower European Shopify Payments rates (~2.0% + £0.25 on Basic UK) and repeat-customer order profit.",
    quickAnswerLead:
      "Modeled GBP benchmark for a UK Shopify custom print/laser order (£4.50 inputs, 12 min setup, 42% margin, UK Shopify Payments override):",
    defaults: {
      mode: "laser",
      jobTitle: "UK / EU Shopify Store Product",
      machinePreset: "co2",
      currency: "GBP",
      lockPageDefaults: true,
      blankCost: 4.5,
      packagingCost: 0.75,
      extrasCost: 0.3,
      wastePct: 7,
      machineMinutes: 7,
      machineHourlyRate: 14,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 22,
      quantity: 1,
      channel: "shopify",
      customPercentFee: 2.0,
      customFixedFee: 0.25,
      targetMarginPct: 42,
    },
    benchmarkHeading: "Shopify UK/EU vs. Etsy UK & PayPal checkout fees",
    benchmarkIntro:
      "Compares UK Shopify Payments (~2.0% + £0.25) against PayPal UK (~2.9% + £0.30) and Etsy UK Standard (10.98%).",
    benchmarkScenarios: [
      {
        label: "Shopify UK Payments Basic (2.0% + £0.25)",
        note: "Domestic UK Visa/Mastercard · £4.50 inputs",
        overrides: { customPercentFee: 2.0, customFixedFee: 0.25 },
      },
      {
        label: "PayPal / International Amex card (~3.4% + £0.30)",
        note: "Higher gateway mix on EU/UK cross-border",
        overrides: { customPercentFee: 3.4, customFixedFee: 0.3 },
      },
      {
        label: "Same product on Etsy UK Standard (10.98%)",
        note: "10.98% + £0.36 fixed · no monthly store cost",
        overrides: { channel: "etsy_uk", customPercentFee: "", customFixedFee: "" },
      },
      {
        label: "Repeat UK customer 4-pack bundle (Shopify)",
        note: "Lower fee per unit · higher AOV",
        overrides: { quantity: 4, setupMinutes: 15, laborMinutes: 3.5 },
      },
    ],
    workedExample: {
      heading: "UK Shopify Basic (~2.0%) saves ~9% every repeat checkout",
      body: "On Shopify Basic in the UK, domestic cards process at ~2.0% + £0.25 compared to Etsy UK's 10.98% + £0.36. On £650/month of repeat social or B2B sales, saving ~9% pays your entire ~£25/mo Shopify subscription while letting you own customer emails.",
    },
    pitfalls: [
      {
        title: "Using US 2.9% Shopify card rates when UK domestic Visa runs ~2.0%",
        detail:
          "UK and EU domestic Shopify Payments rates start lower (1.5%–2.1%), though cross-border cards and PayPal checkouts pull blended fees toward ~2.5%–3.0%.",
      },
      {
        title: "Switching off Etsy before building repeat social or QR-insert traffic",
        detail:
          "Shopify requires your own TikTok, Instagram, SEO, or B2B outreach—include packing-slip QR codes in Etsy orders so repeat buyers move to Shopify organically.",
      },
    ],
    faqs: [
      {
        q: "What are Shopify Payments fees in the UK and Europe?",
        a: "On Shopify Basic UK, online domestic credit/debit cards run 2.0% + £0.25 (dropping to 1.7%/1.5% on higher plans), while EU Eurozone Basic plans typically run 1.9%–2.1% + €0.25–€0.30.",
      },
      {
        q: "How much cheaper is Shopify UK than Etsy UK?",
        a: "You save roughly 8.5%–9.0% per sale over standard Etsy UK orders, and ~23% compared to Etsy Offsite Ads orders.",
      },
      {
        q: "Should I switch Currency to EUR for Eurozone Shopify stores?",
        a: "Yes—select EUR (€) in the Currency selector inside the calculator to quote exact Euro prices for German, Dutch, or French stores.",
      },
      {
        q: "How do I account for PayPal checkouts on Shopify?",
        a: "PayPal UK/EU often costs 2.9%–3.4% + £0.30; model a blended ~2.6% percentage rate via Override channel fees if 40% of buyers choose PayPal.",
      },
      {
        q: "When does Shopify Basic pay for its monthly plan in the UK?",
        a: "At £25/mo (annual billing) and ~9% fee savings over Etsy UK, roughly £280–£350/month of direct website orders covers the monthly platform cost.",
      },
      {
        q: "Does Shopify charge extra fees if I don't use Shopify Payments?",
        a: "Yes—using third-party gateways alone adds an extra 0.6%–2.0% Shopify transaction surcharge unless Shopify Payments is active.",
      },
    ],
    relatedSlugs: [
      "shopify-vs-etsy-pricing-calculator",
      "etsy-uk-pricing-calculator",
      "etsy-eu-eurozone-pricing-calculator",
      "amazon-handmade-uk-eu-calculator",
    ],
  },
  {
    slug: "amazon-handmade-uk-eu-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Amazon Handmade UK/EU",
    name: "Amazon Handmade UK & EU Fee Pricing Calculator",
    title: "Amazon Handmade UK & EU Fee Calculator (GBP/EUR)",
    description:
      "Calculate Amazon Handmade UK and European selling prices with 15% referral fees (12.24%–15.3% incl. Digital Services Tax), VAT context, and FBM shipping fees.",
    intro:
      "Model UK and EU Amazon Handmade prices in GBP (£) or EUR (€)—incorporating Amazon's 15% referral commission, UK 2% Digital Services Tax (~15.3% effective referral), and FBM postage deductions.",
    quickAnswerLead:
      "Modeled GBP benchmark for an Amazon Handmade UK custom product (£5.00 material inputs, 12 min setup, 40% target net margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Amazon Handmade UK / EU Custom Item",
      machinePreset: "co2",
      currency: "GBP",
      lockPageDefaults: true,
      blankCost: 5.0,
      packagingCost: 0.9,
      extrasCost: 0.4,
      wastePct: 7,
      machineMinutes: 8,
      machineHourlyRate: 14,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 22,
      quantity: 1,
      channel: "amazon_handmade",
      customPercentFee: 15.3,
      customFixedFee: 0,
      targetMarginPct: 40,
    },
    benchmarkHeading: "Amazon Handmade UK/EU vs. Etsy UK & Direct pricing",
    benchmarkIntro:
      "Shows GBP pricing under Amazon UK 15.3% referral (incl. DST) vs. EU 15% referral and Etsy UK.",
    benchmarkScenarios: [
      {
        label: "Amazon Handmade UK (15.3% incl. 2% DST)",
        note: "Zero monthly pro fee · FBM custom dispatch",
        overrides: { customPercentFee: 15.3, customFixedFee: 0 },
      },
      {
        label: "Amazon Handmade EU Germany/France (15% flat)",
        note: "15% referral fee · switch currency to EUR",
        overrides: { customPercentFee: 15.0, customFixedFee: 0 },
      },
      {
        label: "Same product on Etsy UK Standard (10.98%)",
        note: "Lower base fee unless Offsite Ads triggers",
        overrides: { channel: "etsy_uk", customPercentFee: "", customFixedFee: "" },
      },
      {
        label: "Personalised gift 4-pack bundle (Amazon UK)",
        note: "One box · FBM shipping spread cleanly",
        overrides: { quantity: 4, setupMinutes: 14, laborMinutes: 3.5 },
      },
    ],
    workedExample: {
      heading: "UK 2% Digital Services Tax turns 15% Amazon into 15.30%",
      body: "On Amazon.co.uk, Amazon adds a 2% Digital Services Tax surcharge onto seller fees—making a 15% Handmade referral fee equal 15.30% of gross order value including buyer-paid shipping. On a £35 order, Amazon deducts £5.36 before VAT adjustments.",
    },
    pitfalls: [
      {
        title: "Using Amazon Handmade for slow 7-day custom turnarounds without buffer",
        detail:
          "Amazon enforces strict Valid Tracking Rates and late-shipment metrics; build express packing time and reliable carrier boxes into Labor and Packaging Cost.",
      },
      {
        title: "Absorbing UK/EU VAT on Amazon fees when non-VAT registered",
        detail:
          "If not VAT-registered in the UK/EU, local VAT (19%–20%) on Amazon's 15% referral fee pushes true deductions from 15.3% up toward ~18.36%.",
      },
    ],
    faqs: [
      {
        q: "What fee does Amazon Handmade charge UK and European sellers?",
        a: "Amazon Handmade charges a 15% referral fee across UK and EU marketplaces (plus UK 2% DST = 15.3% total on Amazon.co.uk) while waiving the £25/€39 monthly Professional plan fee for approved artisans.",
      },
      {
        q: "Do I still pay Amazon referral fees if I charge separately for postage?",
        a: "Yes—Amazon's 15%–15.3% referral fee applies to the total amount paid by the customer including FBM shipping charges.",
      },
      {
        q: "How do non-VAT-registered UK makers adjust for VAT on Amazon fees?",
        a: "If Amazon charges 20% VAT onto its 15.3% seller fee and you cannot reclaim it, override Custom Fee % to ~18.36% so margins remain accurate.",
      },
      {
        q: "Can I use this calculator in Euros (€) for Amazon.de or Amazon.fr?",
        a: "Yes—pick EUR (€) in the Currency selector and set Custom Fee % to 15% (plus any EU country DST if applicable).",
      },
      {
        q: "Is FBA or FBM better for personalized laser and 3D products?",
        a: "Custom engraved names and made-to-order prints must ship FBM (Fulfilled by Merchant); non-custom stock items sent to FBA require adding FBA pick/pack fees inside Extras Cost.",
      },
      {
        q: "How does Amazon Handmade UK compare to Etsy UK on price?",
        a: "Amazon Handmade costs ~4.3% more than base Etsy UK, yet ~10.7% less than Etsy UK orders hit by 15% Offsite Ads.",
      },
    ],
    relatedSlugs: [
      "amazon-handmade-fee-calculator",
      "etsy-uk-pricing-calculator",
      "etsy-eu-eurozone-pricing-calculator",
      "shopify-uk-europe-pricing-calculator",
    ],
  },
  {
    slug: "international-shipping-duty-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Intl Shipping & VAT Fees",
    name: "International Maker Shipping & Marketplace VAT Calculator",
    title: "International Shipping & Marketplace Fee Calculator",
    description:
      "Calculate how international postage ($18–$35+), currency conversion (2.5%), and marketplace fees on shipping shrink export margins on Etsy and Shopify.",
    intro:
      "Cross-border orders look lucrative until Etsy or Shopify charges 9.5%–24.5% on a $25 international parcel label and 2.5% FX conversion. Model exact export payouts before turning on global shipping.",
    quickAnswerLead:
      "Modeled export benchmark for an item ($6.50 material inputs, $22 international postage billed to buyer, 24.5% fee or 9.5% + FX, 40% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "International Export Order (with $22 Postage)",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 6.5,
      packagingCost: 1.4,
      extrasCost: 0.4,
      wastePct: 8,
      machineMinutes: 8,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 7,
      laborHourlyRate: 28,
      shippingCharged: 22,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Export order fee drag across domestic vs. international postage",
    benchmarkIntro:
      "Demonstrates how $22 international shipping charged at cost creates an invisible fee loss unless grossed up.",
    benchmarkScenarios: [
      {
        label: "Domestic order ($5 shipping · Etsy US)",
        note: "Fee on shipping is just $0.48",
        overrides: { shippingCharged: 5 },
      },
      {
        label: "Canada / UK export ($22 shipping · Etsy US)",
        note: "9.5% fee on $22 postage adds $2.09 extra fee",
        overrides: { shippingCharged: 22 },
      },
      {
        label: "Australia / EU export + 15% Offsite Ads ($28 postage)",
        note: "24.5% fee on $28 postage eats $6.86 immediately",
        overrides: { shippingCharged: 28, channel: "etsy_offsite" },
      },
      {
        label: "Shopify Markets international checkout ($22 shipping)",
        note: "2.9% + 1.5% intl card fee (4.4%) on $22 = $0.97",
        overrides: {
          shippingCharged: 22,
          customPercentFee: 4.4,
          customFixedFee: 0.3,
        },
      },
    ],
    workedExample: {
      heading: "Why 'exact postage' loses money on international orders",
      body: "If an Etsy buyer in London pays $28 for USPS Priority International and you pay USPS $28 for the label, Etsy deducts $2.66 (9.5%)—or $6.86 if an Offsite Ad clicked—right out of your item's profit. Entering $22–$28 in Shipping Charged to Buyer automatically grosses up your listing price to cover postage fees.",
    },
    pitfalls: [
      {
        title: "Using exact Pirate Ship rates without a 10%–25% fee handling buffer",
        detail:
          "Unless you charge +$2–$6 shipping handling or bake postage fees into your item price, international labels silently drain $2–$7 of profit per box.",
      },
      {
        title: "Shipping fragile items globally without 8%–10% damage buffer",
        detail:
          "Long-haul air transit handles boxes roughly; include reinforced double-wall cartons in Packaging Cost and realistic Waste Buffer.",
      },
    ],
    faqs: [
      {
        q: "How do marketplaces charge fees on international shipping?",
        a: "Etsy, eBay, Amazon, and Shopify all apply their transaction/processing percentages to the full checkout total including international postage.",
      },
      {
        q: "Do I have to collect UK VAT or EU IOSS VAT myself on Etsy?",
        a: "Etsy automatically collects and remits buyer-side VAT/GST on qualifying orders into the UK, EU, Australia, and Canada—just make sure your customs label includes Etsy's IOSS/tax reference code.",
      },
      {
        q: "How much extra should I add to international shipping profiles?",
        a: "Adding roughly 12%–15% handling (or entering exact carrier label cost inside MakerPrice's Shipping Charged to Buyer field) protects your margin against fee deductions.",
      },
      {
        q: "Does Shopify charge extra for cross-border payments?",
        a: "Shopify Payments typically adds +1.0%–1.5% for international cards and +1.5%–2.0% for currency conversion if settling across currencies.",
      },
      {
        q: "Why does international customs paperwork add Labor Minutes?",
        a: "Checking HS tariff codes, printing 3-copy customs forms, and securely taping IOSS slips adds 2–4 extra handling minutes per parcel.",
      },
      {
        q: "Are heavy cutting boards or coasters worth shipping overseas?",
        a: "Lightweight items (under 8 oz: jewelry, leather patches, TPU drone parts, acrylic keychains) scale cleanly via Pirate Ship Simple Export Rate, whereas heavy hardwood boards often see $35+ postage shock.",
      },
    ],
    relatedSlugs: [
      "etsy-uk-pricing-calculator",
      "etsy-eu-eurozone-pricing-calculator",
      "free-shipping-threshold-calculator",
      "etsy-offsite-ads-margin-calculator",
    ],
  },
  {
    slug: "tiktok-shop-fee-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "TikTok Shop Fees",
    name: "TikTok Shop Pricing & Affiliate Margin Calculator",
    title: "TikTok Shop Pricing & Affiliate Fee Calculator",
    description:
      "Calculate TikTok Shop prices with standard 6% referral fees, 10%–20% creator affiliate commissions, flash coupon discounts, and 2-day dispatch prep.",
    intro:
      "Model profitable TikTok Shop prices across self-promoted organic videos (6% base referral fee) and creator affiliate campaigns (16%–26% stacked commission)—preventing viral clips from selling at a loss.",
    quickAnswerLead:
      "Modeled benchmark for a viral-ready product ($4.50 material inputs, 10 min batch setup, 6% base TikTok referral fee, 42% target margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "TikTok Shop Custom Print / Laser Product",
      machinePreset: "fdm",
      lockPageDefaults: true,
      filamentGrams: 95,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 22,
      packagingCost: 0.95,
      extrasCost: 0.5,
      wastePct: 8,
      machineMinutes: 210,
      machineHourlyRate: 1.75,
      setupMinutes: 6,
      laborMinutes: 5,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "tiktok_shop",
      targetMarginPct: 42,
    },
    benchmarkHeading: "TikTok Shop organic vs. creator affiliate pricing",
    benchmarkIntro:
      "Compares self-sold TikTok videos (6%) against 10% and 15% creator affiliate collaborations and TikTok flash promo discounts.",
    benchmarkScenarios: [
      {
        label: "Self-posted TikTok video (6% referral fee only)",
        note: "Zero affiliate split · organic FYP traffic",
        overrides: { channel: "tiktok_shop" },
      },
      {
        label: "TikTok Shop + 10% Creator Affiliate (16% total)",
        note: "6% TikTok fee + 10% creator payout",
        overrides: { customPercentFee: 16.0, customFixedFee: 0 },
      },
      {
        label: "TikTok Shop + 15% Affiliate + 5% Co-op Coupon (26%)",
        note: "Protects margin during viral creator campaigns",
        overrides: { customPercentFee: 26.0, customFixedFee: 0 },
      },
      {
        label: "2-pack impulse gift bundle on TikTok Shop",
        note: "Higher AOV beats $5 free-shipping thresholds",
        overrides: { quantity: 2, setupMinutes: 6, laborMinutes: 3.5 },
      },
    ],
    workedExample: {
      heading: "Affiliate creators change TikTok from 6% to 21%+ overnight",
      body: "On paper, TikTok Shop charges 6% referral vs. Etsy's 9.5%—making it tempting to slash prices. Yet once you turn on an Open Collaboration at 15% affiliate commission plus send free sample units, your true fee exceeds 21%—higher than base Etsy.",
    },
    pitfalls: [
      {
        title: "Pricing products strictly for the 6% fee before activating affiliates",
        detail:
          "If a creator's video explodes at a 15%–20% affiliate cut and you already priced at a razor-thin 6% baseline, 500 overnight orders can wreck shop cashflow.",
      },
      {
        title: "Ignoring TikTok's strict 2-business-day dispatch SLA on slow prints",
        detail:
          "TikTok penalizes late shipping; pre-batch stock prints (keeping Setup Minutes low) and build reliable box/tape time inside Labor Minutes.",
      },
    ],
    faqs: [
      {
        q: "What seller fee does TikTok Shop charge makers in the US?",
        a: "Standard US TikTok Shop referral fees sit at 6% for most physical craft, home, and toy categories—though creator affiliate commissions (often 10%–20%) stack directly on top.",
      },
      {
        q: "How do I include TikTok creator affiliate commission here?",
        a: "Tick Override channel fees and enter 6% + your affiliate percentage (for example, 16% or 21%) inside Custom Fee %.",
      },
      {
        q: "Where should free PR / creator sample costs be tracked?",
        a: "Estimate sample unit cost + shipping amortized across campaign orders (e.g., $0.35–$0.75/unit) inside Extras Cost.",
      },
      {
        q: "Does TikTok Shop work better for personalized items or ready-to-ship stock?",
        a: "TikTok Shop's fast dispatch windows strongly reward ready-to-ship stock (articulated toys, fidgets, planters, generic tumblers) over 1-week custom proofs.",
      },
      {
        q: "How does TikTok Shop compare to Etsy Offsite Ads?",
        a: "At 6% + 10% affiliate (16%), TikTok Shop still beats Etsy's 21.5%–24.5% Offsite Ads rates—especially on multi-pack bundles.",
      },
      {
        q: "Does TikTok charge fees on buyer shipping?",
        a: "Yes—referral and affiliate percentages are calculated on net product revenue after seller coupons; enter Shipping Charged to Buyer if testing subsidized postage.",
      },
    ],
    relatedSlugs: [
      "articulated-3d-toy-fidget-calculator",
      "etsy-fee-calculator",
      "shopify-vs-etsy-pricing-calculator",
      "free-shipping-threshold-calculator",
    ],
  },
  {
    slug: "michaels-makerplace-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Michaels MakerPlace",
    name: "Michaels MakerPlace Fee & Margin Calculator",
    title: "Michaels MakerPlace Fee & Margin Calculator",
    description:
      "Calculate Michaels MakerPlace selling prices under the 15% Basic referral tier vs. 10% Pro tier—covering US craft-buyer positioning and shipping fee math.",
    intro:
      "Pre-loaded with Michaels MakerPlace's 15% Basic commission so crafters and laser shops can price accurately alongside Etsy and Shopify—and test when upgrading to the 10% Pro plan pays off.",
    quickAnswerLead:
      "Modeled benchmark for a Michaels MakerPlace laser sign or decor piece ($5.50 blank, 12 min setup, 15% Basic referral tier, 42% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Michaels MakerPlace Custom Decor",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 5.5,
      packagingCost: 1.1,
      extrasCost: 0.45,
      wastePct: 7,
      machineMinutes: 8,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "michaels_makerplace",
      targetMarginPct: 42,
    },
    benchmarkHeading: "Michaels MakerPlace Basic (15%) vs. Pro (10%) vs. Etsy",
    benchmarkIntro:
      "Shows unit pricing across Michaels Basic free tier, paid Pro tier, and standard Etsy US listings.",
    benchmarkScenarios: [
      {
        label: "MakerPlace Basic free tier (15% referral)",
        note: "$0 monthly plan · zero per-listing fees",
        overrides: { channel: "michaels_makerplace" },
      },
      {
        label: "MakerPlace Pro tier (10% referral)",
        note: "10% commission after monthly Pro plan",
        overrides: { customPercentFee: 10.0, customFixedFee: 0 },
      },
      {
        label: "Same listing on Etsy US Standard (9.5% + $0.45)",
        note: "Slightly lower base fee on >$15 items",
        overrides: { channel: "etsy" },
      },
      {
        label: "Wedding / seasonal 4-piece craft bundle",
        note: "Zero per-unit listing renewal on MakerPlace",
        overrides: { quantity: 4, setupMinutes: 14, laborMinutes: 4 },
      },
    ],
    workedExample: {
      heading: "Zero listing fees help low-ticket items vs. 15% commission",
      body: "MakerPlace Basic charges a flat 15% commission with zero $0.20 per-listing renewals—meaning low-ticket craft stencils or earrings skip Etsy's fixed fee drag, while upgrading to Pro (10% fee) breaks even quickly once monthly sales cross ~$200–$400/mo.",
    },
    pitfalls: [
      {
        title: "Copying Etsy prices onto MakerPlace Basic without accounting for the +5.5% gap",
        detail:
          "Unless you're on the 10% Pro plan, Basic MakerPlace removes 15% vs. base Etsy's ~9.5%—build that ~5.5% cushion into retail prices or upgrade at volume.",
      },
      {
        title: "Participating in site-wide promo sales without margin checks",
        detail:
          "Check that a 20% seasonal craft coupon still leaves positive hourly labor once MakerPlace's 10%–15% commission clears.",
      },
    ],
    faqs: [
      {
        q: "What commission does Michaels MakerPlace charge sellers?",
        a: "MakerPlace's free Basic plan charges a 15% referral commission (including payment processing), while paid Professional tiers reduce referral fees to ~10% with zero per-listing fees.",
      },
      {
        q: "Are there listing fees like Etsy's $0.20 charge on MakerPlace?",
        a: "No—MakerPlace does not charge per-item listing renewals when uploading or renewing handmade craft listings.",
      },
      {
        q: "When is MakerPlace Pro (10%) worth paying monthly over Basic (15%)?",
        a: "Once monthly MakerPlace sales exceed roughly $200–$400/month (saving 5% per order), the reduced 10% commission easily covers the monthly tier.",
      },
      {
        q: "What products fit Michaels MakerPlace craft buyers best?",
        a: "Acrylic wedding signs, Baltic birch door hangers, laser cut stencils, polymer clay/cookie cutters, and DIY home-decor blanks sell strongly alongside traditional crafts.",
      },
      {
        q: "Does MakerPlace charge commission on shipping?",
        a: "Yes—calculate shipping costs inside Shipping Charged to Buyer below to verify net payout after commissions.",
      },
      {
        q: "Can I cross-list my Etsy catalog onto MakerPlace with adjusted pricing?",
        a: "Yes—use this calculator to set a +4% to +6% MakerPlace buffer on Basic tier, or match Etsy pricing once on the 10% Pro tier.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "amazon-handmade-fee-calculator",
      "laser-cut-mylar-stencil-calculator",
      "acrylic-cake-topper-pricing-calculator",
    ],
  },
  {
    slug: "ebay-3d-print-laser-fee-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "eBay Maker Fees (13.25%)",
    name: "eBay 3D Print & Laser Sales Fee Pricing Calculator",
    title: "eBay 3D Print & Laser Fee Pricing Calculator (13.25%)",
    description:
      "Calculate eBay selling prices for 3D printed replacement parts and laser gifts with 13.25% final value fees, $0.30/order charge, and Promoted Listings.",
    intro:
      "Pre-loaded with eBay's standard 13.25% + $0.30 final value fee for automotive brackets, appliance repair prints, drone spares, and laser tags—with options to stack Promoted Listings ad rates.",
    quickAnswerLead:
      "Modeled eBay benchmark for an aftermarket 3D printed bracket or custom tag ($2.40 filament/inputs, 3 hr print, 13.25% + $0.30 FVF, 42% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "eBay 3D Printed Replacement Part",
      machinePreset: "fdm",
      lockPageDefaults: true,
      filamentGrams: 75,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 0.85,
      extrasCost: 0.4,
      wastePct: 8,
      machineMinutes: 180,
      machineHourlyRate: 1.75,
      setupMinutes: 8,
      laborMinutes: 6,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "ebay_maker",
      targetMarginPct: 42,
    },
    benchmarkHeading: "eBay standard FVF vs. Promoted Listings & eBay Store tiers",
    benchmarkIntro:
      "Shows price targets across standard 13.25% eBay fees, +5% Promoted Listings Standard, and eBay Store fee discounts.",
    benchmarkScenarios: [
      {
        label: "eBay Standard Final Value Fee (13.25% + $0.30)",
        note: "Free seller tier · no store subscription",
        overrides: { channel: "ebay_maker" },
      },
      {
        label: "eBay + 5% Promoted Listings Standard (18.25%)",
        note: "Optional ad boost in competitive replacement categories",
        overrides: { customPercentFee: 18.25, customFixedFee: 0.3 },
      },
      {
        label: "eBay Starter/Basic Store in Tech/Business (~12.35%)",
        note: "Slightly discounted FVF for store subscribers",
        overrides: { customPercentFee: 12.35, customFixedFee: 0.3 },
      },
      {
        label: "Spare fastener / clip 4-pack listing (eBay)",
        note: "Spreads $0.30 fixed fee & USPS mailer across 4 units",
        overrides: { quantity: 4, setupMinutes: 10, laborMinutes: 3 },
      },
    ],
    workedExample: {
      heading: "Why replacement parts thrive on eBay vs. Etsy",
      body: "Buyers rarely search Etsy for broken dishwasher rollers, vintage radio knobs, or truck dashboard clips—they search eBay by OEM part number. Paying eBay's 13.25% FVF (plus ~2%–5% optional Promoted Ads) lets ready-to-ship functional prints command steady organic traffic.",
    },
    pitfalls: [
      {
        title: "Forgetting eBay calculates 13.25% on item + shipping + sales tax",
        detail:
          "Because eBay assesses final value fees on buyer sales tax (~6%–9%) too, true deductions often average ~14%–14.5% of pre-tax price unless buffered lightly.",
      },
      {
        title: "Over-bidding suggested 11%–13% Promoted Listings percentages",
        detail:
          "Niche replacement prints often rank well with 2%–4% Promoted Listings instead of eBay's inflated 12% suggested default.",
      },
    ],
    faqs: [
      {
        q: "What are eBay's selling fees for 3D prints and handmade laser items?",
        a: "Standard eBay categories charge a 13.25% final value fee (12.35% with an eBay Store in most categories) plus $0.30 per order ($0.40 above $10 in some updates).",
      },
      {
        q: "Does eBay charge final value fees on shipping and sales tax?",
        a: "Yes—eBay calculates 13.25% on the total checkout amount including shipping and state sales tax, adding roughly ~1% extra effective drag above the headline 13.25%.",
      },
      {
        q: "How do I include sales-tax fee drag and Promoted Listings in this tool?",
        a: "Use Override channel fees and enter ~14.3% (no ads) or ~18%–19% (with 4% Promoted Listings) inside Custom Fee %.",
      },
      {
        q: "Which maker products perform strongest on eBay?",
        a: "OEM replacement brackets, vintage audio/appliance knobs, drone/RC spares, tool battery mounts (DeWalt/Milwaukee), and tactical/workshop organizers.",
      },
      {
        q: "Should I list 1 clip or a 4-pack on eBay?",
        a: "Selling 2-pack or 4-pack replacement kits beats $7 single-clip listings because a $4.50 USPS label + $0.30 fee ruins micro-orders.",
      },
      {
        q: "How does eBay compare to Amazon Handmade and Etsy?",
        a: "Standard eBay (13.25%) sits nicely between base Etsy (9.5%) and Amazon Handmade (15%), while tapping high-intent repair and functional-part search traffic.",
      },
    ],
    relatedSlugs: [
      "automotive-bracket-3d-print-calculator",
      "drone-fpv-rc-3d-print-calculator",
      "etsy-fee-calculator",
      "cad-modeling-prototyping-quote-calculator",
    ],
  },
  {
    slug: "corporate-swag-bulk-quote-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Corporate Swag B2B",
    name: "Corporate Swag & Promo Merch Bulk Quote Calculator",
    title: "Corporate Swag & Promo Merch Bulk Quote Calculator",
    description:
      "Quote B2B corporate gift boxes, branded tumblers, and conference merch at 25, 50, and 100+ unit tiers—calculating real hourly wages and Direct invoice pricing.",
    intro:
      "Price branded onboarding gifts, realtor closing sets, and trade-show giveaways cleanly by the 25-, 50-, and 100-unit tier—verifying direct invoice quotes, palletized boxing labor, and hourly earnings.",
    quickAnswerLead:
      "Modeled corporate invoice benchmark for 50 laser-branded stainless tumblers ($8.50 blank, shared vector setup, Direct invoice, 38% net margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Corporate Branded Swag Order (50 Units)",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 8.5,
      packagingCost: 0.9,
      extrasCost: 0.25,
      wastePct: 6,
      machineMinutes: 9,
      machineHourlyRate: 18,
      setupMinutes: 25,
      laborMinutes: 4,
      laborHourlyRate: 30,
      quantity: 50,
      channel: "direct",
      targetMarginPct: 38,
    },
    benchmarkHeading: "Corporate merch unit pricing by B2B order volume",
    benchmarkIntro:
      "Shows Direct invoice pricing across 10-, 25-, 50-, and 100-unit corporate batches at a sustainable 38% B2B margin.",
    benchmarkScenarios: [
      {
        label: "Boutique client welcome pack (10 units)",
        note: "Shared logo proof · individual gift boxes",
        overrides: { quantity: 10, setupMinutes: 25, laborMinutes: 5 },
      },
      {
        label: "Mid-size office conference batch (25 units)",
        note: "25-unit Direct invoice · bulk sleeve wrap",
        overrides: { quantity: 25, setupMinutes: 25, laborMinutes: 4.5 },
      },
      {
        label: "Standard corporate merch order (50 units)",
        note: "Full-case pricing · 38% margin",
        overrides: { quantity: 50 },
      },
      {
        label: "Enterprise annual event (100 units)",
        note: "Palletized wholesale blanks · streamlined pack",
        overrides: {
          quantity: 100,
          blankCost: 7.4,
          packagingCost: 0.65,
          laborMinutes: 3,
          targetMarginPct: 35,
        },
      },
    ],
    workedExample: {
      heading: "Separating setup fees from 100-unit rotary production",
      body: "On 50 identical branded tumblers, your 25-minute vector logo conversion drops to just 0.5 minutes per cup—allowing competitive $22–$26 corporate invoicing on Direct payment while still earning full $30/hr shop labor + $18/hr machine payback + 38% net profit.",
    },
    pitfalls: [
      {
        title: "Paying credit card fees on $3,000+ B2B orders unnecessarily",
        detail:
          "Request ACH bank transfer or check on orders above $1,000 (Direct 0% fee)—or add 3% card surcharge / price on Shopify tier if corporate cards are required.",
      },
      {
        title: "Ignoring bulk un-boxing and re-wrapping minutes across 100 pieces",
        detail:
          "Opening 100 individual foam boxes, removing lids, rotary loading, wiping, and re-boxing takes 3–5 minutes per tumbler (5+ hours of real labor on 100 cups).",
      },
    ],
    faqs: [
      {
        q: "How much discount should I give corporate bulk orders vs. Etsy singles?",
        a: "Instead of picking an arbitrary 30%–40% markdown, set your real Quantity (25, 50, or 100), set Channel to Direct / Invoice, and adjust Target Margin to 35%–40%—the calculator computes exact safe volume breaks automatically.",
      },
      {
        q: "Should I invoice B2B clients via Direct ACH or send them to Etsy?",
        a: "Always invoice B2B orders directly via ACH/Wave/QuickBooks/Stripe—sending a $2,500 corporate order through Etsy wastes $240–$600 in marketplace fees.",
      },
      {
        q: "How do I charge for a physical pre-production sample proof?",
        a: "Quote Quantity = 1 first as a paid sample (usually $35–$65), or roll sample expense into Setup Minutes / Extras Cost on confirmed bulk POs.",
      },
      {
        q: "Where do wholesale blank volume breaks (case pricing) go?",
        a: "Update Blank Cost when ordering full 25- or 50-piece cases from wholesalers like JDS or MakerFlo so both you and your corporate buyer share case savings.",
      },
      {
        q: "Can I generate a clean corporate proposal PDF from this page?",
        a: "Yes—open Quote Details & Print PDF at the bottom of the calculator to enter the client company name, validity window, and export a formatted estimate.",
      },
      {
        q: "What payment terms work best for small laser & 3D print B2B orders?",
        a: "Most small fabrication shops require 50% deposit (or 100% upfront under $1,000) before purchasing custom blanks and 50% on completion/tracking.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "wholesale-moq-tier-pricing-calculator",
      "rush-order-surcharge-calculator",
      "faire-wholesale-pricing-calculator",
    ],
  },
  {
    slug: "rush-order-surcharge-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Rush Order Surcharges",
    name: "Rush Order & Express Turnaround Pricing Calculator",
    title: "Rush Order & Express Turnaround Pricing Calculator",
    description:
      "Calculate exact rush-order premiums (+25% to +50% margin or overtime labor) for 24–48 hour laser and 3D print jobs without squeezing regular queue orders.",
    intro:
      "Quantify fair express-turnaround pricing for last-minute wedding gifts, broken prototype emergencies, and 48-hour corporate deadlines by modeling overtime labor rates, machine priority allocation, and elevated waste.",
    quickAnswerLead:
      "Modeled 48-hour rush benchmark ($6.50 material inputs, 1.5× overtime shop wage $42/hr, bumped 52% target margin, Direct express quote):",
    defaults: {
      mode: "laser",
      jobTitle: "48-Hour Rush Custom Production",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 6.5,
      packagingCost: 1.5,
      extrasCost: 1.0,
      wastePct: 12,
      machineMinutes: 12,
      machineHourlyRate: 24,
      setupMinutes: 18,
      laborMinutes: 8,
      laborHourlyRate: 42,
      quantity: 1,
      channel: "direct",
      targetMarginPct: 52,
    },
    benchmarkHeading: "Standard 5-day turnaround vs. 48-hour & 24-hour rush tiers",
    benchmarkIntro:
      "Compares normal shop queue pricing against next-day and weekend-overtime express tiers.",
    benchmarkScenarios: [
      {
        label: "Standard 5–7 business day queue (baseline)",
        note: "$28/hr normal labor · 40% target margin",
        overrides: {
          laborHourlyRate: 28,
          machineHourlyRate: 18,
          wastePct: 8,
          targetMarginPct: 40,
        },
      },
      {
        label: "48-Hour Priority Express (+35–40% price uplift)",
        note: "$42/hr priority labor · 52% margin · extra prep",
        overrides: { quantity: 1 },
      },
      {
        label: "Same-Day / Overnight Emergency Print or Laser",
        note: "$55/hr after-hours rate · 58% margin · extra spare blank",
        overrides: {
          laborHourlyRate: 55,
          machineHourlyRate: 30,
          wastePct: 18,
          targetMarginPct: 58,
        },
      },
      {
        label: "Event / trade-show 15-unit rush batch (Direct)",
        note: "Weekend batch overtime · expedited shipping box",
        overrides: {
          quantity: 15,
          setupMinutes: 25,
          laborMinutes: 6,
        },
      },
    ],
    workedExample: {
      heading: "Rush fees pay for queue displacement & spare-blank insurance",
      body: "Accepting a Friday afternoon order for a Monday conference means bumping scheduled queue orders, paying retail local prices or 2-day courier fees for spare blanks (Extra Cost + Waste Buffer), and working weekend hours—requiring both higher hourly rates and a +50% margin target.",
    },
    pitfalls: [
      {
        title: "Charging a tiny flat '$5 rush fee' on complex custom items",
        detail:
          "A flat $5 fee barely buys coffee after fees—express turnarounds should adjust labor/machine priority and target margin proportionally to job size (typically +25% to +60%).",
      },
      {
        title: "Running 1-of-1 rush jobs with zero backup blank in hand",
        detail:
          "With no time to reorder a ruined walnut board or failed nylon print, raise Waste Buffer to 12%–20% so keeping a spare blank ready never erodes profit.",
      },
    ],
    faqs: [
      {
        q: "How much should a laser or 3D print shop charge for a rush order?",
        a: "Most custom fabrication shops add a +25% to +50% rush surcharge for 48–72 hour turnarounds, and +50% to +100% for same-day or weekend overtime jobs.",
      },
      {
        q: "How do I separate shipping upgrade cost from the rush production fee?",
        a: "Quote the priority production price here first, then bill exact UPS Next Day Air / Priority Express postage on top so buyers clearly see courier costs vs. shop rush work.",
      },
      {
        q: "Where do expedited blank supplier shipping costs go?",
        a: "Add emergency Amazon Prime or overnight blank shipping fees divided by order quantity inside Extras Cost.",
      },
      {
        q: "Should rush orders have a stricter cancellation and proof-approval policy?",
        a: "Yes—require 100% upfront payment and written artwork sign-off immediately upon quoting before cutting or slicing.",
      },
      {
        q: "How does bumping Target Margin vs. Labor Rate show up in quotes?",
        a: "Raising Labor Hourly Rate (to 1.5× overtime) and Target Margin (e.g., 52%–55%) gives you a defensible itemized price that rewards working late safely.",
      },
      {
        q: "Can I send a quick rush estimate PDF via text or email?",
        a: "Yes—use Quote Details & Print PDF at the bottom of the calculator with Valid for: 1 day so express slots don't stay open indefinitely.",
      },
    ],
    relatedSlugs: [
      "corporate-swag-bulk-quote-calculator",
      "cad-modeling-prototyping-quote-calculator",
      "bulk-laser-quote-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
  {
    slug: "wholesale-moq-tier-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Wholesale MOQ Tiers",
    name: "Wholesale MOQ Tier Pricing Calculator (10/25/50/100)",
    title: "Wholesale MOQ Tier Pricing Calculator (10–100+ Units)",
    description:
      "Build profitable wholesale MOQ pricing sheets across 10, 25, 50, and 100 units—protecting real hourly wages and avoiding the classic 50%-off retail margin trap.",
    intro:
      "Design clean retail vs. direct wholesale and Faire line-sheet tiers (10 / 25 / 50 / 100 MOQ) grounded in real batch setup savings rather than risky '50% off Etsy price' guesswork.",
    quickAnswerLead:
      "Modeled 25-unit wholesale MOQ benchmark ($2.80 blank/filament, 6 min machine time, 20 min shared setup, Direct 38% net margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Wholesale Line-Sheet SKU (25-Unit MOQ)",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 2.8,
      packagingCost: 0.45,
      extrasCost: 0.25,
      wastePct: 6,
      machineMinutes: 6,
      machineHourlyRate: 18,
      setupMinutes: 20,
      laborMinutes: 3.5,
      laborHourlyRate: 26,
      quantity: 25,
      channel: "direct",
      targetMarginPct: 38,
    },
    benchmarkHeading: "Wholesale MOQ price schedule across 10, 25, 50 & 100 units",
    benchmarkIntro:
      "Shows exact Direct wholesale vs. Faire 15% wholesale pricing as batch quantity increases.",
    benchmarkScenarios: [
      {
        label: "Retail 1-unit baseline (Etsy comparison)",
        note: "Single item retail benchmark · 45% margin",
        overrides: { quantity: 1, targetMarginPct: 45, channel: "etsy" },
      },
      {
        label: "Starter boutique MOQ (10 units · Direct)",
        note: "Low entry minimum · 38% net shop margin",
        overrides: { quantity: 10 },
      },
      {
        label: "Standard wholesale case (25 units · Faire vs Direct)",
        note: "Includes Faire 15% fee column for comparison",
        overrides: { quantity: 25, channel: "faire" },
      },
      {
        label: "Master distributor pallet tier (100 units)",
        note: "Bulk blank break · 2.5 min pack labor · Direct",
        overrides: {
          quantity: 100,
          blankCost: 2.25,
          laborMinutes: 2.5,
          targetMarginPct: 34,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Why batch production beats flat 50% off retail discounts",
      body: "On a $30 Etsy item, flatly offering '50% off wholesale' ($15) might look generous—until $7 in unit cost + labor leaves only $8 (or less after Faire's 15% fee). Running 25 units on one jig slashes setup and packing minutes, letting you quote $11–$13 direct wholesale at a true 38% net margin.",
    },
    pitfalls: [
      {
        title: "Using the same wholesale discount percentage across 3D prints and laser goods",
        detail:
          "Laser blanks cut in 4 minutes scale dramatically with 25-unit jigs; an 8-hour 3D print still ties up 8 printer hours per unit even at 50 units, limiting realistic bulk discounts.",
      },
      {
        title: "Setting single-SKU MOQs too low for custom setup fees",
        detail:
          "For wholesale buyers requesting custom store logos, require 25+ units per SKU or charge an explicit setup fee so custom vector work pays cleanly.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate a fair wholesale MOQ (Minimum Order Quantity)?",
        a: "Pick the quantity where your Setup Minutes amortize below ~1 minute per unit (typically 10–25 units for laser/craft stock or 6–12 units for multi-hour 3D prints), ensuring your unit wholesale price easily gives retailers a 2×–2.2× markup.",
      },
      {
        q: "What profit margin should makers keep on wholesale orders?",
        a: "Healthy small fabrication shops generally target 32%–42% net profit margin on wholesale batches after paying themselves real labor wages and machine wear.",
      },
      {
        q: "Should Direct wholesale and Faire Wholesale have different minimums?",
        a: "Many makers set a lower MOQ ($150–$200) for Direct invoices and require $250+ on Faire to absorb Faire's 15% reorder and 25% opening commissions.",
      },
      {
        q: "Can a 50% retail discount ever lose money?",
        a: "Yes—especially on items with high hand-finishing labor or multi-hour 3D print runtimes where unit production costs stay high even in bulk.",
      },
      {
        q: "How do I show 10 / 25 / 50 / 100 price breaks automatically?",
        a: "Check the Built-in Bulk & Wholesale Pricing Tiers table inside the calculator below—it computes 1, 5, 10, 25, 50, and 100 unit breaks live from your current inputs.",
      },
      {
        q: "Who pays freight shipping on wholesale MOQ orders?",
        a: "Standard B2B wholesale terms charge actual shipping/freight to the retail buyer separately on the invoice unless built into high-volume pallet tiers.",
      },
    ],
    relatedSlugs: [
      "faire-wholesale-pricing-calculator",
      "corporate-swag-bulk-quote-calculator",
      "consignment-boutique-split-calculator",
      "bulk-laser-quote-calculator",
    ],
  },
  {
    slug: "stl-licensing-royalty-cost-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "STL License Royalties",
    name: "Commercial STL License & Royalty Pricing Calculator",
    title: "Commercial STL License & Royalty Pricing Calculator",
    description:
      "Calculate how monthly Patreon, Thangs, and Cults3D merchant subscriptions ($10–$50/mo) convert into per-unit costs across 10, 30, and 100 monthly 3D prints.",
    intro:
      "Turn fixed monthly designer subscriptions (Patreon, Tribes, Thangs commercial tiers) or per-unit STL royalties into exact per-print unit costs inside your 3D printing quotes—preventing niche sellers from eating royalty overhead.",
    quickAnswerLead:
      "Modeled licensed 3D print benchmark (95g specialty PLA, 4 hr run, $1.25/unit STL license allocation on ~20 sales/mo, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Licensed Commercial STL 3D Print",
      machinePreset: "fdm",
      lockPageDefaults: true,
      filamentGrams: 95,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 26,
      packagingCost: 1.0,
      extrasCost: 1.25,
      wastePct: 8,
      machineMinutes: 240,
      machineHourlyRate: 1.75,
      setupMinutes: 6,
      laborMinutes: 5,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "STL subscription cost per unit by monthly sales volume",
    benchmarkIntro:
      "Demonstrates how spreading a $25/mo designer merchant license across 5, 20, 50, or 100 monthly prints shifts unit pricing.",
    benchmarkScenarios: [
      {
        label: "Low volume (5 sold prints/mo on $25/mo tier)",
        note: "$5.00 royalty burden per unit in Extras Cost",
        overrides: { extrasCost: 5.0 },
      },
      {
        label: "Steady seller (20 sold prints/mo on $25/mo tier)",
        note: "$1.25 royalty burden per unit",
        overrides: { extrasCost: 1.25 },
      },
      {
        label: "High-volume craft fair farm (60/mo on $25/mo)",
        note: "$0.42 royalty/unit · Square booth checkout",
        overrides: {
          extrasCost: 0.42,
          packagingCost: 0.25,
          channel: "craft_fair",
        },
      },
      {
        label: "10%–15% per-sale royalty licensing program",
        note: "Flat $1.25 hardware + higher margin cushion",
        overrides: { targetMarginPct: 50, extrasCost: 2.5 },
      },
    ],
    workedExample: {
      heading: "Subscriptions look cheap until you stack 6 creator Patreons",
      body: "Subscribing to five $20/mo STL creators costs $100/month ($1,200/yr). If your shop sells 80 total licensed prints per month across those 5 lines, every single print carries $1.25 in pure licensing overhead before filament, wear, or Etsy fees.",
    },
    pitfalls: [
      {
        title: "Subscribing to 10 designer memberships that generate under 3 sales each",
        detail:
          "Audit every monthly Patreon/Tribes fee quarterly—if a $20/mo creator brings only 2 sales ($10/unit licensing cost!), drop inactive licenses or raise prices.",
      },
      {
        title: "Forgetting multi-color purge + license royalties together",
        detail:
          "Licensed multi-color flexi animals often carry both $1.00+ royalty burden and 30g–80g purge waste—price both cleanly before launching Etsy listings.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate commercial STL license cost per 3D print?",
        a: "Divide your monthly commercial creator subscription (e.g., $25/month) by the average monthly units sold from that creator (e.g., 20 units = $1.25/unit), and enter that figure inside Extras Cost.",
      },
      {
        q: "What if a designer charges a per-unit royalty percentage instead of flat monthly fees?",
        a: "Use Override channel fees to add the royalty % (e.g., 9.5% Etsy + 10% royalty = 19.5%) so your retail price scales automatically.",
      },
      {
        q: "Do commercial STL memberships cover both Etsy and in-person craft fairs?",
        a: "Most Patreon, Thangs, and MyMiniFactory merchant tiers allow physical sales both online and at markets—always double-check tier caps and attribution rules.",
      },
      {
        q: "Can I sell digital STL files back to buyers under a merchant tier?",
        a: "Almost never—commercial seller memberships cover physical 3D-printed objects only, never reselling or sharing digital STLs.",
      },
      {
        q: "What about one-time commercial file purchases (e.g., $45 forever license)?",
        a: "Amortize one-time file buyouts across your expected first 25–50 units ($0.90–$1.80/unit) until paid back.",
      },
      {
        q: "How does full-plate farm batching help licensed STL profits?",
        a: "Filling full overnight plates on a P1S or K1 lets you sell more volume per month, lowering per-unit subscription overhead toward $0.35–$0.75 each.",
      },
    ],
    relatedSlugs: [
      "articulated-3d-toy-fidget-calculator",
      "tabletop-terrain-mini-base-calculator",
      "3d-print-batch-quote-calculator",
      "craft-fair-pricing-calculator",
    ],
  },
  {
    slug: "consignment-boutique-split-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Consignment (60/40 vs 70/30)",
    name: "Local Boutique Consignment Split Calculator (60/40 vs 70/30)",
    title: "Boutique Consignment Split Calculator (60/40 & 70/30)",
    description:
      "Calculate retail prices and maker payouts for local gift-shop consignment agreements—comparing 70/30, 60/40, and 50/50 commission splits against Etsy fees.",
    intro:
      "Evaluate local boutique, museum gift shop, and artisan gallery consignment offers using 30%, 40%, or 50% store commissions—plus display-stand hardware, restocking trips, and unpaid shelf duration.",
    quickAnswerLead:
      "Modeled 60/40 consignment benchmark ($4.20 blank, 10 min batch prep, 40% maker store commission, 38% net profit margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Consignment Store Inventory SKU",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 4.2,
      packagingCost: 0.45,
      extrasCost: 0.35,
      wastePct: 7,
      machineMinutes: 6,
      machineHourlyRate: 18,
      setupMinutes: 6,
      laborMinutes: 4,
      laborHourlyRate: 26,
      quantity: 10,
      channel: "direct",
      customPercentFee: 40,
      customFixedFee: 0,
      targetMarginPct: 38,
    },
    benchmarkHeading: "Consignment payout math: 70/30 vs. 60/40 vs. 50/50 splits",
    benchmarkIntro:
      "Shows required shelf sticker price to earn a 38% net maker margin across different consignment commissions.",
    benchmarkScenarios: [
      {
        label: "Favorable 70/30 maker split (30% shop cut)",
        note: "Strong artisan co-op or local gift boutique deal",
        overrides: { customPercentFee: 30, customFixedFee: 0 },
      },
      {
        label: "Standard 60/40 consignment (40% shop cut)",
        note: "Most common curated gift-shop consignment split",
        overrides: { customPercentFee: 40, customFixedFee: 0 },
      },
      {
        label: "Traditional 50/50 gallery split (50% shop cut)",
        note: "Requires 38%–40% margin compression or higher MSRP",
        overrides: {
          customPercentFee: 50,
          customFixedFee: 0,
          targetMarginPct: 32,
        },
      },
      {
        label: "Direct craft fair booth (Square 2.6% + $0.10)",
        note: "Keep ~97% instead of splitting with a shop",
        overrides: {
          channel: "craft_fair",
          customPercentFee: "",
          customFixedFee: "",
        },
      },
    ],
    workedExample: {
      heading: "Why a 60/40 split requires higher sticker prices or lean batches",
      body: "On a 60/40 consignment deal, the store keeps 40%—twice as high as Etsy Offsite Ads—while you still front 100% of blanks, display easels, and delivery trips. To keep real wages and a 38% margin on a $10 production-cost SKU, shelf MSRP must land near ~$45 (or wholesale buyouts become far safer).",
    },
    pitfalls: [
      {
        title: "Leaving damaged shelf-display stock and missing barcodes uncounted",
        detail:
          "Hand-printed tags, display racks, and sunny-window fading/breakage add ~7%–10% hidden loss across a 6-month consignment shelf.",
      },
      {
        title: "Accepting 50/50 consignment when upfront wholesale buyouts exist",
        detail:
          "Under 50/50 consignment you bear inventory risk AND get paid months later; push high-turnover stores toward 25-unit wholesale MOQ orders instead.",
      },
    ],
    faqs: [
      {
        q: "What is a standard consignment split for handmade laser and 3D products?",
        a: "Most local gift boutiques and artisan co-ops offer 70/30 (70% to maker, 30% to shop) or 60/40 (60% to maker, 40% to shop), sometimes alongside a small $25–$75/mo shelf rental fee.",
      },
      {
        q: "How do I account for a monthly booth/shelf rent inside consignment?",
        a: "Divide your monthly shelf fee (e.g., $40/mo) by average monthly units sold at that store (e.g., 20 units = $2.00/unit) and enter it inside Extras Cost.",
      },
      {
        q: "Should consignment prices match my Etsy retail prices?",
        a: "Keep prices aligned closely across channels, or offer exclusive local town/state engravings in boutiques priced cleanly for 60/40 math.",
      },
      {
        q: "Which items work best on consignment shelves?",
        a: "Ready-to-gift regional items—town-name coasters, state-shaped cutting boards, ornaments, earrings, and pocket fidgets—that require zero custom proofing.",
      },
      {
        q: "Does the shop pay credit card fees out of their 30%–40% cut?",
        a: "Usually yes on reputable 60/40 contracts, though some shops deduct another 3% card fee from your payout—confirm and add 3% in Custom Fee % if needed.",
      },
      {
        q: "When is wholesale better than consignment?",
        a: "Whenever a shop moves 15+ units/month reliably, transitioning them to Wholesale MOQ orders gets you paid upfront with zero dead-inventory risk.",
      },
    ],
    relatedSlugs: [
      "wholesale-moq-tier-pricing-calculator",
      "craft-fair-pricing-calculator",
      "faire-wholesale-pricing-calculator",
      "laser-cut-earrings-jewelry-calculator",
    ],
  },
  {
    slug: "free-shipping-threshold-calculator",
    category: "channels",
    categoryLabel: "Channels & Fees",
    shortTitle: "Free Shipping Pricing",
    name: "Built-In 'Free Shipping' Price Calculator (Etsy & Shopify)",
    title: "Built-In 'Free Shipping' Price Calculator (Etsy/Shopify)",
    description:
      "Calculate how much to raise retail prices when offering 'Free Shipping' (or Etsy $35+ Free Shipping Guarantee)—including marketplace fees on baked-in postage.",
    intro:
      "Convert separate carrier postage ($4.75–$12.00 USPS/UPS) into fee-protected 'Free Shipping' sticker prices so Etsy's 9.5%–24.5% commission and Shopify's 2.9% fee never subtract from your shipping label.",
    quickAnswerLead:
      "Modeled Free Shipping benchmark ($4.50 inputs, $5.50 built-in USPS label baked into Extras/Packaging, 40% margin on Etsy US):",
    defaults: {
      mode: "laser",
      jobTitle: "Free-Shipping Listed Product ($5.50 Label Included)",
      machinePreset: "co2",
      lockPageDefaults: true,
      blankCost: 4.5,
      packagingCost: 6.4,
      extrasCost: 0.35,
      wastePct: 7,
      machineMinutes: 7,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 5,
      laborHourlyRate: 28,
      shippingCharged: 0,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Free Shipping baked-in pricing vs. buyer-paid postage",
    benchmarkIntro:
      "Shows why simply adding '$5.50' to your sticker price for Free Shipping actually loses money once fees & margin apply.",
    benchmarkScenarios: [
      {
        label: "Lightweight First-Class / Ground ($4.75 label baked in)",
        note: "$0.90 mailer + $4.75 postage inside Packaging",
        overrides: { packagingCost: 5.65 },
      },
      {
        label: "Mid-weight padded box ($6.50 USPS label baked in)",
        note: "$1.10 box + $6.50 postage inside Packaging",
        overrides: { packagingCost: 7.6 },
      },
      {
        label: "Heavy cutting board Priority ($11.50 label baked in)",
        note: "$1.80 box + $11.50 shipping · high coastal variance",
        overrides: { packagingCost: 13.3, blankCost: 8.5, machineMinutes: 12 },
      },
      {
        label: "Etsy $35+ Free Shipping on 2-unit bundle",
        note: "Shared single label across 2 items cuts cost/unit in half",
        overrides: {
          quantity: 2,
          packagingCost: 3.8,
          setupMinutes: 14,
          laborMinutes: 4,
        },
      },
    ],
    workedExample: {
      heading: "Adding '$5' for '$5 Free Shipping' loses ~$0.68+ in fees",
      body: "On Etsy, adding exactly $5.00 onto your item price to cover a $5.00 label triggers $0.48 in standard fees (or $1.23 with Offsite Ads), leaving you short—and makes Zone 8 coast-to-coast parcels painful unless averaged cleanly inside Packaging Cost.",
    },
    pitfalls: [
      {
        title: "Doubling built-in postage profit unfairly—or under-recovering Zone 8 labels",
        detail:
          "Because Packaging Cost sits before margin, test both baking exact postage here (plus Target Margin buffer) vs. using Shipping Charged to Buyer + cost override for exact dollar pass-through.",
      },
      {
        title: "Offering universal 'Free Shipping' on 3-lb oversized wood signs across US zones",
        detail:
          "Shipping a 16×24 board costs $9 locally vs. $26 coast-to-coast; cap Free Shipping at $35+ lighter parcels or separate calculated UPS/USPS rates on heavy goods.",
      },
    ],
    faqs: [
      {
        q: "How much should I raise my item price to offer 'Free Shipping'?",
        a: "Add your average carrier label cost divided by (1 − Marketplace Fee%), e.g., for a $5.50 USPS label on standard Etsy (9.5% fee), your sticker price must rise by at least $6.08 just to break even on postage.",
      },
      {
        q: "Does Etsy $35+ Free Shipping Guarantee hurt or help single-item margins?",
        a: "It helps conversion when buyers hit $35 by ordering 2–3 units together (since one shipping label covers the whole box), provided your $15 single-unit listings aren't losing money.",
      },
      {
        q: "Where do I enter my shipping label cost when testing Free Shipping?",
        a: "Add carton cost + average USPS/UPS label cost directly inside Packaging Cost and keep Shipping Charged to Buyer at $0.",
      },
      {
        q: "How do multi-unit carts affect baked-in Free Shipping?",
        a: "If a buyer orders 3 items with $6 Free Shipping baked into every item, you collect $18 toward one $8 box—generating extra shipping surplus automatically.",
      },
      {
        q: "Should heavy items (over 2 lbs) offer Free Shipping?",
        a: "Usually no—carrier zone swings ($8 vs $28) make calculated shipping or partial flat-rate shipping far safer on heavy wood boards and large 3D terrain.",
      },
      {
        q: "Does Shopify charge fees on Free Shipping prices too?",
        a: "Yes—Shopify takes 2.9% of the entire order total whether shipping is separate or baked into the sticker price.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "etsy-offsite-ads-margin-calculator",
      "international-shipping-duty-calculator",
      "shopify-vs-etsy-pricing-calculator",
    ],
  },
  {
    slug: "pla-vs-petg-vs-asa-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "PLA vs PETG vs ASA Cost",
    name: "PLA vs. PETG vs. ASA Cost-per-Part Calculator",
    title: "PLA vs. PETG vs. ASA Cost-per-Part Calculator",
    description:
      "Compare real unit cost and selling prices across PLA, PETG, and ASA—factoring density differences (1.24 vs 1.07 g/cm³), print speed, bed temp wattage, and scrap.",
    intro:
      "Model an identical 3D part printed in standard PLA, chemical/outdoor PETG, or UV-resistant ASA—accounting for spool cost, density weight shifts, slower speeds, enclosed power draw, and failure rates.",
    quickAnswerLead:
      "Modeled 100g functional bracket benchmark across PLA ($18/kg), PETG ($24/kg), and enclosed ASA ($32/kg, 12% scrap, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "PLA vs PETG vs ASA Material Comparison",
      machinePreset: "fdm",
      filamentGrams: 100,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 0.9,
      extrasCost: 0.25,
      wastePct: 8,
      machineMinutes: 220,
      machineHourlyRate: 1.75,
      setupMinutes: 8,
      laborMinutes: 6,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Same STL geometry compared: PLA vs. PETG vs. ASA",
    benchmarkIntro:
      "Notice how spool price is a small fraction of the real cost jump—runtime speed, heated chamber rates, and warp scrap drive the gap.",
    benchmarkScenarios: [
      {
        label: "Standard PLA ($18/kg · fast 2.5 hr · 5% waste)",
        note: "100g part · 60°C bed · easiest adhesion",
        overrides: {
          spoolPrice: 18,
          machineMinutes: 150,
          machineHourlyRate: 1.5,
          wastePct: 5,
          laborMinutes: 4,
        },
      },
      {
        label: "Functional PETG ($24/kg · 3.7 hr · 8% waste)",
        note: "102g density shift · string cleanup · 80°C bed",
        overrides: {
          filamentGrams: 102,
          spoolPrice: 24,
          machineMinutes: 220,
          machineHourlyRate: 1.75,
          wastePct: 8,
          laborMinutes: 6,
        },
      },
      {
        label: "UV / Heat-Proof ASA ($32/kg · 4.5 hr · 13% waste)",
        note: "86g lower density (1.07) · 100°C bed + chamber",
        overrides: {
          filamentGrams: 86,
          spoolPrice: 32,
          machineMinutes: 270,
          machineHourlyRate: 2.5,
          wastePct: 13,
          laborMinutes: 9,
        },
      },
      {
        label: "Engineering Carbon PETG-CF ($42/kg · hardened nozzle)",
        note: "98g stiff matte finish · $2.80/hr nozzle wear",
        overrides: {
          filamentGrams: 98,
          spoolPrice: 42,
          machineMinutes: 240,
          machineHourlyRate: 2.8,
          wastePct: 10,
          laborMinutes: 7,
        },
      },
    ],
    workedExample: {
      heading: "ASA uses 14% fewer grams yet costs far more to produce",
      body: "Because ASA's density (1.07 g/cm³) is lower than PLA (1.24 g/cm³), the exact same volume STL weighs 86g in ASA vs. 100g in PLA. Still, slower print speeds, 100°C heated chamber power, carbon-filter maintenance, and 13% corner-warp scrap make ASA ~28%–35% more expensive to quote.",
    },
    pitfalls: [
      {
        title: "Charging identical PLA prices when upgrading a buyer to PETG or ASA",
        detail:
          "PETG prints ~25%–35% slower than high-speed PLA to retain glossy layer bonding and needs longer stringing deburring.",
      },
      {
        title: "Ignoring nozzle abrasion on matte, glow, or CF/GF blends",
        detail:
          "Any composite blend (PLA-CF, PETG-CF, glow-in-the-dark) eats brass nozzles rapidly—step Machine Hourly Rate up by $0.75–$1.25/hr.",
      },
    ],
    faqs: [
      {
        q: "How much more should I charge for PETG or ASA compared to PLA?",
        a: "Most 3D printing shops charge roughly 15%–25% more for PETG and 30%–50% more for enclosed ASA/ABS over standard PLA to cover slower print speed, heated beds, and warping scrap.",
      },
      {
        q: "Why does ASA weigh fewer grams than PLA for the exact same STL model?",
        a: "ASA resin density (~1.07 g/cm³) is roughly 14% lighter than PLA (~1.24 g/cm³) and ~16% lighter than PETG (~1.27 g/cm³).",
      },
      {
        q: "Does a 100°C ASA heated bed raise electricity cost noticeably?",
        a: "Heating a bed to 100°C–110°C draws ~50%–80% more steady-state power (~210–250W average vs. ~125W on PLA) plus requires enclosed chamber warm-up time.",
      },
      {
        q: "Which filament fits outdoor garden, marine, and car dashboard parts best?",
        a: "Use ASA for UV sun and 80°C+ car heat, PETG for splash/water toughness and moderate flex, and keep PLA strictly for indoor cool decor.",
      },
      {
        q: "Where do active filament dryer watts belong?",
        a: "Include heated drybox electricity (~40–60W) and extra desiccant packs inside Machine Hourly Rate when running moisture-sensitive PETG or nylon.",
      },
      {
        q: "Can I offer PLA vs. ASA as dropdown variants on the same Etsy listing?",
        a: "Yes—calculate both benchmarks above so your material dropdown prices cover exact production time rather than guessing a flat +$2 upcharge.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "automotive-bracket-3d-print-calculator",
      "tpu-cf-nylon-print-cost-calculator",
      "filament-cost-calculator",
    ],
  },
  {
    slug: "print-farm-vs-single-printer-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "1 Printer vs 5-Unit Farm",
    name: "Single Printer vs. 5-Printer Farm Unit Cost Calculator",
    title: "Single Printer vs. 5-Printer Farm Economics Calculator",
    description:
      "Compare single-machine Etsy quoting against a 5-printer automated farm—modeling plate batching, bulk spool discounts, bed-clearing time, and machine utilization.",
    intro:
      "Quantify exactly how scaling from 1 desktop printer to a 5-printer farm transforms labor minutes per part, bulk pallet spool cost, and profitable batch wholesale margins.",
    quickAnswerLead:
      "Modeled 100g SKU comparison: single-printer one-off vs. 5-printer batch farm ($15/kg bulk spools, 2 min shared prep, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "5-Printer Farm Batch Production SKU",
      machinePreset: "fdm",
      filamentGrams: 100,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 15,
      packagingCost: 0.65,
      extrasCost: 0.25,
      wastePct: 6,
      machineMinutes: 180,
      machineHourlyRate: 1.5,
      setupMinutes: 10,
      laborMinutes: 2.5,
      laborHourlyRate: 25,
      quantity: 20,
      channel: "direct",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Single unit vs. 5-printer farm batching unit economics",
    benchmarkIntro:
      "Shows why print farms earn vastly more profit per hour by compressing slicing/bed-clearing labor and wholesale spool prices.",
    benchmarkScenarios: [
      {
        label: "Hobby single printer · 1 custom SKU on Etsy",
        note: "$24/kg single spool · 15 min setup · 7 min pack",
        overrides: {
          spoolPrice: 24,
          setupMinutes: 15,
          laborMinutes: 7,
          packagingCost: 1.0,
          quantity: 1,
          channel: "etsy",
        },
      },
      {
        label: "1 printer running 4-up plate overnight",
        note: "Shared plate clearing · $20/kg spool",
        overrides: {
          spoolPrice: 20,
          setupMinutes: 8,
          laborMinutes: 3.5,
          quantity: 4,
          channel: "etsy",
        },
      },
      {
        label: "5-printer farm · 20-unit wholesale batch (Direct)",
        note: "$15/kg 10-roll box · 2.5 min/unit clearing",
        overrides: { quantity: 20, channel: "direct" },
      },
      {
        label: "5-printer farm · 100-unit contract run",
        note: "$13/kg bulk · $1.25/hr amortized farm overhead",
        overrides: {
          spoolPrice: 13,
          machineHourlyRate: 1.25,
          laborMinutes: 1.8,
          packagingCost: 0.45,
          quantity: 100,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Farms win on hands-on minutes per part—not electricity",
      body: "Electricity on a 3-hour print costs pennies (~$0.07) whether you own 1 printer or 20. What transforms farm economics is stripping 15 minutes of slicing, 7 minutes of one-by-one clearing, and $24 retail spools down to 2 minutes per unit and $13–$15/kg case filament across 5 parallel beds.",
    },
    pitfalls: [
      {
        title: "Forgetting 100% farm maintenance hours (nozzles, belts, PEI swaps)",
        detail:
          "Five printers running 1,500 hours/year consume 7,500 fleet hours annually—keep Machine Hourly Rate at $1.25–$1.75/hr so farm upgrades stay funded.",
      },
      {
        title: "Assuming 24/7 100% printer utilization without idle gaps",
        detail:
          "Real print farms average 55%–75% annual utilization between orders, maintenance, and night gaps; use realistic Annual Hours in your Machine Rate baseline.",
      },
    ],
    faqs: [
      {
        q: "How much cheaper is it per part to run a 5-printer farm vs. 1 printer?",
        a: "Raw production cost per 100g print typically drops by 35%–50% on a batch farm due to bulk 10kg/case filament pricing ($13–$16/kg) and amortized 2-minute plate clearing instead of 15+ minutes per order.",
      },
      {
        q: "What hourly machine rate do multi-printer 3D farms charge?",
        a: "High-efficiency FDM farms commonly calculate a $0.45–$0.75/hr raw floor and bill $1.25–$2.00/hr inside batch quotes.",
      },
      {
        q: "Does 3kg or 5kg master spool buying meaningfully lower PLA unit prices?",
        a: "Dropping from $24 single Amazon rolls to $14/kg bulk B2B cases saves $1.00 on every 100g print—adding pure net profit across 1,000+ monthly parts.",
      },
      {
        q: "How should I count rent, HVAC dehumidifiers, and racks on a 5-printer farm?",
        a: "Sum monthly dedicated room rent + AC/dehumidifier power, divide by total monthly fleet print hours, and add that $/hr figure into Machine Hourly Rate.",
      },
      {
        q: "Why should print farms avoid custom 1-off STL edits under $25?",
        a: "Custom slicing and buyer revisions tie up your personal engineering hours instead of letting 5 printers produce repeatable catalog runs.",
      },
      {
        q: "What capacity does a 5-printer P1S/K1 farm deliver per week?",
        a: "At 12 productive hours/day across 5 machines (420 printer-hours/week), a compact 5-unit farm can deliver ~80–140 mid-size 100g items weekly.",
      },
    ],
    relatedSlugs: [
      "3d-print-batch-quote-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "ender-3-neptune-farm-cost-calculator",
      "wholesale-moq-tier-pricing-calculator",
    ],
  },
  {
    slug: "print-failure-rate-scrap-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Failure Rate & Scrap Impact",
    name: "3D Print Failure Rate & Scrap Margin Calculator",
    title: "3D Print Failure Rate & Scrap Margin Calculator",
    description:
      "Model how 5%, 10%, 20%, and 30% failure rates impact true 3D print cost—showing why failed jobs wipe out both filament/resin AND lost machine hours.",
    intro:
      "See the exact dollar effect of failed bed adhesion, spaghetti crashes, and warped tall prints—covering why Waste Buffer multiplies both raw filament/resin and printer runtime together.",
    quickAnswerLead:
      "Modeled 140g / 6 hr print benchmark comparing 5% clean PLA scrap against 20% tricky resin or nylon failure rates (42% target margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Failure-Adjusted 3D Print Quote",
      machinePreset: "fdm",
      filamentGrams: 140,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 1.0,
      extrasCost: 0.4,
      wastePct: 12,
      machineMinutes: 360,
      machineHourlyRate: 2.0,
      setupMinutes: 10,
      laborMinutes: 8,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 42,
    },
    benchmarkHeading: "True unit cost & selling price from 5% to 30% failure rate",
    benchmarkIntro:
      "Compares well-tuned PLA plates against tricky tall overhangs, MSLA resin batches, and moisture-prone PA-CF.",
    benchmarkScenarios: [
      {
        label: "Dialed-in PLA catalog run (5% scrap buffer)",
        note: "Reliable bed · rare power/blob mishap",
        overrides: { wastePct: 5 },
      },
      {
        label: "Standard custom mixed prints (12% buffer)",
        note: "Supports, occasional lifted corners & purge waste",
        overrides: { wastePct: 12 },
      },
      {
        label: "Tall thin-support / PETG overhang job (20% buffer)",
        note: "1 in 5 prints snaps or strings late in run",
        overrides: { wastePct: 20 },
      },
      {
        label: "Unproven prototype / tricky nylon or resin (30%)",
        note: "First-run engineering resin · $45/L bottle",
        overrides: {
          printProcess: "resin",
          machinePreset: "resin",
          resinMl: 140,
          bottleMl: 1000,
          bottlePrice: 45,
          machineHourlyRate: 3.0,
          wastePct: 30,
        },
      },
    ],
    workedExample: {
      heading: "Failing at Hour 5 loses 5 hours of printer capacity—not just plastic",
      body: "When an overnight 6-hour print detaches at hour 5, you don't merely toss $3 of PLA into the bin—you lose 5 hours of machine availability and depreciation ($10 at $2/hr). That's why MakerPrice applies your Waste % multiplier to BOTH material cost and machine time.",
    },
    pitfalls: [
      {
        title: "Using a flat 3% waste rate learned from cardboard laser cutting",
        detail:
          "Laser cutting fails visibly in 30 seconds; long 8-to-18 hour FDM or MSLA prints can fail silently at 80% completion—budget 8%–15% routinely.",
      },
      {
        title: "Ignoring support-removal breakage during customer packing",
        detail:
          "Snapping a delicate resin miniature leg while clipping final supports counts toward real scrap too—add post-cure breakage inside Waste Buffer.",
      },
    ],
    faqs: [
      {
        q: "What failure/waste percentage should 3D print shops use?",
        a: "Use 5%–7% for proven catalog PLA prints, 8%–12% for general custom FDM & PETG, 10%–15% for MSLA resin plates, and 15%–25% for ASA, TPU, or unproven client prototypes.",
      },
      {
        q: "Does Waste Buffer multiply machine time too, or only filament?",
        a: "MakerPrice applies Waste % to both material and machine time because failed prints consume real nozzle wear, electricity, and shop capacity before restarting.",
      },
      {
        q: "How should I recover money when a 12-hour plate fails halfway?",
        a: "A consistent 10%–12% Waste Buffer across every successful sale acts as self-insurance—creating a reserve so occasional overnight spaghetti never dips into your paycheck.",
      },
      {
        q: "Does PEI plate cleaning and glue/hairspray reduce Waste %?",
        a: "Yes—washing textured PEI plates regularly and maintaining dry filament keeps real scrap near 3%–5%, effectively raising your actual margin above target.",
      },
      {
        q: "How do Bambu LiDAR / AI spaghetti detection cameras help margins?",
        a: "Catching first-layer defects in minute 5 instead of hour 6 shrinks average failed runtime dramatically, letting farms safely price with 5%–6% waste.",
      },
      {
        q: "Should test prints for client revisions go in Waste Buffer?",
        a: "For one-off prototypes expecting 1–2 fit iterations, set Waste Buffer to 15%–25% or add exact iteration print minutes directly.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "cad-modeling-prototyping-quote-calculator",
      "resin-print-cost-calculator",
      "pla-vs-petg-vs-asa-cost-calculator",
    ],
  },
  {
    slug: "multicolor-purge-vs-painting-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "AMS Purge vs Hand Paint",
    name: "Multi-Color AMS Purge vs. Hand-Painting Cost Calculator",
    title: "Multi-Color AMS Purge vs. Hand-Painting Calculator",
    description:
      "Compare 4-color AMS/MMU purge filament cost & 12-hour swap runtime against single-color fast printing + acrylic hand-painting or multi-part glued assembly.",
    intro:
      "Run the exact break-even math between automated 4-color AMS/MMU filament flushing, single-color fast printing with acrylic brush painting, and multi-part snap-together assembly.",
    quickAnswerLead:
      "Modeled 85g figurine comparison: solo 4-color AMS (140g purge, 11h run) vs. single-color print + 18 min acrylic painting (45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "4-Color AMS vs Painted Figurine Comparison",
      machinePreset: "fdm_multicolor",
      filamentGrams: 85,
      purgeGrams: 140,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 1.0,
      extrasCost: 0.35,
      wastePct: 9,
      machineMinutes: 660,
      machineHourlyRate: 2.25,
      setupMinutes: 10,
      laborMinutes: 6,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "4 workflow cost comparison on identical 85g model",
    benchmarkIntro:
      "Compares solo AMS purging, 4-up plate AMS batching, single-color hand painting, and glue-together colored parts.",
    benchmarkScenarios: [
      {
        label: "Solo 1-unit 4-color AMS print (140g purge)",
        note: "11 hr run · $5.40 combined model + poop filament",
        overrides: { quantity: 1 },
      },
      {
        label: "4-up full-plate AMS batch (35g purge/unit)",
        note: "Same 140g purge split across 4 units · 16h plate",
        overrides: {
          purgeGrams: 35,
          machineMinutes: 240,
          quantity: 4,
          laborMinutes: 3.5,
        },
      },
      {
        label: "Fast 1-color PLA (2.5 hr) + 18 min acrylic paint",
        note: "0g purge · $1.20 primer/paint · high labor",
        overrides: {
          machinePreset: "fdm",
          machineHourlyRate: 1.5,
          purgeGrams: 0,
          machineMinutes: 150,
          extrasCost: 1.2,
          laborMinutes: 18,
          wastePct: 6,
        },
      },
      {
        label: "Multi-part snap/glue colored pieces (3 separate plates)",
        note: "Zero purge · 3.5 hr total · 7 min superglue assembly",
        overrides: {
          machinePreset: "fdm",
          machineHourlyRate: 1.5,
          purgeGrams: 0,
          machineMinutes: 210,
          extrasCost: 0.55,
          laborMinutes: 9,
          wastePct: 7,
        },
      },
    ],
    workedExample: {
      heading: "Unattended AMS wins at 4+ units; glued parts beat solo runs",
      body: "Printing 1 solo 4-color figurine flushes 140g of purge poop and locks an AMS printer for 11 hours (~$34 unit cost). Splitting the eyes/accent into glued parts cuts print time to 3.5 hours with zero purge waste—or packing 4 full units onto an overnight AMS plate drops purge waste by 75% per item.",
    },
    pitfalls: [
      {
        title: "Paying yourself $0/hr for 20 minutes of detail brush painting",
        detail:
          "Hand-painting eyes, trim, and clear-coating looks artisanal, yet 18 minutes at $26/hr adds $7.80 in labor—often MORE expensive than automated AMS purge waste.",
      },
      {
        title: "Using multi-color printers on single-unit orders without purge-flush tuning",
        detail:
          "Leaving default 1.0× Bambu flushing volumes wastes up to 40% more plastic than tuned 0.6×–0.7× multipliers or flush-into-infill settings.",
      },
    ],
    faqs: [
      {
        q: "Is it cheaper to multi-color 3D print with AMS or paint by hand?",
        a: "For 1-off items with hundreds of color swaps, splitting into snap-fit glued parts or hand-painting (if under 12 min labor) is often cheaper. For 3+ items per plate, automated AMS batching beats hand labor almost every time.",
      },
      {
        q: "How much does packing 4 items onto one AMS plate save?",
        a: "Because purge poop occurs once per layer color change regardless of how many parts sit on the bed, batching 4 items cuts purge waste and swap time per unit by 75%.",
      },
      {
        q: "Where do acrylic paint pens, primer spray, and superglue go?",
        a: "Enter spray primer, Posca/acrylic paint allocations, and clear matte varnish inside Extras Cost ($0.80–$1.80) and add brushing minutes to Labor Minutes.",
      },
      {
        q: "Do multi-tool printers like the Prusa XL avoid AMS purge costs?",
        a: "Yes—multi-extruder toolchangers swap heads in ~3 seconds with near-zero purge waste (~5g prime tower only), dropping Purge Grams nearly to zero while using a higher Machine Hourly Rate.",
      },
      {
        q: "Can flush-to-object (fidget toys on the same plate) offset AMS waste?",
        a: "Yes—placing small purge-fidget toys onto your plate converts wasted purge plastic into sellable stock, reducing effective Purge Grams noticeably.",
      },
      {
        q: "What waste percentage fits multi-part glued models?",
        a: "Set 6%–7% Waste Buffer for tolerance fit checks and accidental glue haze on matte PLA.",
      },
    ],
    relatedSlugs: [
      "multicolor-ams-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "prusa-mk4s-xl-cost-calculator",
      "cosplay-prop-3d-print-calculator",
    ],
  },
  {
    slug: "wood-vs-acrylic-sheet-yield-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Wood vs Acrylic Sheet Yield",
    name: "Baltic Birch vs. Cast Acrylic Sheet Yield Calculator",
    title: "Baltic Birch vs. Acrylic Sheet Yield Calculator",
    description:
      "Compare per-piece laser blank costs across Baltic birch plywood, walnut MDF-core, and cast mirrored/clear acrylic—modeling kerf offcuts, masking, and sheet prices.",
    intro:
      "Compare true unit blank costs and retail prices when offering identical laser-cut designs in 1/8\" Baltic birch vs. cast clear, matte, or mirrored acrylic—including masking tape, weeding, and scrap yield.",
    quickAnswerLead:
      "Modeled 6-inch cut benchmark: $7 Baltic birch sheet (10/sheet = $0.70 blank) vs. $22 cast gold-mirror acrylic (10/sheet = $2.20 blank, 45% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Sheet Material Comparison (Birch vs Acrylic)",
      machinePreset: "co2",
      blankCost: 1.65,
      packagingCost: 0.75,
      extrasCost: 0.35,
      wastePct: 8,
      machineMinutes: 5,
      machineHourlyRate: 18,
      setupMinutes: 10,
      laborMinutes: 5,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Identical 6-inch laser SKU across 4 sheet stocks",
    benchmarkIntro:
      "Calculated from 12×20\" sheet pricing yielding ~10–12 cutouts per board after edge margins and kerf spacing.",
    benchmarkScenarios: [
      {
        label: "3mm Baltic Birch Plywood ($7.50/sheet · 10 yields)",
        note: "$0.75 wood · $0.25 transfer tape · quick sand",
        overrides: {
          blankCost: 0.75,
          extrasCost: 0.25,
          machineMinutes: 4,
          laborMinutes: 4,
          wastePct: 6,
        },
      },
      {
        label: "1/8\" Walnut Veneer MDF-Core ($14/sheet · 10 yields)",
        note: "$1.40 blank · satin clear wipe · dark char clean",
        overrides: {
          blankCost: 1.4,
          extrasCost: 0.35,
          machineMinutes: 5,
          laborMinutes: 5,
          wastePct: 7,
        },
      },
      {
        label: "1/8\" Cast Matte / Pastel Acrylic ($18/sheet · 10 yields)",
        note: "$1.80 blank · paper peel weeding · rigid bag",
        overrides: {
          blankCost: 1.8,
          extrasCost: 0.15,
          machineMinutes: 5.5,
          laborMinutes: 5,
          wastePct: 8,
        },
      },
      {
        label: "1/8\" Mirrored Gold Cast Acrylic ($24/sheet · 10 yields)",
        note: "$2.40 blank · 12% chip/scratch scrap · microfiber",
        overrides: {
          blankCost: 2.4,
          extrasCost: 0.25,
          machineMinutes: 6,
          laborMinutes: 6,
          wastePct: 12,
        },
      },
    ],
    workedExample: {
      heading: "Divide full sheet cost by actual usable yields—not area %",
      body: "A 12×20\" sheet holds 240 square inches, yet circular signs, angled handles, and warped board rims leave 20%–30% skeleton scrap. Dividing a $24 mirrored acrylic sheet by 10 real clean cutouts yields $2.40 per blank—not the $1.60 theoretical geometric area.",
    },
    pitfalls: [
      {
        title: "Charging wood prices for mirrored or glitter acrylic variants",
        detail:
          "Specialty mirrored and glitter cast acrylic costs 3× more per sheet than Baltic birch and scratches easily during handling—update Blank Cost and Waste Buffer per variant.",
      },
      {
        title: "Forgetting 3M transfer masking tape roll cost on unmasked birch",
        detail:
          "Applying 12-inch wide transfer tape over raw birch sheets to eliminate smoke staining adds ~$0.20–$0.40 per square foot plus application/peeling minutes.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate laser blank cost from a 12×20 or 24×48 sheet?",
        a: "Divide your total landed sheet cost (including supplier shipping) by the realistic number of defect-free shapes that nest cleanly inside the usable frame.",
      },
      {
        q: "Is cast acrylic or extruded acrylic better for laser engraving?",
        a: "Cast acrylic engraves crisp frosty white and smells cleaner, whereas cheaper extruded acrylic engraves clear/melted and cracks more easily under solvent cleaning.",
      },
      {
        q: "Why does birch plywood have a higher waste factor on knotty batches?",
        a: "Hidden internal football patches or glue voids inside B/BB plywood occasionally resist clean cuts, requiring 6%–10% scrap allowance.",
      },
      {
        q: "Should paper masking peeling time count in Labor Minutes?",
        a: "Yes—picking laser-welded brown paper off intricate filigree acrylic cuts often takes more minutes than cutting the acrylic itself.",
      },
      {
        q: "Can a diode laser cut all acrylic sheets cleanly?",
        a: "Diode lasers cut opaque dark, red, and black acrylic well, while clear, white, frosted, and gold-mirrored sheets require a CO₂ laser.",
      },
      {
        q: "What should I do with leftover triangle offcuts between big signs?",
        a: "Nest 1.5-inch earrings, keychains, and gift tags into empty gaps during your main cut run—converting paid skeleton waste into bonus profit.",
      },
    ],
    relatedSlugs: [
      "baltic-birch-laser-cutting-calculator",
      "acrylic-sign-pricing-calculator",
      "acrylic-cake-topper-pricing-calculator",
      "laser-cut-earrings-jewelry-calculator",
    ],
  },
  {
    slug: "diode-vs-co2-profit-per-hour-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Diode vs CO₂ Profit / Hr",
    name: "Diode vs. CO₂ Laser Profit-per-Hour Calculator",
    title: "Diode vs. CO₂ Laser Profit-per-Hour Calculator",
    description:
      "Compare 20W diode ($8/hr) vs. 60W CO₂ ($18/hr) production times, electricity, tube/module wear, and hourly shop earnings on identical engraving and cutting jobs.",
    intro:
      "Model identical coaster, sign, and birch cutting jobs on a slower 20W diode laser vs. a fast 60W CO₂ gantry—showing how cut speed, setup labor, and hourly machine billing affect real daily profit.",
    quickAnswerLead:
      "Modeled 4-coaster engraving benchmark: 22 min on a 20W diode ($8/hr) vs. 9 min on a 60W CO₂ ($18/hr) at $28/hr labor and 45% target margin:",
    defaults: {
      mode: "laser",
      jobTitle: "Diode vs CO₂ Machine Comparison Job",
      machinePreset: "co2",
      blankCost: 3.5,
      packagingCost: 0.75,
      extrasCost: 0.3,
      wastePct: 6,
      machineMinutes: 9,
      machineHourlyRate: 18,
      setupMinutes: 10,
      laborMinutes: 5,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "20W Diode vs. 60W CO₂ unit cost & turnaround speed",
    benchmarkIntro:
      "Compares slow high-power wood cutting and slate raster engraving across desktop diode and cabinet CO₂ platforms.",
    benchmarkScenarios: [
      {
        label: "Slate coaster set on 60W CO₂ (9 min run · $18/hr)",
        note: "$2.70 machine time · 4+ sets/hr capacity",
        overrides: { quantity: 1 },
      },
      {
        label: "Same slate set on 20W Diode (22 min run · $8/hr)",
        note: "$2.93 machine time · slower raster fill",
        overrides: {
          machinePreset: "diode",
          machineMinutes: 22,
          machineHourlyRate: 8,
        },
      },
      {
        label: "3mm birch cutout batch on 60W CO₂ (6 min · $18/hr)",
        note: "Single-pass 22mm/s cut · minimal char",
        overrides: {
          blankCost: 2.2,
          machineMinutes: 6,
          laborMinutes: 4,
        },
      },
      {
        label: "Same 3mm birch batch on 10W Diode (24 min · $8/hr)",
        note: "Multi-pass 6mm/s cut · extra edge sanding",
        overrides: {
          machinePreset: "diode",
          blankCost: 2.2,
          machineMinutes: 24,
          machineHourlyRate: 8,
          laborMinutes: 8,
          wastePct: 10,
        },
      },
    ],
    workedExample: {
      heading: "Faster CO₂ lasers earn more profit per day at identical Etsy prices",
      body: "On a slate coaster set, a 20W diode ($8/hr × 22 min = $2.93) and a 60W CO₂ ($18/hr × 9 min = $2.70) show almost the same per-job cost—yet the CO₂ completes 2.4× as many orders per afternoon, doubling or tripling daily shop revenue.",
    },
    pitfalls: [
      {
        title: "Dropping Etsy selling prices simply because your CO₂ cuts faster",
        detail:
          "Customers buy the finished custom gift—never drop retail prices below market value after upgrading from a diode to a CO₂; pocket the extra capacity and margin.",
      },
      {
        title: "Under-pricing slower 10W diode wood sanding and char cleanup",
        detail:
          "Low-wattage multi-pass birch cuts leave heavier edge soot—raise Labor Minutes when quoting thin intricate wood cutouts on 10W/20W diodes.",
      },
    ],
    faqs: [
      {
        q: "Does a CO₂ laser cost less per engraved item than a diode laser?",
        a: "Often yes or roughly equal—even though CO₂ hourly depreciation is higher ($16–$22/hr vs $8/hr), completing engraving or plywood cutting 2×–4× faster keeps machine cost per job nearly identical while freeing shop hours.",
      },
      {
        q: "When is a 20W diode actually MORE profitable than a CO₂?",
        a: "For fine photo engraving on slate, leatherette patches, or light wooden tags where entry capital is ~$900 vs. ~$4,000, a diode achieves full ROI in weeks.",
      },
      {
        q: "Can a diode laser match CO₂ speeds on clear acrylic or tumblers?",
        a: "Clear acrylic requires a CO₂ laser (or infrared/spray workarounds), and coated tumblers engrave 2×–3× faster on CO₂/galvo machines.",
      },
      {
        q: "How should I adjust Machine Hourly Rate when upgrading to a P2/OMTech CO₂?",
        a: "Run our OMTech CO₂ or xTool P2 machine calculator first (~$16–$20/hr billed rate), then update Machine Minutes down to match faster CO₂ cut times.",
      },
      {
        q: "Does higher CO₂ wattage help batch capacity?",
        a: "Yes—running a 60W–80W CO₂ lets one person fulfill 3× more holiday ornaments or wedding signs per evening without hiring extra help.",
      },
      {
        q: "Can shops run diode and CO₂ lasers side by side profitably?",
        a: "Absolutely—many busy shops dedicate inexpensive diodes to all-day slate coasters and leather patches while reserving fast CO₂ beds for heavy wood and acrylic cutting.",
      },
    ],
    relatedSlugs: [
      "diode-laser-cost-calculator",
      "omtech-co2-laser-rate-calculator",
      "xtool-p2-s1-laser-rate-calculator",
      "laser-engraving-pricing-calculator",
    ],
  },
  {
    slug: "sublimation-laser-hybrid-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Sublimation + Laser Hybrid",
    name: "Sublimation + Laser Engraved Hybrid Blank Calculator",
    title: "Sublimation + Laser Hybrid Blank Pricing Calculator",
    description:
      "Quote dual-process sublimation + laser engraved tumblers, leather patches, and wood plaques—combining ink/paper, heat-press minutes, masking, and dual equipment.",
    intro:
      "Price hybrid maker products where full-color sublimation meets laser precision—such as sublimated tumblers with laser-revealed stainless graphics, custom-cut sublimated Unisub plaques, or sublimated patches.",
    quickAnswerLead:
      "Modeled hybrid tumbler/plaque benchmark ($5.20 blank, $1.40 sublimation paper/tape/ink, 10 min press + laser pass, 14 min setup, 42% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Sublimation + Laser Hybrid Product",
      machinePreset: "co2",
      blankCost: 5.2,
      packagingCost: 1.2,
      extrasCost: 1.4,
      wastePct: 10,
      machineMinutes: 10,
      machineHourlyRate: 18,
      setupMinutes: 14,
      laborMinutes: 11,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 42,
    },
    benchmarkHeading: "Sublimation + laser hybrid unit pricing across SKUs",
    benchmarkIntro:
      "Combines dual equipment runs across sublimated + laser-etched tumblers, custom-cut acrylic keychains, and coated metal plaques.",
    benchmarkScenarios: [
      {
        label: "Full-color sublimated + laser engraved tumbler",
        note: "Sublimated wrap + rotary laser name reveal",
        overrides: { quantity: 1, blankCost: 7.5, extrasCost: 1.6 },
      },
      {
        label: "Sublimated + laser cut white acrylic keychains (5 pack)",
        note: "Press full sheet then laser trim shapes ($0.95/unit)",
        overrides: {
          blankCost: 0.95,
          extrasCost: 0.45,
          packagingCost: 0.45,
          machineMinutes: 3.5,
          laborMinutes: 4,
          quantity: 5,
        },
      },
      {
        label: "Color photo Unisub plaque + engraved walnut frame",
        note: "$6.80 multi-material · dual press + CO₂ cut",
        overrides: {
          blankCost: 6.8,
          extrasCost: 1.35,
          machineMinutes: 12,
          laborMinutes: 12,
        },
      },
      {
        label: "Youth sports team 20-tumbler hybrid batch",
        note: "Sublimated crest + individual laser names · Direct",
        overrides: {
          quantity: 20,
          blankCost: 6.5,
          extrasCost: 1.2,
          setupMinutes: 25,
          laborMinutes: 7,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Two heat/laser steps require dual waste & prep budgeting",
      body: "Sublimating a white tumbler wrap takes 6 minutes in a mug press plus $1.40 in sublimation paper, heat tape, butcher paper, and ink—before chucking it into a laser rotary where one focus mistake ruins a finished wrap. Keeping Waste Buffer at 10% and 11+ Labor Minutes protects both processes.",
    },
    pitfalls: [
      {
        title: "Leaving sublimation ink, butcher paper, and shrink-sleeves uncounted",
        detail:
          "True sublimation consumables average $0.85–$1.75 per tumbler or plaque—always enter paper, tape, ink, and shrink wraps in Extras Cost.",
      },
      {
        title: "Pricing two-machine jobs like single-step blanks",
        detail:
          "Even though the heat press runs passively for 4–6 minutes, printing, taping seams tight, cooling, peeling, and re-jigging under the laser doubles hands-on Labor Minutes.",
      },
    ],
    faqs: [
      {
        q: "How much more should dual-process sublimation + laser products sell for?",
        a: "Combining full-color sublimation with tactile laser engraving commands a $6–$15 retail premium (typically $34–$48 for hybrid tumblers and $45–$75 for mixed-media plaques).",
      },
      {
        q: "Where do sublimation paper, thermal tape, and ink go in MakerPrice?",
        a: "Add sublimation sheet paper, Sawgrass/Epson ink allocation, butcher paper, and blue heat tape inside Extras Cost ($0.75–$1.60/unit).",
      },
      {
        q: "Why should hybrid blanks carry an 8%–12% Waste Buffer?",
        a: "Ghosting seams during pressing or misaligning the laser rotary over a finished color print ruins both the blank AND the completed sublimation wrap.",
      },
      {
        q: "Can I laser cut full sublimated acrylic or hardboard sheets cleanly?",
        a: "Yes—pressing a full 12×20 sublimated Unisub or white acrylic sheet first, masking, and laser-cutting dozens of keychains or ornaments slashes per-unit pressing time.",
      },
      {
        q: "Should mug-press electricity be included?",
        a: "A 450W–600W tumbler press running for 10 minutes adds ~$0.02/unit in electricity; bump Machine Hourly Rate slightly by +$1–$2/hr to cover press wear and heating sleeves.",
      },
      {
        q: "How do youth sports teams order custom sublimated + engraved bottles?",
        a: "Set Quantity to 15–25 and Channel to Direct / Invoice to quote team organizers cleanly without Etsy fees.",
      },
    ],
    relatedSlugs: [
      "tumbler-engraving-calculator",
      "engraved-keychain-pricing-calculator",
      "wood-challenge-coin-plaque-calculator",
      "bulk-laser-quote-calculator",
    ],
  },
  {
    slug: "laser-jig-batch-time-savings-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Laser Jig Batch Math",
    name: "Laser Jig & Full-Bed Batch Time Calculator",
    title: "Laser Jig & Full-Bed Batch Time Calculator",
    description:
      "Compare single-item red-dot framing against 10-slot and 25-slot cardboard/acrylic alignment jigs—quantifying saved setup minutes and wholesale margin gains.",
    intro:
      "Calculate the exact per-unit cost difference between focusing 1 blank at a time vs. cutting a multi-slot LightBurn honeycomb jig—revealing how full-bed array runs unlock profitable bulk quotes.",
    quickAnswerLead:
      "Modeled 25-piece aluminum/wood tag benchmark: one-by-one framing (4 min setup/item) vs. 25-slot honeycomb jig (0.5 min/item, 42% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Full-Bed Jig Batch Laser Production",
      machinePreset: "co2",
      blankCost: 1.5,
      packagingCost: 0.35,
      extrasCost: 0.15,
      wastePct: 5,
      machineMinutes: 1.8,
      machineHourlyRate: 18,
      setupMinutes: 15,
      laborMinutes: 1.2,
      laborHourlyRate: 28,
      quantity: 25,
      channel: "direct",
      targetMarginPct: 42,
    },
    benchmarkHeading: "One-by-one framing vs. 10-slot and 25-slot bed jigs",
    benchmarkIntro:
      "Shows how moving from single-item framing to full-bed LightBurn arrays drops true unit production cost.",
    benchmarkScenarios: [
      {
        label: "Single blank red-dot framing (1 unit · Etsy)",
        note: "12 min setup + 4 min align/wipe per order",
        overrides: {
          quantity: 1,
          setupMinutes: 12,
          laborMinutes: 4,
          packagingCost: 0.75,
          channel: "etsy",
        },
      },
      {
        label: "10-unit run framed individually (no jig)",
        note: "3.5 min hand-squaring per unit = 35 min wasted",
        overrides: {
          quantity: 10,
          setupMinutes: 15,
          laborMinutes: 3.5,
        },
      },
      {
        label: "10-slot MDF/cardboard bed jig (10 units)",
        note: "Load all 10 in 90 sec · run continuous array",
        overrides: {
          quantity: 10,
          setupMinutes: 18,
          laborMinutes: 1.5,
        },
      },
      {
        label: "25-slot full honeycomb array (25 units · Direct)",
        note: "0.6 min amortized setup · 1.2 min load/pack",
        overrides: { quantity: 25 },
      },
    ],
    workedExample: {
      heading: "A 15-minute cardboard jig saves 50+ minutes on a 25-piece batch",
      body: "Squaring 25 dog tags or coasters one by one takes ~3.5 minutes each (87 minutes of standing at the laser). Scoring a $0.80 cardboard corner jig once takes 10 minutes, then lets you drop 25 tags straight into pockets and run a continuous LightBurn mail-merge or array in under half the total shop hours.",
    },
    pitfalls: [
      {
        title: "Skipping the time cost of cutting & testing a first-time custom jig",
        detail:
          "Add 10–15 minutes inside Setup Minutes for cutting the alignment cardboard/MDF template and running one sacrificial alignment test.",
      },
      {
        title: "Ignoring slight blank manufacturing size variance in tight jig slots",
        detail:
          "Inexpensive coasters, bamboo tags, and dog tags vary ±0.5–1mm across suppliers; cut jig cutouts slightly snug or corner-indexed with finger notches.",
      },
    ],
    faqs: [
      {
        q: "When is it worth cutting a dedicated laser alignment jig?",
        a: "Cutting a quick cardboard or 3mm MDF jig pays for itself immediately on any order of 6+ identical blanks—and becomes mandatory profit protection on 20–100+ batches.",
      },
      {
        q: "Does LightBurn CSV variable text / mail merge reduce batch setup?",
        a: "Yes—combining a 25-slot bed jig with LightBurn's CSV Variable Text lets you personalize 25 different names in one continuous laser pass instead of 25 separate setups.",
      },
      {
        q: "How much material cost does a reusable laser jig add?",
        a: "Corrugated cardboard costs under $0.50 per jig, while 3mm Baltic birch reusable shop jigs cost ~$2.50–$4.00 and last across dozens of repeat reorders.",
      },
      {
        q: "Do batch arrays reduce machine wear per item too?",
        a: "Slightly—rapid travel skips between 25 aligned tags minimize homing cycles and bed lids opening/closing compared to 25 single starts.",
      },
      {
        q: "How do I quote repeat reorders once a customer's jig is hanging on my wall?",
        a: "On repeat batches, drop Setup Minutes from 18 down to 4–5 minutes (file reload + jig pin check) while keeping full profit margins.",
      },
      {
        q: "What blanks benefit most from 25-slot honeycomb arrays?",
        a: "Anodized metal business cards, leatherette hat patches, slate coasters, pet tags, keychains, and bar bottle openers.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "wholesale-moq-tier-pricing-calculator",
      "corporate-swag-bulk-quote-calculator",
      "xtool-f1-ultra-galvo-rate-calculator",
    ],
  },
];
