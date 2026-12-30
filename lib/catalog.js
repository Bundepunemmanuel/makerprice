export const CALCULATOR_PAGES = [
  {
    slug: "laser-engraving-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Laser Engraving",
    name: "Laser Engraving Pricing Calculator",
    title: "Laser Engraving Pricing Calculator | True Cost & Margin | MakerPrice",
    description:
      "Calculate your true laser engraving price per unit across blanks, laser wear, setup labor, spoilage, and Etsy or direct sales fees.",
    intro:
      "Price diode, CO₂, and fiber laser jobs from real production costs—not guesses. Factor in blank spoilage, tube wear, design setup, packaging, and channel fees before you quote.",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Laser Engraved Item",
      machinePreset: "co2",
      blankCost: 4.5,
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
    },
    workedExample: {
      heading: "Worked example: single custom gift",
      body: "A $4.50 blank with $1.10 in tape/packaging, 6 minutes on an $18/hr CO₂ laser, 15 minutes of artwork setup, 5 minutes of packing at $28/hr, and an 8% waste buffer costs roughly $17.24 to produce. Selling for $19 on Etsy loses money after fees—whereas a true 40% margin pushes the price to ~$35.02 for a one-off, and drops dramatically on a 10-unit batch because setup is amortized.",
    },
    pitfalls: [
      {
        title: "Charging the same for 1 unit and 25 units",
        detail:
          "Artwork vectoring, proofing, and focus checks happen once per order. Amortizing setup makes bulk orders competitive without sacrificing your hourly wage.",
      },
      {
        title: "Ignoring machine replacement cost",
        detail:
          "CO₂ tubes, optics, belts, and diode modules wear out. Build depreciation and maintenance into your hourly rate instead of pretending the machine runs free.",
      },
      {
        title: "Under-buffering failed blanks",
        detail:
          "Even experienced shops ruin 5%–10% of tricky blanks due to grain knots, crooked alignment, or peeling coats. A modest waste factor protects your profit.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge per minute of laser time?",
        a: "Most small shops charge $0.25 to $1.00+ per minute of active laser time depending on machine cost (diode vs. CO₂ vs. fiber), maintenance, and demand. Use the Machine Rate Calculator to calculate your actual floor first.",
      },
      {
        q: "Is profit margin the same as markup?",
        a: "No. A 40% markup on a $10 cost sells for $14 ($4 profit, which is only a 28.6% margin). A 40% margin on a $10 cost divides by 0.60, giving a $16.67 price before platform fees.",
      },
      {
        q: "Should I charge a separate design/setup fee?",
        a: "For one-off custom names or logo redraws, yes—either include setup time directly in this calculator or quote a flat setup line item ($15–$35) so simple jobs never eat an hour for free.",
      },
    ],
    relatedSlugs: [
      "tumbler-engraving-calculator",
      "slate-coaster-calculator",
      "cutting-board-calculator",
      "bulk-laser-quote-calculator",
    ],
  },
  {
    slug: "tumbler-engraving-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Engraved Tumblers",
    name: "Tumbler Engraving Pricing Calculator",
    title: "Tumbler Engraving Pricing Calculator | Rotary Cost & Fees | MakerPrice",
    description:
      "Calculate accurate prices for laser engraved tumblers with rotary setup time, powder-coat blank costs, higher spoilage buffers, and shipping box extras.",
    intro:
      "Powder-coated tumblers look simple until a crooked rotary alignment ruins a $14 blank. These defaults include realistic blank cost, rotary setup, cleaning time, and a safer 10% waste buffer.",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved 20 oz Tumbler",
      machinePreset: "co2",
      blankCost: 9.5,
      packagingCost: 1.6,
      extrasCost: 0.45,
      wastePct: 10,
      machineMinutes: 14,
      machineHourlyRate: 18,
      setupMinutes: 18,
      laborMinutes: 8,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 40,
    },
    workedExample: {
      heading: "Why single tumblers need higher pricing than coasters",
      body: "Full-wrap tumbler runs take 12–20 minutes on a rotary, and cleaning soot/residue plus bubble-wrapping adds 8 minutes per cup. Ruining just 1 in 10 blanks immediately eats the profit of two clean sales if you forget a spoilage buffer.",
    },
    pitfalls: [
      {
        title: "Skipping rotary leveling and chuck swap time",
        detail:
          "Switching to a rotary attachment, leveling the taper, and masking seams often takes 15–20 minutes per job.",
      },
      {
        title: "Using coaster-sized waste buffers on expensive cups",
        detail:
          "Losing a $1.50 coaster hurts less than losing a $12–$22 insulated tumbler. Always keep a realistic 8%–12% spoilage buffer on cylindrical wraps.",
      },
      {
        title: "Forgetting post-engrave cleaning sprays",
        detail:
          "Magic erasers, LA's Totally Awesome, or isopropyl wipes are real consumables per batch.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge to engrave a customer-supplied tumbler?",
        a: "Set Blank Cost to $0, keep your waste buffer or require a signed waiver, and charge for rotary setup, machine time, and hands-on prep—typically $15–$35 for a single cup.",
      },
      {
        q: "What waste percentage is realistic for laser tumblers?",
        a: "Beginners should budget 10%–15%. Shops running repeatable jigs with dialed-in speed/power tests can often trim that to 5%–7%.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "bulk-laser-quote-calculator",
      "slate-coaster-calculator",
    ],
  },
  {
    slug: "slate-coaster-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Slate Coasters",
    name: "Slate Coaster Pricing Calculator",
    title: "Slate Coaster Laser Pricing Calculator | 4-Pack & Single | MakerPrice",
    description:
      "Price laser engraved slate coasters accurately, factoring in jig batch runs, oil/clear-coat sealing, foam backing pads, and gift box packaging.",
    intro:
      "Slate coasters are one of the highest-margin laser products when batched in a jig—and a quiet time trap when sold as singletons. Adjust quantity for single coasters or 4-packs to protect your margin.",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Slate Coaster (Set of 4)",
      machinePreset: "diode",
      blankCost: 4.8,
      packagingCost: 0.9,
      extrasCost: 0.35,
      wastePct: 6,
      machineMinutes: 16,
      machineHourlyRate: 8,
      setupMinutes: 10,
      laborMinutes: 6,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    workedExample: {
      heading: "Set-of-4 economics",
      body: "Buying blanks around $1.20 each ($4.80 per 4-pack), sealing with mineral oil or matte clear coat, and running all four in one jig takes ~16 minutes on a diode laser. At a 45% target margin on Etsy, pricing below $28 leaves very little room for design edits or shipping damage.",
    },
    pitfalls: [
      {
        title: "Not sealing or finishing consistently",
        detail:
          "Matte spray clear coat or mineral oil darkens the slate contrast nicely, and adds both spray cost and drying/handling minutes.",
      },
      {
        title: "Under-packing heavy stone for shipping",
        detail:
          "Slate chips on corners if packed loosely. Include foam dividers and sturdy mailers in Packaging Cost.",
      },
    ],
    faqs: [
      {
        q: "Should I price slate coasters individually or as sets of 4?",
        a: "Most Etsy and craft-fair buyers prefer 4-packs, which double or triple your order value while amortizing platform fixed fees and shipping boxes.",
      },
      {
        q: "Do diode lasers work well on slate coasters?",
        a: "Yes. Even a 10W diode laser produces crisp, permanent light-gray marks on dark natural slate at a low hourly machine cost.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "cutting-board-calculator",
      "bulk-laser-quote-calculator",
    ],
  },
  {
    slug: "cutting-board-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Cutting Boards",
    name: "Cutting Board Engraving Pricing Calculator",
    title: "Cutting Board Engraving Pricing Calculator | Wood Blanks | MakerPrice",
    description:
      "Calculate pricing for custom laser engraved cutting boards, covering wood blank costs, recipe/photo cleanup time, oil finishing, and high-value margins.",
    intro:
      "Custom engraved cutting boards carry expensive blanks and heavy design cleanup—especially handwritten recipes or wedding dates. These defaults account for higher blank risk and artwork prep time.",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Walnut Cutting Board",
      machinePreset: "co2",
      blankCost: 18.0,
      packagingCost: 2.25,
      extrasCost: 0.75,
      wastePct: 7,
      machineMinutes: 18,
      machineHourlyRate: 18,
      setupMinutes: 25,
      laborMinutes: 10,
      laborHourlyRate: 32,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    workedExample: {
      heading: "Why recipe boards cost more than monogram boards",
      body: "Tracing a faded handwritten recipe card takes 25–45 minutes of vector cleanup before the laser even fires. If you price it like a 5-minute template name swap, your effective hourly rate plummets.",
    },
    pitfalls: [
      {
        title: "Forgetting mineral oil, sanding, and masking",
        detail:
          "Sanding off char haze, applying blue masking tape, and wiping with food-safe board butter takes both consumables and real hands-on minutes.",
      },
      {
        title: "Skipping customer proof approval time",
        detail:
          "Back-and-forth mockup revisions easily add 15 minutes per board. Build that into Setup Time or charge separately for complex custom art.",
      },
    ],
    faqs: [
      {
        q: "How much extra should I charge for handwritten recipe engraving?",
        a: "Typically add $15–$30 (or 25–45 minutes in Setup Time) to cover photo cleanup, contrast leveling, vector tracing, and digital proofing.",
      },
      {
        q: "What if a cutting board blank warps or hits a dark sap vein?",
        a: "Wood is inconsistent. Keep a 5%–8% spoilage factor and always quote higher margins on expensive walnut, maple, or cherry blanks.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "slate-coaster-calculator",
      "leather-patch-hat-calculator",
    ],
  },
  {
    slug: "leather-patch-hat-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Leather Patch Hats",
    name: "Leather Patch Hat Pricing Calculator",
    title: "Leather Patch Hat Pricing Calculator | Blank, Press & Fees | MakerPrice",
    description:
      "Calculate your price for laser engraved leather patch hats, combining leatherette sheet yield, hat blank cost, heat-press labor, and bulk order discounts.",
    intro:
      "Laser-engraved leather patch hats have two material costs (the hat blank and the patch) plus a heat-press step. Run numbers for single custom hats or 25–100 unit company merch orders.",
    defaults: {
      mode: "laser",
      jobTitle: "Leather Patch Trucker Hat",
      machinePreset: "co2",
      blankCost: 6.25,
      packagingCost: 0.85,
      extrasCost: 0.4,
      wastePct: 5,
      machineMinutes: 2.5,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 4,
      laborHourlyRate: 28,
      quantity: 12,
      channel: "direct",
      targetMarginPct: 45,
    },
    workedExample: {
      heading: "Why batch orders shine on patch hats",
      body: "On a 12-hat local business order, the $4.50 hat + $1.75 leatherette patch/adhesive cost is fixed, while the 12-minute logo setup spreads down to just 1 minute per hat. That lets you quote an attractive wholesale unit price while still clearing $60+/hr.",
    },
    pitfalls: [
      {
        title: "Forgetting adhesive backing and sheet yield",
        detail:
          "Factor in 3M adhesive backing sheets, masking tape, and unused perimeter waste when cutting patches from leatherette sheets.",
      },
      {
        title: "Under-counting heat-press & cooling time",
        detail:
          "Positioning each patch straight, pressing, and cleaning smoke edges takes 3–5 minutes per hat even with experience.",
      },
    ],
    faqs: [
      {
        q: "How much do shops usually charge for custom leather patch hats?",
        a: "Single retail hats commonly sell for $28–$40. Bulk logo orders (12–50 hats) typically land between $18 and $26 per hat depending on blank brand (e.g., Richardson 112 vs. budget mesh).",
      },
      {
        q: "Genuine leather or leatherette?",
        a: "Leatherette cuts fast, engraves uniformly, and stays lower cost with less spoilage. Adjust Blank Cost up by $1.50–$3.50 for vegetable-tanned full-grain leather.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "laser-engraving-pricing-calculator",
      "tumbler-engraving-calculator",
    ],
  },
  {
    slug: "bulk-laser-quote-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Bulk Laser Quotes",
    name: "Bulk & Corporate Laser Quote Calculator",
    title: "Bulk Laser Engraving Quote Calculator | Wholesale Tiers | MakerPrice",
    description:
      "Build tiered wholesale quotes for corporate gifts, weddings, and event favors with automatic setup fee amortization and volume discount margins.",
    intro:
      "When a real estate office or wedding planner asks for 50 or 100 engraved pieces, guessing a discount can wipe out your week. Check your exact break-even and effective hourly wage across every quantity tier.",
    defaults: {
      mode: "laser",
      jobTitle: "Corporate Event Engraved Order",
      machinePreset: "fiber",
      blankCost: 3.2,
      packagingCost: 0.45,
      extrasCost: 0.15,
      wastePct: 5,
      machineMinutes: 1.5,
      machineHourlyRate: 22,
      setupMinutes: 30,
      laborMinutes: 1.5,
      laborHourlyRate: 30,
      quantity: 50,
      channel: "direct",
      targetMarginPct: 40,
    },
    workedExample: {
      heading: "Where bulk profit actually comes from",
      body: "On a 50-piece fiber laser order, a 30-minute fixture and artwork setup adds less than a minute per piece. Even with a 20% volume discount, zero Etsy fees on a direct invoice preserves a healthy net profit and strong effective hourly wage.",
    },
    pitfalls: [
      {
        title: "Giving a 30% discount before knowing your true floor",
        detail:
          "Material costs rarely drop 30% at 25 units. Always verify that your discounted tier still covers blanks, waste, and machine wear.",
      },
      {
        title: "Forgetting lead-time and payment terms",
        detail:
          "Require a 50% deposit before ordering bulk blanks so you aren't financing corporate stock out of pocket.",
      },
    ],
    faqs: [
      {
        q: "What volume discount percentages are standard for laser shops?",
        a: "Common tiers are 5% off at 5–9 units, 10% at 10–24, 15% at 25–49, and 20%–25% at 50–100+ units—always verified against your net margin table below.",
      },
      {
        q: "Should bulk corporate quotes charge sales channel fees?",
        a: "Usually no—quote direct invoices via bank transfer or standard card processing (2.9%) instead of Etsy marketplace pricing.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "leather-patch-hat-calculator",
      "tumbler-engraving-calculator",
    ],
  },
  {
    slug: "3d-printing-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "3D Printing Cost",
    name: "3D Printing Cost & Pricing Calculator",
    title: "3D Printing Cost & Pricing Calculator | FDM & Fees | MakerPrice",
    description:
      "Calculate your true 3D printing cost from filament grams, purge waste, print hours, printer wear, electricity, post-processing labor, and Etsy fees.",
    intro:
      "Stop pricing 3D prints by multiplying filament weight by 3. Enter your spool cost, grams used, print duration, failure buffer, and hands-on cleanup to see your true break-even floor and quote price.",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Custom FDM 3D Printed Part",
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
    },
    workedExample: {
      heading: "Why filament cost is the smallest piece of the quote",
      body: "An 85g PLA print from a $22 spool only uses $1.87 of plastic. Add 3.5 hours of machine time, 12 minutes of slicing/bed prep, 6 minutes of support removal, packaging, an 8% failure buffer, and Etsy fees—and your true production floor jumps far above plastic cost alone.",
    },
    pitfalls: [
      {
        title: "Charging only for filament weight",
        detail:
          "Cheap filament fools new sellers. Print-farm bottlenecks are machine hours, nozzles/plates, failed spaghetti jobs, and hands-on labor.",
      },
      {
        title: "Leaving heat-set inserts, magnets, or glue out",
        detail:
          "Enter hardware, bearings, magnets, or packaging mailers in Extras Cost so small add-ons don't silently erode margin.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge per hour of 3D printer time?",
        a: "Your raw cost (depreciation + electricity + wear) is typically $0.35–$1.25/hr, though busy shops often charge $1.50–$4.00/hr to reflect machine capacity and turn down low-value jobs.",
      },
      {
        q: "What failure rate buffer should I use?",
        a: "Budget 5%–8% for tuned FDM printers running PLA/PETG, and 10%–15% for tricky overhangs, ABS/ASA warping, or tall thin parts.",
      },
    ],
    relatedSlugs: [
      "multicolor-ams-cost-calculator",
      "resin-print-cost-calculator",
      "3d-print-batch-quote-calculator",
      "filament-cost-calculator",
    ],
  },
  {
    slug: "multicolor-ams-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Multi-Color / AMS",
    name: "Multi-Color 3D Print Cost Calculator (AMS / MMU)",
    title: "Multi-Color 3D Print Cost Calculator | AMS Purge Waste | MakerPrice",
    description:
      "Calculate real multi-color 3D print costs including Bambu AMS or MMU purge/flush waste grams, prime towers, long swap times, and marketplace fees.",
    intro:
      "Single-color filament math breaks completely on multi-color prints. Enter your model grams separately from slicer flush/prime-tower purge waste so color swaps never eat your entire profit margin.",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Multi-Color AMS Print",
      machinePreset: "fdm_multicolor",
      filamentGrams: 65,
      purgeGrams: 115,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 1.0,
      extrasCost: 0.25,
      wastePct: 10,
      machineMinutes: 420,
      machineHourlyRate: 2.25,
      setupMinutes: 15,
      laborMinutes: 8,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    workedExample: {
      heading: "The hidden purge tax",
      body: "A 65g four-color figure can easily flush 115g into the poop chute and prime tower—nearly tripling material cost to 180g while stretching print time to 7 hours. Putting purge grams in its own box shows exactly how much margin batching multiple copies saves.",
    },
    pitfalls: [
      {
        title: "Using model weight instead of total slicer filament",
        detail:
          "Always read the total grams (model + flushed + prime tower) from Bambu Studio, OrcaSlicer, or PrusaSlicer before quoting.",
      },
      {
        title: "Printing 1 copy when purge is huge",
        detail:
          "Filling a plate with 6 copies creates almost the same flush waste as printing 1 copy—drastically cutting cost per unit.",
      },
    ],
    faqs: [
      {
        q: "How do I find purge waste grams in Bambu Studio or OrcaSlicer?",
        a: "After slicing, open the Filament summary box in the top-right preview pane and check the Flushed and Prime Tower rows alongside Model grams.",
      },
      {
        q: "How can I cut multi-color print costs without raising price?",
        a: "Reduce flushing volumes after calibration, flush into infill/support, or print multiple identical parts on the same plate to share color swaps.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "3d-print-batch-quote-calculator",
      "filament-cost-calculator",
    ],
  },
  {
    slug: "resin-print-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Resin (MSLA) Cost",
    name: "Resin 3D Print Cost Calculator (MSLA / SLA)",
    title: "Resin 3D Print Cost Calculator | mL, IPA Wash & Cure | MakerPrice",
    description:
      "Calculate accurate MSLA/SLA resin 3D printing costs from resin milliliters, bottle price, IPA wash/gloves/FEP consumables, support removal, and failure risk.",
    intro:
      "Resin printing has lower print-head wear than FDM but much higher consumable and cleanup costs—IPA alcohol, nitrile gloves, paper towels, FEP film, and uncured resin loss. These defaults price it accurately.",
    defaults: {
      mode: "3d",
      printProcess: "resin",
      jobTitle: "Detailed Resin Miniature / Part",
      machinePreset: "resin",
      resinMl: 65,
      bottleMl: 1000,
      bottlePrice: 36,
      packagingCost: 1.25,
      extrasCost: 1.4,
      wastePct: 12,
      machineMinutes: 195,
      machineHourlyRate: 3.0,
      setupMinutes: 15,
      laborMinutes: 14,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    workedExample: {
      heading: "Consumables often beat resin cost",
      body: "On a 65mL print from a $36 bottle, the resin itself is $2.34—but gloves, IPA evaporation, filter strainers, tissue towels, and 14 minutes of washing, support clipping, and UV curing add far more real cost than the liquid alone.",
    },
    pitfalls: [
      {
        title: "Leaving IPA, gloves, and FEP film out of Extras",
        detail:
          "Resin PPE and wash fluids are real per-job consumables. Budget $0.75–$2.00 per run in Extras Cost.",
      },
      {
        title: "Ignoring screen and LCD lifespan",
        detail:
          "Monochrome LCDs degrade after ~2,000 hours of UV exposure, so resin printers carry a higher depreciation rate per hour than typical FDM machines.",
      },
    ],
    faqs: [
      {
        q: "Should I measure resin in mL or grams?",
        a: "Most slicers (Chitubox, Lychee) report volume in mL—matching 1,000 mL bottles. If your bottle is sold by kg, enter ~900–950 mL as Bottle Volume depending on resin density.",
      },
      {
        q: "What failure buffer is sensible for resin printing?",
        a: "Budget 10%–15% for custom supported models or hollowed prints until supports are fully proven.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "multicolor-ams-cost-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
  {
    slug: "3d-print-batch-quote-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Print Farm / Batch",
    name: "3D Print Batch & Farm Quote Calculator",
    title: "3D Print Batch & Print Farm Quote Calculator | Bulk Tiers | MakerPrice",
    description:
      "Quote multi-unit 3D printing runs and wholesale orders with automatic slicing setup amortization, volume discounts, and effective hourly wage checks.",
    intro:
      "When a client asks for 25, 50, or 100 identical functional parts, you want a fast quote that rewards volume while ensuring your machines stay profitable all week.",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Batch Functional PETG Part",
      machinePreset: "fdm",
      filamentGrams: 42,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 0.35,
      extrasCost: 0.15,
      wastePct: 6,
      machineMinutes: 75,
      machineHourlyRate: 1.5,
      setupMinutes: 25,
      laborMinutes: 2.5,
      laborHourlyRate: 28,
      quantity: 25,
      channel: "direct",
      targetMarginPct: 42,
    },
    workedExample: {
      heading: "Amortizing CAD & test prints across a batch",
      body: "Spending 25 minutes dialing tolerances and running a test fit drops to just 1 minute per unit across 25 parts. Direct invoicing avoids Etsy's 9.5% fee so you can offer real volume savings and still beat single-unit margins.",
    },
    pitfalls: [
      {
        title: "Not pricing rush turnaround separately",
        detail:
          "If a client wants 50 parts in 48 hours and you must halt other orders or run overnight, bump your target margin by 10%–15%.",
      },
      {
        title: "Forgetting post-processing scales linearly",
        detail:
          "Setup amortizes, but trimming brims, checking fitment, and counting/bagging 50 parts still takes minutes per part.",
      },
    ],
    faqs: [
      {
        q: "How do I account for printing 10 parts on one build plate?",
        a: "Enter the per-unit share of print time in Machine Time (e.g., if a 10-part plate takes 5 hours / 300 minutes, enter 30 minutes per unit).",
      },
      {
        q: "Should prototyping or CAD revisions be billed separately?",
        a: "Yes. Charge a separate engineering/CAD line item if the customer doesn't provide a print-ready STEP or STL file.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "multicolor-ams-cost-calculator",
      "filament-cost-calculator",
    ],
  },
  {
    slug: "filament-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Filament Cost",
    name: "Filament Cost Per Gram Calculator",
    title: "Filament Cost Per Gram Calculator | Spool & Waste Math | MakerPrice",
    description:
      "Instantly calculate 3D printer filament cost per gram, per print, and per meter—plus add waste, print time, and pricing margins when you are ready to quote.",
    intro:
      "Need a fast spool-to-gram cost check before jumping into a full quote? Use the quick filament math card right below, or expand into a full selling price with machine time and fees.",
    hasFilamentHelper: true,
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Filament Job Estimate",
      machinePreset: "fdm",
      filamentGrams: 120,
      purgeGrams: 10,
      spoolGrams: 1000,
      spoolPrice: 22,
      packagingCost: 0.5,
      extrasCost: 0,
      wastePct: 5,
      machineMinutes: 180,
      machineHourlyRate: 1.5,
      setupMinutes: 10,
      laborMinutes: 4,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "direct",
      targetMarginPct: 40,
    },
    workedExample: {
      heading: "Quick cost-per-gram benchmark",
      body: "A $22 1 kg (1,000g) spool costs $0.022 per gram. A 120g part uses $2.64 of plastic; if you buy engineering nylon or carbon-fiber PA6 at $65 per 1 kg spool, that same 120g part jumps to $7.80 before waste or print time.",
    },
    pitfalls: [
      {
        title: "Comparing 750g and 500g spools like 1 kg spools",
        detail:
          "Specialty filaments (TPU, CF-Nylon, silk blends) often ship in 500g or 750g spools. Always divide by the exact net filament weight.",
      },
      {
        title: "Stopping at raw filament cost",
        detail:
          "Use the full quote calculator right underneath to avoid selling a 6-hour print for $5 just because the plastic cost $2.",
      },
    ],
    faqs: [
      {
        q: "How many grams are in a standard filament spool?",
        a: "Standard spools contain 1,000g (1 kg) of filament, excluding the empty plastic or cardboard spool weight. Some specialty materials use 500g, 750g, or 250g mini spools.",
      },
      {
        q: "Does this work for PLA, PETG, ABS, ASA, and TPU?",
        a: "Yes—enter the exact net spool weight and price you paid, including shipping if it materially affects cost.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "multicolor-ams-cost-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
];

export function getPageBySlug(slug) {
  return CALCULATOR_PAGES.find((p) => p.slug === slug) || null;
}

export function getAllCalculatorSlugs() {
  return CALCULATOR_PAGES.map((p) => p.slug);
}

export function getPagesByCategory(category) {
  return CALCULATOR_PAGES.filter((p) => p.category === category);
}
