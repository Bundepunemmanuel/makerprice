import { BATCH2_CALCULATOR_PAGES } from "./catalog_batch2";
import { BATCH3_CALCULATOR_PAGES } from "./catalog_batch3";
import { BATCH4_CALCULATOR_PAGES } from "./catalog_batch4";
import { MACHINE_PAGES } from "./machines";

const BASE_CALCULATOR_PAGES = [
  {
    slug: "laser-engraving-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Laser Engraving",
    name: "How Much Should You Charge for Laser Engraving?",
    title: "How Much to Charge for Laser Engraving? Free Calculator",
    description:
      "Stop losing money on laser jobs. Calculate exact price per unit with blank cost, laser wear, setup time, waste buffer, and Etsy fees—then copy a client quote.",
    intro:
      "Price diode, CO₂, and fiber laser jobs from real production costs—not guesses. Factor in blank spoilage, tube wear, design setup, packaging, and channel fees before you quote.",
    quickAnswerLead:
      "For a typical single custom job ($4.50 blank, 6 min CO₂ run, 15 min setup, 8% waste buffer), charging $19–$25 barely covers labor and fees. At a 40% net margin, your real target is:",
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
    benchmarkHeading: "Sample laser engraving prices by job size",
    benchmarkIntro:
      "Auto-calculated using the same formula above at a 40% target net margin, showing how setup amortization and Etsy fees shift your real unit price.",
    benchmarkScenarios: [
      {
        label: "Single custom gift (1 unit)",
        note: "$4.50 blank · 15 min setup · 6 min run",
        overrides: { quantity: 1 },
      },
      {
        label: "Small gift batch (5 units)",
        note: "Setup drops to 3 min/unit",
        overrides: { quantity: 5 },
      },
      {
        label: "Event / team order (25 units)",
        note: "Setup drops to 0.6 min/unit",
        overrides: { quantity: 25 },
      },
      {
        label: "Diode laser keychain ($1.20 blank)",
        note: "10 min setup · 4 min run at $8/hr",
        overrides: {
          blankCost: 1.2,
          packagingCost: 0.35,
          extrasCost: 0.1,
          machineMinutes: 4,
          machineHourlyRate: 8,
          setupMinutes: 10,
          laborMinutes: 3,
          quantity: 1,
        },
      },
    ],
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
        a: "Most small shops charge $0.25 to $1.00+ per minute of active laser time depending on machine cost (diode vs. CO₂ vs. fiber), maintenance, and demand. Use the Machine Rate Calculator to find your actual floor first.",
      },
      {
        q: "Why does a single custom laser job cost so much more than bulk?",
        a: "Vector cleanup, alignment, and test proofs happen once per order. On 1 item you carry the full 15–30 minutes of setup; on 25 identical items that time spreads across the entire batch.",
      },
      {
        q: "Is profit margin the same as markup?",
        a: "No. A 40% markup on a $10 cost sells for $14 ($4 profit, which is only a 28.6% margin). A 40% margin on a $10 cost divides by 0.60, giving a $16.67 price before platform fees.",
      },
      {
        q: "Should I charge a separate design/setup fee?",
        a: "For one-off custom names or logo redraws, yes—either include setup time directly in this calculator or quote a flat setup line item ($15–$35) so simple jobs never eat an hour for free.",
      },
      {
        q: "How much should I charge for customer-supplied items?",
        a: "Set Blank Cost to $0, quote your full setup, machine, and labor fees (typically $15–$35 minimum), and require a damage waiver so you are not liable for unpredictable coatings or rare blanks.",
      },
      {
        q: "How much extra should I charge for custom photo engraving?",
        a: "Photo prep, dithering, and test burns on scrap take much longer than vector text. Add 20–45 minutes to Setup Time—putting finished photo plaques and boards commonly at $60–$150+.",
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
    name: "How Much Should You Charge for Engraved Tumblers?",
    title: "How Much to Charge for Engraved Tumblers? (Calculator)",
    description:
      "Don't ruin a $14 cup for $2 profit. Price powder-coated tumblers with rotary setup time, 10% spoilage buffer, cleaning labor, and Etsy fees accurately.",
    intro:
      "Powder-coated tumblers look simple until a crooked rotary alignment ruins a $14 blank. These defaults include realistic blank cost, rotary setup, cleaning time, and a safer 10% waste buffer.",
    quickAnswerLead:
      "For one 20 oz tumbler ($9.50 blank, 14 min rotary run, 18 min setup, 10% spoilage buffer), quoting $25–$35 loses money once you pay yourself. At a 40% margin, you need:",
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
    benchmarkHeading: "Engraved tumbler price benchmarks (40% margin)",
    benchmarkIntro:
      "Calculated directly from our quote engine comparing common tumbler blank prices, customer-supplied cups, and multi-cup team orders.",
    benchmarkScenarios: [
      {
        label: "Customer-supplied cup (engrave only)",
        note: "$0 blank · rotary setup + cleaning",
        overrides: { blankCost: 0, packagingCost: 0.25, quantity: 1 },
      },
      {
        label: "20 oz generic blank (1 cup)",
        note: "$9.50 blank · 14 min rotary run",
        overrides: { blankCost: 9.5, quantity: 1 },
      },
      {
        label: "40 oz handle tumbler (1 cup)",
        note: "$18 blank · 20 min full-wrap run",
        overrides: {
          blankCost: 18,
          packagingCost: 2.25,
          machineMinutes: 20,
          setupMinutes: 20,
          laborMinutes: 10,
          quantity: 1,
        },
      },
      {
        label: "20 oz batch order (10 cups)",
        note: "$9.50 blank · amortized rotary setup",
        overrides: { blankCost: 9.5, quantity: 10 },
      },
    ],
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
        a: "Set Blank Cost to $0, keep a waiver for damage, and charge for rotary setup, machine time, and hands-on prep—most shops land between $15 and $35 for a single cup.",
      },
      {
        q: "How much should I charge for a full-wrap 40 oz tumbler?",
        a: "Full wraps take longer on the rotary and use pricier blanks ($15–$25). Once you add waste risk, cleaning, packaging, and Etsy fees, single retail prices commonly fall between $55 and $85+.",
      },
      {
        q: "What waste percentage is realistic for laser tumblers?",
        a: "Beginners should budget 10%–15%. Shops running repeatable jigs with dialed-in speed/power tests can often trim that to 5%–7%.",
      },
      {
        q: "Should I discount tumblers for wedding or corporate orders?",
        a: "Yes—rotary leveling and logo setup only happen once. Use the bulk tiers table below to see where 10%–20% discounts still leave a strong hourly wage.",
      },
      {
        q: "How much do shops charge for an engraved Yeti vs. generic tumbler?",
        a: "A generic blank (~$9–$11) often sells for $35–$60 retail, while a genuine Yeti or Stanley ($25–$40+ blank) commonly lands between $60 and $95+ to protect your higher replacement risk and margin.",
      },
      {
        q: "Can you engrave painted tumblers with a diode laser?",
        a: "Yes—a 10W–40W diode removes powder coat well on most dark colors, though rotary leveling and speed/power tests still apply. Switch the preset to Diode Laser to reflect lower hourly wear.",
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
    name: "How Much Should You Charge for Engraved Slate Coasters?",
    title: "How Much to Charge for Slate Coasters? Laser Price Calc",
    description:
      "Selling engraved slate coasters too cheap on Etsy? Calculate exact prices for single coasters, 4-packs, and event favors with sealing, pads, and fees.",
    intro:
      "Slate coasters are one of the highest-margin laser products when batched in a jig—and a quiet time trap when sold as singletons. Adjust quantity for single coasters or 4-packs to protect your margin.",
    quickAnswerLead:
      "For one custom 4-pack ($4.80 blanks, 16 min diode run, sealing oil, foam pads, 10 min setup), selling below break-even happens fast on Etsy. At a 45% margin, aim for:",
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
    benchmarkHeading: "Engraved slate coaster price benchmarks (45% margin)",
    benchmarkIntro:
      "Exact modeled quotes across single coasters, 4-piece gift sets, and bulk wedding favor orders.",
    benchmarkScenarios: [
      {
        label: "Single coaster (1 unit)",
        note: "$1.20 blank · 4 min run · 10 min setup",
        overrides: {
          blankCost: 1.2,
          packagingCost: 0.45,
          extrasCost: 0.12,
          machineMinutes: 4,
          laborMinutes: 2.5,
          quantity: 1,
        },
      },
      {
        label: "Set of 4 coasters (1 set)",
        note: "$4.80 blanks · jig batch · sealed",
        overrides: { quantity: 1 },
      },
      {
        label: "Set of 4 — craft fair bundle (5 sets)",
        note: "Shared setup across 5 identical sets",
        overrides: { quantity: 5 },
      },
      {
        label: "Single coaster wedding favors (50 units)",
        note: "$1.20 blank · same logo/design",
        overrides: {
          blankCost: 1.2,
          packagingCost: 0.25,
          extrasCost: 0.1,
          machineMinutes: 3.5,
          setupMinutes: 15,
          laborMinutes: 1.5,
          quantity: 50,
        },
      },
    ],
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
        a: "Most Etsy and craft-fair buyers prefer 4-packs, which lift order value while spreading out Etsy fixed fees, setup time, and sturdy box packaging.",
      },
      {
        q: "How much should I charge for 50 engraved wedding favor coasters?",
        a: "With one repeatable jig and identical artwork, blanks (~$1.20) plus oil and fast labor put competitive direct quotes around $3.50–$5.50 each—higher if every coaster has a unique guest name.",
      },
      {
        q: "Do diode lasers work well on slate coasters?",
        a: "Yes. Even a 10W diode laser produces crisp, permanent light-gray marks on dark natural slate at a low hourly machine cost.",
      },
      {
        q: "Should I charge extra for different designs on each coaster?",
        a: "Yes—unique layouts per coaster multiply design prep time. Increase Setup Time by 5–10 minutes per custom variation so you stay paid.",
      },
      {
        q: "How much does it cost to make one engraved slate coaster?",
        a: "With $1.20 blanks, cork/foam pads, sealing oil, ~4 minutes of diode run time, and light packaging, raw variable cost is roughly $2–$4 per coaster before amortizing design setup and Etsy fees.",
      },
      {
        q: "What should I charge for slate coasters at a craft fair vs. Etsy?",
        a: "Craft fairs carry ~2.6% card fees instead of Etsy's 9.5%+ fees and $0.20/unit listing renewal—so a 4-pack that needs ~$34.54 on Etsy can keep the exact same margin closer to ~$28–$30 in person.",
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
    name: "How Much Should You Charge for Engraved Cutting Boards?",
    title: "How Much to Charge for Engraved Cutting Boards? | Calc",
    description:
      "Calculate exact prices for custom engraved walnut, maple, or bamboo cutting boards—covering blank cost, recipe tracing time, oil finishing, and Etsy fees.",
    intro:
      "Custom engraved cutting boards carry expensive blanks and heavy design cleanup—especially handwritten recipes or wedding dates. These defaults account for higher blank risk and artwork prep time.",
    quickAnswerLead:
      "For one custom walnut board ($18 blank, 18 min CO₂ run, 25 min artwork/proof setup, oil finish, 7% risk buffer), one bad grain knot wipes out thin margins. At 45% net margin:",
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
    benchmarkHeading: "Engraved cutting board price benchmarks (45% margin)",
    benchmarkIntro:
      "Live-calculated examples comparing budget bamboo boards, walnut wedding gifts, handwritten recipe traces, and realtor closing gifts.",
    benchmarkScenarios: [
      {
        label: "Bamboo monogram board (1 unit)",
        note: "$8 blank · 10 min setup · 12 min run",
        overrides: {
          blankCost: 8,
          packagingCost: 1.5,
          machineMinutes: 12,
          setupMinutes: 10,
          laborMinutes: 7,
          quantity: 1,
        },
      },
      {
        label: "Walnut name/date board (1 unit)",
        note: "$18 blank · 25 min setup · 18 min run",
        overrides: { quantity: 1 },
      },
      {
        label: "Handwritten recipe board (1 unit)",
        note: "$24 blank · 45 min trace & proof",
        overrides: {
          blankCost: 24,
          machineMinutes: 24,
          setupMinutes: 45,
          laborMinutes: 12,
          quantity: 1,
        },
      },
      {
        label: "Realtor closing gifts (10 walnut boards)",
        note: "Same logo · setup spread across 10",
        overrides: { quantity: 10 },
      },
    ],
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
      {
        q: "How do shops price realtor closing gift orders?",
        a: "Because the agent's logo stays identical across every board, offer a 10%–20% batch discount for 10+ boards invoiced directly while maintaining your target margin.",
      },
      {
        q: "Should I apply mineral oil after engraving?",
        a: "Yes—sanding char dust and wiping food-safe mineral oil or board butter boosts perceived quality and justifies a higher price. Include both the oil cost and extra finishing minutes.",
      },
      {
        q: "How much should I charge for a bamboo vs. walnut cutting board?",
        a: "Budget bamboo boards ($6–$10 blank) commonly sell for $28–$50 retail, while solid walnut or maple boards ($18–$35+ blank) typically sell for $75–$130+ depending on size and artwork complexity.",
      },
      {
        q: "Should I engrave both sides of a cutting board for the same price?",
        a: "No—double-sided engraving doubles laser time, masking, flipping alignment, and oil cleanup. Add the extra run minutes and labor or charge a $15–$25 second-side add-on.",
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
    name: "How Much Should You Charge for Leather Patch Hats?",
    title: "How Much to Charge for Leather Patch Hats? (Price Calc)",
    description:
      "Price laser engraved leather patch hats right—combine hat blank, leatherette sheet yield, adhesive backing, heat-press labor, and bulk company order tiers.",
    intro:
      "Laser-engraved leather patch hats have two material costs (the hat blank and the patch) plus a heat-press step. Run numbers for single custom hats or 25–100 unit company merch orders.",
    quickAnswerLead:
      "On a 12-hat company order ($6.25 hat + patch, 2.5 min laser, 4 min press/hat, 12 min setup amortized), healthy wholesale pricing beats guessing. At a 45% margin per hat:",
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
    benchmarkHeading: "Leather patch hat price benchmarks (45% margin)",
    benchmarkIntro:
      "Compare single retail hats, budget mesh batches, and Richardson 112 company logo orders.",
    benchmarkScenarios: [
      {
        label: "Single custom hat (1 unit)",
        note: "$6.25 hat+patch · 12 min logo setup",
        overrides: { quantity: 1 },
      },
      {
        label: "Small crew order (12 hats)",
        note: "Setup drops to 1 min/hat",
        overrides: { quantity: 12 },
      },
      {
        label: "Richardson 112 batch (25 hats)",
        note: "$8.75 hat+patch blank cost",
        overrides: { blankCost: 8.75, quantity: 25 },
      },
      {
        label: "Event merch run (50 hats)",
        note: "$6.25 hat+patch · high-speed batch",
        overrides: { quantity: 50, setupMinutes: 15, laborMinutes: 3.5 },
      },
    ],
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
        q: "How much more should I charge for genuine leather vs leatherette?",
        a: "Leatherette cuts fast and consistently. Full-grain vegetable-tanned leather adds $1.50–$3.50 in blank cost plus extra conditioning/cleanup minutes—add that directly to Blank Cost.",
      },
      {
        q: "Do you charge extra for stitching patches instead of heat-pressing?",
        a: "Yes. Sewing takes longer than a 20-second press, so add the extra sewing minutes to Hands-On Labor/Unit so your effective hourly rate stays protected.",
      },
      {
        q: "Should I require a minimum order quantity (MOQ) for company logos?",
        a: "Many shops set a 6- or 12-hat MOQ for wholesale pricing, or bill a flat $15–$25 logo setup fee on smaller orders.",
      },
      {
        q: "How much profit margin is typical on Richardson 112 leather patch hats?",
        a: "Wholesale blanks run ~$5.50–$7.50 plus ~$1.50–$2.00 per patch and adhesive. Selling custom 12-hat orders around $20–$26 each typically delivers a strong 40%–50% net margin on direct invoices.",
      },
      {
        q: "Should I include patch cutting and weeding time separately?",
        a: "Yes—if you cut sheets in-house, include laser cutting time per batch and peeling/sticking minutes per hat so your true press-ready labor is never undercounted.",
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
    name: "How to Quote Bulk & Corporate Laser Engraving Orders",
    title: "Bulk Laser Engraving Quote Calculator (Wholesale Tiers)",
    description:
      "Don't guess wholesale discounts. Build profitable corporate, wedding, and event laser quotes with setup amortization, volume tiers, and PDF export.",
    intro:
      "When a real estate office or wedding planner asks for 50 or 100 engraved pieces, guessing a discount can wipe out your week. Check your exact break-even and effective hourly wage across every quantity tier.",
    quickAnswerLead:
      "For a 50-piece corporate fiber-laser run ($3.20 blank, 1.5 min mark, 30 min fixture setup), setup drops to 36 seconds per unit—making volume discounts safe when you price above floor. At 40% margin per unit:",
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
    benchmarkHeading: "Bulk fiber laser quote benchmarks (40% margin)",
    benchmarkIntro:
      "See how amortizing a 30-minute jig and artwork setup changes unit pricing from 10 pieces up to 250.",
    benchmarkScenarios: [
      {
        label: "Starter batch (10 units)",
        note: "3 min setup per unit",
        overrides: { quantity: 10 },
      },
      {
        label: "Team / office order (25 units)",
        note: "1.2 min setup per unit",
        overrides: { quantity: 25 },
      },
      {
        label: "Corporate event (50 units)",
        note: "0.6 min setup per unit",
        overrides: { quantity: 50 },
      },
      {
        label: "Large conference run (100 units)",
        note: "0.3 min setup per unit",
        overrides: { quantity: 100 },
      },
    ],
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
      {
        q: "How much deposit should I ask for on bulk engraving?",
        a: "Standard practice is 50% non-refundable upfront once digital proofs are approved, with the remaining 50% due before pickup or shipping.",
      },
      {
        q: "Should I charge extra for rush corporate turnarounds?",
        a: "Yes—rush orders under 5 business days commonly carry a 20%–35% rush fee (or +10% target margin) to cover overtime and scheduling disruption.",
      },
      {
        q: "How do I quote bulk laser engraving when every item has a different name?",
        a: "Variable data (names/titles) adds proofing and swap-out time. Even with mail-merge templates, budget an extra 0.5–2 minutes per piece in Hands-On Labor compared to identical logo batches.",
      },
      {
        q: "Should I show the cost breakdown on a client quote?",
        a: "No—send only the unit price, quantity, total, and validity date (use the built-in quote header and Print / PDF view). Keep internal material cost and profit margin strictly private.",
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
    name: "How Much Should You Charge for 3D Prints?",
    title: "How Much to Charge for 3D Prints? Free Cost Calculator",
    description:
      "Stop multiplying filament cost by 3. Calculate true 3D printing price with grams, purge waste, print hours, printer wear, failure buffer, and Etsy fees.",
    intro:
      "Stop pricing 3D prints by multiplying filament weight by 3. Enter your spool cost, grams used, print duration, failure buffer, and hands-on cleanup to see your true break-even floor and quote price.",
    quickAnswerLead:
      "An 85g PLA print only uses ~$1.87 of plastic—so '3× filament' gives $5.61 while 3.5 hrs of printer time, slicing, cleanup, and 8% fail risk cost far more. At a 45% margin:",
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
    benchmarkHeading: "Sample 3D printing prices by print size (45% margin)",
    benchmarkIntro:
      "Auto-calculated FDM quotes from quick desk gadgets to long 10-hour functional parts using $22/kg PLA.",
    benchmarkScenarios: [
      {
        label: "Small gadget (25g · 1 hr)",
        note: "Quick print · minimal support cleanup",
        overrides: {
          filamentGrams: 25,
          machineMinutes: 60,
          setupMinutes: 8,
          laborMinutes: 4,
          packagingCost: 0.5,
          extrasCost: 0,
        },
      },
      {
        label: "Medium part (85g · 3.5 hrs)",
        note: "Typical Etsy custom print",
        overrides: {},
      },
      {
        label: "Large organizer (220g · 8 hrs)",
        note: "Long machine hold · sturdy box",
        overrides: {
          filamentGrams: 220,
          machineMinutes: 480,
          setupMinutes: 15,
          laborMinutes: 8,
          packagingCost: 1.75,
        },
      },
      {
        label: "Engineering CF-Nylon (120g · 6 hrs)",
        note: "$65/kg spool · higher failure buffer",
        overrides: {
          filamentGrams: 120,
          spoolPrice: 65,
          machineMinutes: 360,
          machineHourlyRate: 2.5,
          wastePct: 12,
          setupMinutes: 18,
          laborMinutes: 10,
        },
      },
    ],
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
        q: "Is the '3× filament cost' rule accurate for pricing 3D prints?",
        a: "Almost never. On a 6-hour print using $2 of PLA, 3× filament gives $6—leaving you paying yourself pennies per hour after machine wear, labor, failed prints, and Etsy fees.",
      },
      {
        q: "What failure rate buffer should I use?",
        a: "Budget 5%–8% for tuned FDM printers running PLA/PETG, and 10%–15% for tricky overhangs, ABS/ASA warping, or tall thin parts.",
      },
      {
        q: "Should I charge more for PETG, ABS, or Carbon-Fiber Nylon?",
        a: "Yes—enter the real spool price, bump failure buffer for finicky materials, and raise your hourly machine rate for heated enclosures or abrasive nozzles.",
      },
      {
        q: "How much does a 3D print cost per gram to sell?",
        a: "Raw PLA filament is ~$0.018–$0.025/gram, but finished selling prices depend far more on print hours and labor than weight. Small functional parts often land at $0.25–$0.60+ per gram once time, wear, and fees are included.",
      },
      {
        q: "How much should I charge for 3D printing on Etsy vs. locally?",
        a: "Local direct orders avoid Etsy's 9.5%+ fees and $0.20/unit listing renewal—so an item needing ~$36.90 on Etsy can hit the exact same 45% margin around ~$29.71 on a direct local pickup.",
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
    name: "How Much Does Bambu AMS Purge Waste Actually Cost?",
    title: "Bambu AMS Purge Cost Calculator (Multi-Color 3D Prints)",
    description:
      "Multi-color AMS/MMU prints can triple filament cost and print time. Calculate true model + flushed purge + prime tower costs and Etsy profit instantly.",
    intro:
      "Single-color filament math breaks completely on multi-color prints. Enter your model grams separately from slicer flush/prime-tower purge waste so color swaps never eat your entire profit margin.",
    quickAnswerLead:
      "A 65g 4-color print flushing 115g into the poop chute actually consumes 180g of plastic and ties up your printer for 7 hours—more than doubling real cost. At a 45% margin for 1 copy:",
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
    benchmarkHeading: "Single copy vs. full-plate batch purge math (45% margin)",
    benchmarkIntro:
      "See how multi-color flush waste dominates single prints—and why filling one build plate slashes unit cost.",
    benchmarkScenarios: [
      {
        label: "1 copy — 2-color (40g purge)",
        note: "65g model + 40g purge · 4.5 hrs",
        overrides: { purgeGrams: 40, machineMinutes: 270, quantity: 1 },
      },
      {
        label: "1 copy — 4-color (115g purge)",
        note: "65g model + 115g purge · 7 hrs",
        overrides: { purgeGrams: 115, machineMinutes: 420, quantity: 1 },
      },
      {
        label: "4 copies on 1 plate (shared purge)",
        note: "~29g purge/unit · ~2.5 hrs/unit",
        overrides: {
          purgeGrams: 29,
          machineMinutes: 150,
          setupMinutes: 15,
          laborMinutes: 5,
          quantity: 4,
        },
      },
      {
        label: "1 copy — heavy 8-color (240g purge)",
        note: "65g model + 240g purge · 11 hrs",
        overrides: { purgeGrams: 240, machineMinutes: 660, quantity: 1 },
      },
    ],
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
        a: "After slicing, open the Filament summary box in the top-right preview pane and add the Flushed and Prime Tower rows to enter as Purge Waste.",
      },
      {
        q: "Why does printing 4 multi-color items cost almost the same as 1?",
        a: "Color changes happen per layer, not per part. Printing 4 identical copies together shares the exact same filament flushes and prime tower across all 4 items.",
      },
      {
        q: "How can I cut AMS purge waste without changing colors?",
        a: "Tune flushing multipliers (often 0.5–0.7 for light-to-dark transitions), enable Flush into Infill/Support, or orient the model to reduce total color-change layers.",
      },
      {
        q: "Should multi-color prints use a higher hourly machine rate?",
        a: "Yes—AMS units add filament-cutter blades, PTFE tubes, extruder wear, and higher jam risk compared to simple single-spool prints.",
      },
      {
        q: "Does Bambu AMS waste more filament than the model itself?",
        a: "Often yes on small tall prints with 3–4+ colors. A 65g figure can easily flush 100g–150g of purge waste—which is why separating Purge Waste Grams from Model Grams is critical before quoting.",
      },
      {
        q: "Is multi-color 3D printing worth selling on Etsy?",
        a: "It is very profitable when you fill a full build plate with identical copies so color swaps are shared once per layer, rather than running single-copy custom orders.",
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
    name: "How Much Should You Charge for Resin 3D Prints?",
    title: "Resin 3D Print Cost Calculator (mL, IPA & Failure Rate)",
    description:
      "Stop ignoring IPA, gloves, FEP film, and LCD wear. Calculate real MSLA/SLA resin printing costs per miniature or part with wash/cure labor and Etsy fees.",
    intro:
      "Resin printing has lower print-head wear than FDM but much higher consumable and cleanup costs—IPA alcohol, nitrile gloves, paper towels, FEP film, and uncured resin loss. These defaults price it accurately.",
    quickAnswerLead:
      "A 65 mL print only uses ~$2.34 of resin, but IPA wash, gloves, FEP/LCD wear, 14 min cleanup, and 12% failure risk multiply your true floor. At a 45% margin:",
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
    benchmarkHeading: "Resin 3D print price benchmarks (45% margin)",
    benchmarkIntro:
      "Exact modeled quotes for tabletop minis, 75mm display statues, and hollowed busts including IPA/PPE consumables.",
    benchmarkScenarios: [
      {
        label: "28–32mm tabletop mini (12 mL)",
        note: "1 plate share · 12 min cleanup",
        overrides: {
          resinMl: 12,
          machineMinutes: 45,
          setupMinutes: 10,
          laborMinutes: 8,
          extrasCost: 0.75,
          packagingCost: 0.85,
        },
      },
      {
        label: "Medium figurine / part (65 mL)",
        note: "Standard $36/L resin · wash & cure",
        overrides: {},
      },
      {
        label: "Large statue (180 mL · 6 hrs)",
        note: "Heavy supports · sturdy foam mailer",
        overrides: {
          resinMl: 180,
          machineMinutes: 360,
          setupMinutes: 20,
          laborMinutes: 20,
          extrasCost: 2.1,
          packagingCost: 2.25,
        },
      },
      {
        label: "Engineering tough resin (80 mL)",
        note: "$65/L specialty resin bottle",
        overrides: {
          resinMl: 80,
          bottlePrice: 65,
          machineMinutes: 240,
          extrasCost: 1.6,
        },
      },
    ],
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
        q: "How much should I charge for 3D printed D&D miniatures?",
        a: "Single custom minis often sell for $12–$25 to cover plate setup, PPE, washing, and support clipping. Printing a batch of 6–10 minis on one plate cuts unit cost sharply.",
      },
      {
        q: "What failure buffer is sensible for resin printing?",
        a: "Budget 10%–15% for custom supported models or hollowed prints until supports are fully proven.",
      },
      {
        q: "How much do IPA and gloves add per resin batch?",
        a: "Most shops average $0.75 to $2.00 per wash/cure cycle across 99% IPA replacement, nitrile gloves, shop towels, paint filters, and periodic FEP/NFEP sheet swaps.",
      },
      {
        q: "Is resin 3D printing more expensive than FDM to run?",
        a: "Usually yes per finished part. Bottles cost more per kg/L than standard PLA, LCD screens wear out faster (~2,000 hrs), and IPA washing, support removal, and UV curing add significant hands-on labor.",
      },
      {
        q: "Do supports count toward resin cost?",
        a: "Yes—always enter the total sliced volume including rafts, drain plugs, and supports, not just the bare figurine mesh.",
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
    name: "How to Quote Bulk 3D Printing & Print Farm Orders",
    title: "3D Print Batch & Farm Quote Calculator (Bulk Pricing)",
    description:
      "Quote 10, 25, 50, or 100 identical 3D printed parts with CAD/slicing amortization, print-farm capacity rates, volume tiers, and clean PDF quotes.",
    intro:
      "When a client asks for 25, 50, or 100 identical functional parts, you want a fast quote that rewards volume while ensuring your machines stay profitable all week.",
    quickAnswerLead:
      "On a 25-unit PETG batch (42g each, 75 min print, 25 min CAD/test setup amortized to 1 min/unit), direct invoicing protects margin without Etsy fees. At a 42% margin per unit:",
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
    benchmarkHeading: "Batch 3D print unit pricing by order size (42% margin)",
    benchmarkIntro:
      "Modeled with 25 min of test-fit/slicing setup on a 42g PETG functional part ($24/kg).",
    benchmarkScenarios: [
      {
        label: "Prototype / single run (1 unit)",
        note: "Carries full 25 min setup",
        overrides: { quantity: 1 },
      },
      {
        label: "Small batch (10 units)",
        note: "2.5 min setup/unit",
        overrides: { quantity: 10 },
      },
      {
        label: "Production run (25 units)",
        note: "1 min setup/unit",
        overrides: { quantity: 25 },
      },
      {
        label: "Fleet / farm run (100 units)",
        note: "0.25 min setup/unit",
        overrides: { quantity: 100 },
      },
    ],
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
      {
        q: "What margin should a print farm aim for on B2B batches?",
        a: "Most small print farms target 35%–50% net margin on direct invoices so machine downtime, failed plates, and new hardware purchases stay funded.",
      },
      {
        q: "Should I require a deposit on 50+ part 3D print orders?",
        a: "Yes—collecting 50% upfront covers specialty spools, packaging, and machine reservation before your first bed heats up.",
      },
      {
        q: "How much discount should I give on 50 or 100 3D printed parts?",
        a: "Typical tiers are 10% off at 10–24 units, 15% at 25–49, and 20%–25% at 50–100+—always check the bulk tiers table above to confirm your effective hourly wage stays above target.",
      },
      {
        q: "Should I price print-farm orders by print hour or per part?",
        a: "Customers prefer a clear per-unit quote with tiered volume breaks. Use machine hours and setup time internally here to calculate an exact per-part price you can stand behind.",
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
    name: "How Much Does Your Filament Actually Cost Per Gram?",
    title: "Filament Cost Per Gram Calculator (Spool & Print Math)",
    description:
      "Calculate exact 3D printer filament cost per gram, per print, and per meter—then add print time, waste buffer, and Etsy fees to price the finished part.",
    intro:
      "Need a fast spool-to-gram cost check before jumping into a full quote? Use the quick filament math card right below, or expand into a full selling price with machine time and fees.",
    quickAnswerLead:
      "A standard $22 1 kg spool costs $0.022/gram—so 120g + 10g purge is only $2.86 in raw plastic, yet 3 hours of print time, setup, and waste push true cost way higher. At a 40% margin:",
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
    benchmarkHeading: "Full job quotes by filament material (120g · 3 hrs)",
    benchmarkIntro:
      "Identical 120g part (+10g purge) quoted across standard PLA, specialty matte/silk, TPU, and carbon-fiber nylon spools.",
    benchmarkScenarios: [
      {
        label: "Budget PLA ($15 / 1 kg)",
        note: "$0.015 per gram raw plastic",
        overrides: { spoolPrice: 15, spoolGrams: 1000 },
      },
      {
        label: "Standard PLA / PETG ($22 / 1 kg)",
        note: "$0.022 per gram raw plastic",
        overrides: { spoolPrice: 22, spoolGrams: 1000 },
      },
      {
        label: "Specialty TPU ($35 / 750g spool)",
        note: "$0.047 per gram raw plastic",
        overrides: { spoolPrice: 35, spoolGrams: 750, wastePct: 10 },
      },
      {
        label: "CF-Nylon ($65 / 1 kg spool)",
        note: "$0.065 per gram · abrasive wear",
        overrides: {
          spoolPrice: 65,
          spoolGrams: 1000,
          wastePct: 12,
          machineHourlyRate: 2.5,
        },
      },
    ],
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
        q: "How do I calculate filament cost per meter?",
        a: "A 1 kg spool of 1.75mm PLA holds roughly 330 meters (~3g per meter). Divide spool price by total meters—for a $22 spool that's about $0.067 per meter.",
      },
      {
        q: "Does this work for PLA, PETG, ABS, ASA, and TPU?",
        a: "Yes—enter the exact net spool weight and price you paid, including shipping if it materially affects cost.",
      },
      {
        q: "Why should I include shipping in my spool price?",
        a: "Paying $8 shipping on a single $18 spool raises your true material cost by 44% ($0.026/g instead of $0.018/g).",
      },
      {
        q: "How much filament does a typical small 3D print use?",
        a: "Keychains use 5–15g, desk organizers and brackets average 50–150g, and large planters or helmets can consume 300–1,000g+ including supports and infill.",
      },
      {
        q: "How many Benchys or small parts can you get from a 1 kg spool?",
        a: "A standard 1 kg (1,000g) spool yields roughly 75–90 typical 11g Benchys or ~10–12 medium 80g parts once you allow 5%–10% for skirts, brims, and failed prints.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "multicolor-ams-cost-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
  {
    slug: "acrylic-sign-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Acrylic Signs",
    name: "How Much Should You Charge for Acrylic Signs?",
    title: "How Much to Charge for Acrylic Signs? Laser Price Calc",
    description:
      "Stop underpricing acrylic wedding and business signs. Calculate real cast acrylic sheet cost, masking, paint-fill, standoffs, scratch buffer, and Etsy fees.",
    intro:
      "Cast acrylic signs look sleek—until one hairline scratch ruins an entire sheet or weeding vinyl lettering eats an hour. Price wedding signs, desk plaques, and storefront logos with realistic risk and prep time.",
    quickAnswerLead:
      "For one 8×10 cast acrylic sign ($7.50 sheet + standoffs, 14 min CO₂ cut/engrave, 20 min weeding/artwork, 10% scratch buffer), charging $25 barely covers labor and fees. At a 45% margin:",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Cast Acrylic Sign",
      machinePreset: "co2",
      blankCost: 7.5,
      packagingCost: 2.25,
      extrasCost: 1.5,
      wastePct: 10,
      machineMinutes: 14,
      machineHourlyRate: 18,
      setupMinutes: 20,
      laborMinutes: 12,
      laborHourlyRate: 30,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Acrylic sign price benchmarks by size (45% margin)",
    benchmarkIntro:
      "Exact modeled quotes from tabletop menu signs up to large wedding welcome boards and mounted business logo plaques.",
    benchmarkScenarios: [
      {
        label: "Tabletop reserved / QR sign (5×7)",
        note: "$3.80 sheet + wood base · 8 min run",
        overrides: {
          blankCost: 3.8,
          packagingCost: 1.1,
          extrasCost: 0.65,
          machineMinutes: 8,
          setupMinutes: 12,
          laborMinutes: 6,
        },
      },
      {
        label: "Custom desk / office plaque (8×10)",
        note: "$7.50 cast acrylic · standoffs · paint fill",
        overrides: {},
      },
      {
        label: "Wedding welcome sign (18×24)",
        note: "$26 sheet · heavy rigid crate/box",
        overrides: {
          blankCost: 26,
          packagingCost: 6.5,
          extrasCost: 2.5,
          machineMinutes: 28,
          setupMinutes: 30,
          laborMinutes: 20,
        },
      },
      {
        label: "Boutique table numbers (10-pack)",
        note: "Shared setup across 10 matching signs",
        overrides: {
          blankCost: 3.2,
          packagingCost: 0.6,
          extrasCost: 0.4,
          machineMinutes: 6,
          setupMinutes: 18,
          laborMinutes: 4,
          quantity: 10,
        },
      },
    ],
    workedExample: {
      heading: "Why acrylic signs need a higher risk buffer",
      body: "Acrylic scratches from one stray fingernail and warps if shipped loosely. Factoring a 10% waste buffer, edge-cleaning alcohol, rigid double-boxing, and protective paper weeding keeps one damaged sheet from erasing profit on two orders.",
    },
    pitfalls: [
      {
        title: "Using extruded acrylic quotes for cast acrylic jobs",
        detail:
          "Extruded acrylic cuts cleanly but engraves clear instead of frosted white and cracks easily during drilling. Always price cast acrylic when quoting frosted engravings.",
      },
      {
        title: "Ignoring shipping box cost on large signs",
        detail:
          "Flat 18×24 rigid mailers, corner protectors, and foam sheets easily cost $5–$9 per package.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for an 18×24 acrylic wedding welcome sign?",
        a: "Most custom shops charge $95 to $180+ depending on layered lettering, standoffs, painted backs, and rigid shipping protection.",
      },
      {
        q: "How much more does paint-filling engraved acrylic add?",
        a: "Applying acrylic paint or Rub 'n Buff, drying, and peeling masking tape adds 10–20 hands-on minutes plus consumables—always enter that in Labor Minutes and Extras Cost.",
      },
      {
        q: "Should I charge extra for metal standoff hardware?",
        a: "Yes. Include brass or matte black wall standoffs ($2–$8/set) and mounting screws directly in Extras Cost.",
      },
      {
        q: "Why do diode lasers struggle on clear acrylic?",
        a: "Standard blue diode lasers pass straight through clear acrylic without marking it. Use CO₂ lasers (or indirect marking spray/black acrylic) and choose the matching machine rate preset.",
      },
      {
        q: "What waste buffer is smart for acrylic cutting?",
        a: "Keep an 8%–12% buffer to cover sheet warping, protective film tears, cracked mounting holes, and flashback marks.",
      },
      {
        q: "How do I quote multi-layer 3D acrylic business logos?",
        a: "Add every colored sheet plus 3M VHB adhesive cost into Blank Cost, combine all layer cut times, and add extra alignment/gluing minutes to Labor.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "wedding-favor-engraving-calculator",
      "cutting-board-calculator",
      "bulk-laser-quote-calculator",
    ],
  },
  {
    slug: "engraved-keychain-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Engraved Keychains",
    name: "How Much Should You Charge for Engraved Keychains?",
    title: "How Much to Charge for Engraved Keychains? (Price Calc)",
    description:
      "Low-ticket keychains vanish profit to Etsy's fixed fees and hardware rings. Calculate real wood, leather, or metal keychain prices for singles and bulk orders.",
    intro:
      "Keychains look cheap to make—until Etsy's fixed $0.45 fees, split rings, backing cards, and 10 minutes of design setup eat the entire sale price. Run single custom gifts and 25–100 piece batches accurately.",
    quickAnswerLead:
      "On a single custom keychain ($1.10 blank + split ring, 2.5 min laser, 8 min setup), Etsy's fixed fees + setup time kill $5 listings. At a 45% margin for 1 unit vs. bulk:",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Custom Keychain",
      machinePreset: "diode",
      blankCost: 1.1,
      packagingCost: 0.35,
      extrasCost: 0.25,
      wastePct: 6,
      machineMinutes: 2.5,
      machineHourlyRate: 8,
      setupMinutes: 8,
      laborMinutes: 2,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Engraved keychain prices: single vs. bulk (45% margin)",
    benchmarkIntro:
      "See why single keychains need higher listing prices (or multi-packs), while 25–100 piece merch runs become very profitable.",
    benchmarkScenarios: [
      {
        label: "Single custom keychain (1 unit)",
        note: "Carries full 8 min setup + Etsy fixed fees",
        overrides: { quantity: 1 },
      },
      {
        label: "Double-sided gift (2-unit bundle)",
        note: "Shared setup & listing checkout",
        overrides: { quantity: 2, machineMinutes: 4, laborMinutes: 3 },
      },
      {
        label: "Real estate / brand order (25 units)",
        note: "Identical logo · jig batch",
        overrides: { quantity: 25, setupMinutes: 12, laborMinutes: 1 },
      },
      {
        label: "Event swag order (100 units)",
        note: "Same logo · bulk hardware rings",
        overrides: {
          blankCost: 0.75,
          packagingCost: 0.15,
          extrasCost: 0.15,
          quantity: 100,
          setupMinutes: 15,
          laborMinutes: 0.75,
        },
      },
    ],
    workedExample: {
      heading: "Why $5 Etsy keychains silently lose money",
      body: "On a $5 Etsy order, Etsy's $0.25 processing + $0.20 listing fee alone eats 9% before the 9.5% transaction/processing percentage—totaling ~$0.93 in fees before blank cost, split ring, mailer, or design minutes.",
    },
    pitfalls: [
      {
        title: "Forgetting keyrings, jump rings, and lobster clasps",
        detail:
          "Hardware, rivets, and backing cards easily add $0.20–$0.60 per piece—enter them in Extras Cost so low-ticket orders stay profitable.",
      },
      {
        title: "Selling singles instead of sets or minimums",
        detail:
          "Bundling 2-packs, raising minimum orders to 10+ for logos, or charging $12–$18 for personalized singles eliminates fixed-fee bleed.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for one custom laser engraved keychain?",
        a: "For a single personalized gift with custom text or a name, most Etsy shops need $12 to $20 to cover setup, hardware, mailer, and fixed Etsy fees at a real profit.",
      },
      {
        q: "How much should I charge for 50 or 100 branded logo keychains?",
        a: "With identical logos run in a jig, unit prices commonly fall to $2.75–$5.50 on direct corporate invoices depending on wood, leather, or metal blanks.",
      },
      {
        q: "Which keychain material gives the best margin?",
        a: "Anodized aluminum and sheet-cut hardwood/acrylic keep blank costs lowest ($0.30–$1.00) and engrave cleanly in under 2 minutes when nested in a jig.",
      },
      {
        q: "How do I account for putting split rings on 100 keychains?",
        a: "Even at 30 seconds each, attaching clasps, polishing edges, and bagging 100 pieces adds nearly an hour of labor—enter 0.75–1.5 min in Hands-On Labor/Unit.",
      },
      {
        q: "Are keychains profitable on Etsy with free shipping?",
        a: "Usually only when priced at $14+ or sold as gift bundles; rolling $4+ shipping into a $6 keychain pushes you into negative margins once Etsy takes percentage fees on postage.",
      },
      {
        q: "Should I price leather keychains higher than wood?",
        a: "Yes—add brass rivet hardware, strap cutting, edge burnishing, and higher vegetable-tanned leather cost directly into Blank Cost and Labor Minutes.",
      },
    ],
    relatedSlugs: [
      "dog-tag-engraving-calculator",
      "wedding-favor-engraving-calculator",
      "bulk-laser-quote-calculator",
      "3d-printed-keychain-calculator",
    ],
  },
  {
    slug: "dog-tag-engraving-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Dog & Pet Tags",
    name: "How Much Should You Charge for Engraved Pet & Dog Tags?",
    title: "Dog Tag Engraving Price Calculator (Pet ID & Fiber)",
    description:
      "Calculate real profit on anodized aluminum and stainless pet ID tags—including two-sided fiber laser runs, split rings, backing cards, and Etsy fixed fees.",
    intro:
      "Custom pet ID tags ship fast and light, which makes them popular on Etsy—but every order carries custom name/phone proofing, tiny metal alignment, and heavy fixed fees relative to price.",
    quickAnswerLead:
      "For a single double-sided pet ID tag ($0.85 aluminum blank, split ring, backing card, 2 min laser, 6 min custom proofing), pricing under $10 crushes hourly wage on Etsy. At 45% margin:",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Pet ID Tag",
      machinePreset: "fiber",
      blankCost: 0.85,
      packagingCost: 0.35,
      extrasCost: 0.25,
      wastePct: 5,
      machineMinutes: 2,
      machineHourlyRate: 22,
      setupMinutes: 6,
      laborMinutes: 2,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Pet & dog tag price benchmarks (45% margin)",
    benchmarkIntro:
      "Compare single custom aluminum tags, thick stainless steel tags, and bulk rescue/vet clinic batches.",
    benchmarkScenarios: [
      {
        label: "Single anodized aluminum tag (1 unit)",
        note: "Name front + phone back · 6 min proof",
        overrides: { quantity: 1 },
      },
      {
        label: "Heavy stainless steel tag (1 unit)",
        note: "$2.20 blank · deeper fiber pass",
        overrides: { blankCost: 2.2, machineMinutes: 3.5, wastePct: 7 },
      },
      {
        label: "Multi-pet household (3 tags)",
        note: "Combined order · lower fixed fee hit",
        overrides: { quantity: 3, setupMinutes: 9 },
      },
      {
        label: "Shelter / rescue batch (50 tags)",
        note: "Same logo front · fast jig run",
        overrides: {
          blankCost: 0.55,
          packagingCost: 0.15,
          extrasCost: 0.15,
          machineMinutes: 1,
          setupMinutes: 15,
          laborMinutes: 0.75,
          quantity: 50,
        },
      },
    ],
    workedExample: {
      heading: "Double-sided orders are really two alignments",
      body: "Even a 15-second fiber mark requires reading the buyer's phone number carefully, flipping the tag in a jig, checking centering, attaching the split ring, and slipping it on a card—about 6–8 minutes total per single customer order.",
    },
    pitfalls: [
      {
        title: "Forgetting typo replacement risk",
        detail:
          "Misreading a digit in a pet owner's phone number forces a free remake and extra postage. Keep a 5%–7% buffer for remakes.",
      },
      {
        title: "Pricing single-side and double-side the same",
        detail:
          "Back-side contact info doubles alignment and verification labor—charge a $3–$6 add-on or use separate time inputs.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for a custom engraved dog tag?",
        a: "Most online shops price personalized pet tags between $12 and $22 for aluminum/brass and $18 to $30+ for deep-engraved solid stainless steel.",
      },
      {
        q: "Can a diode laser engrave dog tags?",
        a: "Yes on colored anodized aluminum (it vaporizes the color to show crisp white/silver text). Bare stainless steel and brass require a fiber/MOPA laser or marking spray.",
      },
      {
        q: "Should I charge more for double-sided engraving?",
        a: "Yes—flipping the jig, centering the phone number, and running a second pass takes more effort. Typical shops charge $3–$6 extra.",
      },
      {
        q: "How do shops make profit on cheap pet tags at craft fairs?",
        a: "At craft fairs there is no Etsy $0.45 fixed fee or shipping mailer—plus buyers often buy matching tags for multiple pets right at the booth.",
      },
      {
        q: "Do stainless steel silencers and heavy rings affect cost?",
        a: "Yes—add silicone tag silencers, heavy-duty split rings, and presentation cards directly in Extras Cost ($0.20–$0.90/tag).",
      },
      {
        q: "How much should I quote for military or event bulk dog tags?",
        a: "On 50+ identical-logo runs invoiced directly, unit costs drop steeply once fixture setup spreads across the batch—typically $2.50–$5.00 each.",
      },
    ],
    relatedSlugs: [
      "engraved-keychain-pricing-calculator",
      "bulk-laser-quote-calculator",
      "laser-engraving-pricing-calculator",
      "craft-fair-pricing-calculator",
    ],
  },
  {
    slug: "wedding-favor-engraving-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Wedding Favors",
    name: "How Much Should You Charge for Engraved Wedding Favors?",
    title: "Wedding Favor Engraving Price Calculator (Bulk Orders)",
    description:
      "Quote 25, 50, 100, or 150 engraved wedding favors—coasters, bottle openers, luggage tags, or place cards—with proofing, ribbons, and deposit protection.",
    intro:
      "Wedding orders look huge on paper, but 100 favors with unique guest names, ribbon bows, and bride-and-groom revisions behave completely differently from a single-logo corporate run. Model exact unit pricing first.",
    quickAnswerLead:
      "On 50 identical wedding favors ($1.80 blank, 2 min run, 25 min proof/setup, ribbon + bag), direct invoicing protects profit while beating single-item pricing. At a 40% margin per favor:",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Wedding Favors",
      machinePreset: "co2",
      blankCost: 1.8,
      packagingCost: 0.45,
      extrasCost: 0.25,
      wastePct: 6,
      machineMinutes: 2,
      machineHourlyRate: 18,
      setupMinutes: 25,
      laborMinutes: 1.5,
      laborHourlyRate: 28,
      quantity: 50,
      channel: "direct",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Wedding favor price benchmarks by guest count (40% margin)",
    benchmarkIntro:
      "See how identical monograms vs. personalized individual guest names change unit pricing across typical wedding sizes.",
    benchmarkScenarios: [
      {
        label: "Intimate wedding — same logo (25 units)",
        note: "1 min setup/unit · standard ribbon/bag",
        overrides: { quantity: 25 },
      },
      {
        label: "Standard wedding — same logo (50 units)",
        note: "0.5 min setup/unit · direct invoice",
        overrides: { quantity: 50 },
      },
      {
        label: "Personalized guest names (50 units)",
        note: "Variable data adds 20 min prep + extra QA",
        overrides: { quantity: 50, setupMinutes: 45, laborMinutes: 2.25 },
      },
      {
        label: "Large reception — same logo (120 units)",
        note: "High-speed jig batch",
        overrides: {
          quantity: 120,
          blankCost: 1.5,
          setupMinutes: 30,
          laborMinutes: 1.25,
        },
      },
    ],
    workedExample: {
      heading: "Identical monogram vs. individual guest names",
      body: "Switching from one shared wedding date to 50 individual guest names means verifying spelling 50 times, merging CSV files, keeping finished pieces in order, and handling last-minute RSVP additions. Always bill extra setup and labor minutes for variable names.",
    },
    pitfalls: [
      {
        title: "Not charging for rush RSVP add-ons",
        detail:
          "Couples routinely ask for 12 extra pieces the week of the wedding. Quote add-on runs as a fresh setup or rush minimum so one tiny reprint doesn't ruin your schedule.",
      },
      {
        title: "Forgetting organza bags, twine, and thank-you cards",
        detail:
          "Ribbon tying and bagging 100 favors adds 60–90 minutes of hands-on labor—enter both supply cost and wrapping time.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for 100 engraved wedding favors?",
        a: "Simple identical favors (wood magnets, cork/slate coasters, bottle openers) typically quote between $3.50 and $7.50 each direct—more for heavier blanks, gift boxes, or unique guest names.",
      },
      {
        q: "Should I charge more for individual guest names on favors?",
        a: "Yes—add $0.75 to $2.00+ per piece (or 20–40 extra minutes of Setup Time) for spreadsheet cleanup, spelling verification, and layout proofing.",
      },
      {
        q: "How much deposit should I take on custom wedding orders?",
        a: "Take 50% non-refundable upfront upon proof approval, before purchasing blanks—with final balance due before shipment or pickup.",
      },
      {
        q: "How many extra blanks should I order for a 100-guest wedding?",
        a: "Always order 8%–10% extra blanks so knots, crooked burns, or last-minute guest additions never leave you waiting on shipping.",
      },
      {
        q: "Should I include a digital proof limit?",
        a: "Yes—include 1–2 proof revisions in Setup Time and bill $15–$25 per additional redesign so endless font tweaks don't erase profit.",
      },
      {
        q: "Is it better to quote wedding planners direct or through Etsy?",
        a: "Direct invoicing avoids Etsy's 9.5%+ fees and lets you offer clean bulk discounts with formal PDF quotes and milestone deposits.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "slate-coaster-calculator",
      "acrylic-sign-pricing-calculator",
      "engraved-keychain-pricing-calculator",
    ],
  },
  {
    slug: "cosplay-prop-3d-print-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Cosplay Props",
    name: "How Much Should You Charge for 3D Printed Cosplay Props?",
    title: "3D Printed Cosplay Prop & Helmet Price Calculator",
    description:
      "Helmets and armor eat spools, days of print time, and hours of sanding and primer. Calculate real raw vs. finished cosplay prop prices and Etsy fees.",
    intro:
      "Cosplay commissions are notorious for burning out makers—not from printing, but from 6+ hours of gluing seams, spot putty, filler primer, wet sanding, and paint. Price raw prints and finished props accurately.",
    quickAnswerLead:
      "A single raw multi-plate helmet (~950g PLA, 26 hrs print, $22 spool, 12% fail risk) costs far more than one $22 spool once machine time, gluing, and shipping box are counted. At 45% margin:",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Printed Cosplay Helmet (Raw)",
      machinePreset: "fdm",
      filamentGrams: 950,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 22,
      packagingCost: 7.5,
      extrasCost: 3.5,
      wastePct: 12,
      machineMinutes: 1560,
      machineHourlyRate: 1.5,
      setupMinutes: 45,
      laborMinutes: 60,
      laborHourlyRate: 30,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Cosplay prop prices: raw kit vs. fully painted (45% margin)",
    benchmarkIntro:
      "See how much sanding, priming, electronics, and paint labor transform the real selling price of a helmet or prop sword.",
    benchmarkScenarios: [
      {
        label: "Prop dagger / blaster (320g · 9 hrs)",
        note: "Raw kit · light seam prep",
        overrides: {
          filamentGrams: 320,
          packagingCost: 3.5,
          extrasCost: 1.5,
          machineMinutes: 540,
          setupMinutes: 25,
          laborMinutes: 25,
        },
      },
      {
        label: "Full helmet — raw print kit (950g)",
        note: "26 hrs print · supports removed only",
        overrides: {},
      },
      {
        label: "Full helmet — sanded & primed",
        note: "+filler, sandpaper & 4 hrs hand work",
        overrides: {
          extrasCost: 16,
          laborMinutes: 240,
        },
      },
      {
        label: "Full helmet — painted & visored",
        note: "+paint, visor, foam pads & 8 hrs labor",
        overrides: {
          extrasCost: 38,
          laborMinutes: 480,
          laborHourlyRate: 35,
        },
      },
    ],
    workedExample: {
      heading: "Why raw cosplay kits often beat finished commissions",
      body: "On a raw helmet kit, your printer does the 26-hour work while you only spend ~1.75 hours slicing, removing supports, and packing. Adding full sanding, priming, and painting turns the job into a 9-hour skilled labor project—requiring $400–$800+ retail pricing to stay profitable.",
    },
    pitfalls: [
      {
        title: "Charging raw-kit prices for Bondo and sanding",
        detail:
          "Putty, filler primer, sandpaper grits, clear coat, and hours of wet sanding dominate finished prop costs. Never throw finishing in free.",
      },
      {
        title: "Underestimating oversized shipping boxes",
        detail:
          "A wearable helmet needs an 18×18×18 box with bubble wrap/foam—and dimensional weight shipping raises marketplace percentage fees sharply.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for a raw 3D printed cosplay helmet?",
        a: "Raw helmet kits (supports removed, unassembled or rough-joined) commonly sell for $120 to $250+ depending on weight, print hours, and custom scaling.",
      },
      {
        q: "How much for a fully sanded, painted cosplay helmet?",
        a: "Once you add 6–12+ hours of filling, sanding, priming, airbrushing, visor tinting, and interior padding, finished helmets typically sell for $350 to $850+.",
      },
      {
        q: "Should I include a failure buffer above 10% for multi-plate helmets?",
        a: "Yes—long 18–30 hour plates carry higher warp, power-loss, and seam-shift risk. Budget 10%–15% waste on tall armor pieces.",
      },
      {
        q: "How do I charge for custom head-sizing or STL repairs?",
        a: "Add measuring/scaling/Meshmixer slicing time directly into Setup Minutes—or charge a $25–$50 sizing/prep fee upfront.",
      },
      {
        q: "Does resin or FDM make more sense for cosplay props?",
        a: "FDM is far stronger and cheaper for full helmets and armor; resin works best for small high-detail buckles, emblems, and visor trims.",
      },
      {
        q: "Should cosplay commissions require a deposit?",
        a: "Always—collect at least 50% upfront (or payment in full for custom sizing) since oversized helmets cannot easily be resold if a buyer ghosts.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "resin-print-cost-calculator",
      "filament-cost-calculator",
      "3d-printed-planter-calculator",
    ],
  },
  {
    slug: "3d-printed-planter-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "3D Printed Planters",
    name: "How Much Should You Charge for 3D Printed Planters?",
    title: "3D Printed Planter & Vase Price Calculator (PLA/PETG)",
    description:
      "Calculate true prices for matte PLA and PETG planters, vases, and drainage trays—including waterproof sealing, long print hours, bulky boxes, and Etsy fees.",
    intro:
      "Modern ribbed planters and geometric vases sell well—but thick watertight walls eat 200g–400g of filament, tie up a printer for 6–12 hours, and require bulky boxes that bump shipping costs.",
    quickAnswerLead:
      "One medium watertight planter (220g matte PLA, 7.5 hrs print, sealant, sturdy box) uses ~$5.72 in filament—yet machine hold, packing, fail risk, and fees push real Etsy price much higher. At 45% margin:",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Printed Ribbed Planter",
      machinePreset: "fdm",
      filamentGrams: 220,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 26,
      packagingCost: 2.25,
      extrasCost: 0.75,
      wastePct: 8,
      machineMinutes: 450,
      machineHourlyRate: 1.5,
      setupMinutes: 12,
      laborMinutes: 6,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "3D printed planter prices by pot size (45% margin)",
    benchmarkIntro:
      "Calculated from $26/kg matte PLA or marble PETG with drainage tray, box, and failure buffer.",
    benchmarkScenarios: [
      {
        label: "Mini succulent pot (85g · 3 hrs)",
        note: "3-inch desk planter · light box",
        overrides: {
          filamentGrams: 85,
          machineMinutes: 180,
          packagingCost: 1.1,
          extrasCost: 0.25,
        },
      },
      {
        label: "Medium 5–6 in planter (220g · 7.5 hrs)",
        note: "Matte PLA · sealed · drip tray",
        overrides: {},
      },
      {
        label: "Large 8 in statement pot (460g · 14 hrs)",
        note: "Heavy walls · oversized mailer",
        overrides: {
          filamentGrams: 460,
          machineMinutes: 840,
          packagingCost: 4.0,
          extrasCost: 1.5,
          wastePct: 10,
        },
      },
      {
        label: "3-pot matching gift set (3× mini)",
        note: "Same color · combined plate & box",
        overrides: {
          filamentGrams: 85,
          machineMinutes: 180,
          packagingCost: 0.85,
          extrasCost: 0.25,
          quantity: 3,
        },
      },
    ],
    workedExample: {
      heading: "Matte & marble filaments plus waterproofing add up",
      body: "Standard glossy PLA runs $18–$22/kg, but aesthetic matte, terracotta, and marble filaments run $25–$32/kg. Adding clear acrylic/epoxy sealer so water doesn't seep through layer lines adds both consumable cost and drying minutes.",
    },
    pitfalls: [
      {
        title: "Forgetting drainage trays & drip saucers",
        detail:
          "If a listing includes a matching saucer, always add the saucer's filament grams and extra print minutes into the total.",
      },
      {
        title: "Ignoring Etsy fees on heavy shipping boxes",
        detail:
          "Planters ship in large boxes ($7–$14 postage). Enter buyer-paid shipping in the calculator so Etsy's 9.5%+ fee on postage doesn't shrink your profit.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for a 3D printed planter?",
        a: "Small 3-inch desk pots commonly sell for $15–$26, medium 5–6 inch planters for $32–$55, and large 8-inch statement pots for $65–$110+ depending on material and waterproofing.",
      },
      {
        q: "Are 3D printed planters waterproof without sealing?",
        a: "Not reliably with standard settings—micro-gaps between layers can weep water onto wood furniture. Either print extra perimeters/higher flow or coat interiors with clear silicone/epoxy sealant.",
      },
      {
        q: "Is PLA or PETG better for outdoor planters?",
        a: "PETG or ASA handles sun, heat, and moisture much better than PLA, which can soften on hot sunny patios. Price outdoor PETG/ASA slightly higher to match spool cost and warping risk.",
      },
      {
        q: "Does vase mode save enough time to lower prices?",
        a: "Vase mode speeds up decorative dried-flower vases dramatically, though thin single walls are fragile for heavy soil. Adjust Machine Minutes and Filament Grams to match your exact slicer estimate.",
      },
      {
        q: "Can I sell planter sets to boost Etsy margins?",
        a: "Yes—grouping 2–3 matching mini pots shares one listing renewal, one box, and one setup pass while increasing average order value.",
      },
      {
        q: "Do I need a commercial license to sell downloaded planter STLs?",
        a: "Yes—never sell prints from non-commercial STL licenses. Include any monthly Patreon/Thangs membership cost in your shop overhead or Machine Rate.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "filament-cost-calculator",
      "craft-fair-pricing-calculator",
      "shopify-vs-etsy-pricing-calculator",
    ],
  },
  {
    slug: "3d-printed-keychain-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "3D Print Keychains",
    name: "How Much Should You Charge for 3D Printed Keychains?",
    title: "3D Printed Keychain Cost Calculator (AMS & Bulk Tiers)",
    description:
      "Stop giving away 3D printed keychains and bag tags. Calculate exact single-color, multi-color AMS plate math, keyring hardware, craft-fair vs. Etsy prices.",
    intro:
      "3D printed keychains, flexi animals, and bag tags are classic craft-fair sellers—yet printing one multi-color copy can waste more plastic in purge than the keychain itself. Always price by plate batch and hardware.",
    quickAnswerLead:
      "For a 12g custom keychain (4g shared AMS purge, jump ring + clasp, 18 min/unit print, 6 min setup), single Etsy sales fight heavy fixed fees—while full-plate batches shine. At 45% margin:",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Printed Keychain / Bag Tag",
      machinePreset: "fdm_multicolor",
      filamentGrams: 12,
      purgeGrams: 4,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 0.3,
      extrasCost: 0.35,
      wastePct: 6,
      machineMinutes: 18,
      machineHourlyRate: 2.25,
      setupMinutes: 6,
      laborMinutes: 1.5,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "3D printed keychain prices: single vs. full plate (45% margin)",
    benchmarkIntro:
      "See the dramatic cost drop between a one-off custom name tag and printing 12–50 identical tags on shared AMS plates.",
    benchmarkScenarios: [
      {
        label: "Single custom name tag (1 unit)",
        note: "12g + 4g purge · Etsy checkout fees",
        overrides: { quantity: 1 },
      },
      {
        label: "Small 4-color flexi keychain (1 unit)",
        note: "16g model + 45g solo purge waste!",
        overrides: {
          filamentGrams: 16,
          purgeGrams: 45,
          machineMinutes: 75,
          quantity: 1,
        },
      },
      {
        label: "Full plate — 12 identical tags",
        note: "Shared purge & setup across 12 copies",
        overrides: {
          purgeGrams: 4,
          machineMinutes: 15,
          setupMinutes: 10,
          laborMinutes: 1.25,
          quantity: 12,
        },
      },
      {
        label: "School / club batch (50 tags)",
        note: "Shared setup · bulk jump rings",
        overrides: {
          purgeGrams: 2,
          machineMinutes: 12,
          setupMinutes: 15,
          laborMinutes: 1,
          packagingCost: 0.15,
          extrasCost: 0.25,
          quantity: 50,
        },
      },
    ],
    workedExample: {
      heading: "Never price a solo multi-color keychain like a batch plate",
      body: "Printing one 16g four-color articulated keychain can flush 45g+ into the poop chute—nearly 4× the plastic weight. Printing 12 copies on one plate shares those exact color swaps across all 12 units.",
    },
    pitfalls: [
      {
        title: "Leaving jump rings, chains, and cards out",
        detail:
          "Keyrings, tassels, jump rings, and printed backing cards add $0.25–$0.75 per item—huge relative to a $5–$8 sale price.",
      },
      {
        title: "Ignoring flexi joint cleanup & QC",
        detail:
          "Breaking loose sticky articulated joints and snapping on split rings takes real time when assembling 50+ units for a market.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for 3D printed keychains at craft fairs?",
        a: "Single-color mini keychains typically sell for $4–$8 at markets, while detailed multi-color articulated keychains sell for $8–$15—with higher profit thanks to zero shipping boxes.",
      },
      {
        q: "How much should I charge for personalized name keychains on Etsy?",
        a: "One-off custom names carry design prep plus Etsy fixed fees, so most sellers charge $10–$18 (or sell 3-packs/team sets) to avoid losing money.",
      },
      {
        q: "Should I divide AMS purge waste by the number of keychains on the plate?",
        a: "Yes! Divide total Flushed + Prime Tower grams by the number of copies on the plate when entering Purge Waste Grams per unit.",
      },
      {
        q: "What filament is best for durable bag tags and keychains?",
        a: "PETG and PLA+ survive backpacks, hot cars, and key drops better than brittle silk PLA. Factor slightly higher spool cost into Spool Price.",
      },
      {
        q: "How many keychains fit on a typical 256×256 build plate?",
        a: "Usually 12 to 25 standard tags depending on shape—batching maximizes both filament efficiency and overnight machine throughput.",
      },
      {
        q: "Is selling 2-packs or 5-packs better on Etsy?",
        a: "Yes—multi-packs dramatically shrink the percentage hit from Etsy's $0.25 order fee and mailer packaging.",
      },
    ],
    relatedSlugs: [
      "multicolor-ams-cost-calculator",
      "3d-print-batch-quote-calculator",
      "craft-fair-pricing-calculator",
      "engraved-keychain-pricing-calculator",
    ],
  },
  {
    slug: "craft-fair-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Markets",
    shortTitle: "Craft Fair Pricing",
    name: "How Should You Price Items for Craft Fairs & Markets?",
    title: "Craft Fair Pricing Calculator (Square Fees & Booth Profit)",
    description:
      "Selling at a weekend craft fair or farmers market? Price laser and 3D printed items with Square 2.6% + $0.10 fees, zero shipping boxes, and booth profit math.",
    intro:
      "In-person markets cut out Etsy's 9.5% fees and heavy shipping mailers—but table fees, canopies, and standing for 8 hours are real costs. Find your exact booth price floor so you leave every market profitable.",
    quickAnswerLead:
      "Because Craft Fair card fees (Square: 2.6% + $0.10) are far lower than Etsy's 9.5%+ fees and need no shipping boxes, you can keep the exact same 45% margin at a noticeably sharper price:",
    defaults: {
      mode: "laser",
      jobTitle: "Craft Fair Booth Item",
      machinePreset: "co2",
      blankCost: 4.5,
      packagingCost: 0.25,
      extrasCost: 0.35,
      wastePct: 7,
      machineMinutes: 6,
      machineHourlyRate: 18,
      setupMinutes: 10,
      laborMinutes: 4,
      laborHourlyRate: 25,
      quantity: 10,
      channel: "craft_fair",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Craft fair price vs. Etsy price (same 45% net margin)",
    benchmarkIntro:
      "Auto-calculated comparison using Square 2.6% + $0.10 vs. Etsy US fees on typical small-batch market stock.",
    benchmarkScenarios: [
      {
        label: "Batch of 10 laser gift items",
        note: "$4.50 blank · paper bag only · 10 min setup",
        overrides: { quantity: 10 },
      },
      {
        label: "Engraved tumbler batch (6 cups)",
        note: "$9.50 blank · 14 min rotary · 10% waste",
        overrides: {
          blankCost: 9.5,
          packagingCost: 0.35,
          machineMinutes: 14,
          setupMinutes: 15,
          laborMinutes: 7,
          wastePct: 10,
          quantity: 6,
        },
      },
      {
        label: "3D printed desk fidget (15 units)",
        note: "45g PLA · 90 min print · no mailer",
        overrides: {
          mode: "3d",
          printProcess: "fdm",
          filamentGrams: 45,
          purgeGrams: 0,
          spoolGrams: 1000,
          spoolPrice: 22,
          packagingCost: 0.15,
          extrasCost: 0,
          machineMinutes: 90,
          machineHourlyRate: 1.5,
          setupMinutes: 10,
          laborMinutes: 3,
          quantity: 15,
        },
      },
      {
        label: "3D printed keychain batch (25 units)",
        note: "12g + 4g shared purge · jump ring",
        overrides: {
          mode: "3d",
          printProcess: "fdm",
          filamentGrams: 12,
          purgeGrams: 4,
          spoolGrams: 1000,
          spoolPrice: 24,
          packagingCost: 0.1,
          extrasCost: 0.35,
          machineMinutes: 15,
          machineHourlyRate: 2.25,
          setupMinutes: 10,
          laborMinutes: 1.25,
          quantity: 25,
        },
      },
    ],
    workedExample: {
      heading: "Don't forget your table fee break-even",
      body: "If a Saturday booth costs $120 and your average item yields $12 net profit, you must sell 10 items just to cover the table before paying yourself for the day. Always calculate how many units clear booth rent first.",
    },
    pitfalls: [
      {
        title: "Undercutting your own online store too deeply",
        detail:
          "Keeping booth prices 10%–15% under Etsy feels fair for buyers picking up in person—without training repeat customers to expect clearance pricing.",
      },
      {
        title: "Ignoring booth bags, tissue, and card-reader fees",
        detail:
          "Kraft bags, display stands, Square 2.6% + $0.10 fees, and gas still belong in your market pricing math.",
      },
    ],
    faqs: [
      {
        q: "Should craft fair prices be lower than Etsy prices?",
        a: "Usually yes by roughly 10%–15%—or keep the same rounded sticker price and enjoy higher net profit in person to help pay back your booth fee and travel time.",
      },
      {
        q: "How do I cover a $100–$250 craft fair booth fee?",
        a: "Divide your booth fee by your average net profit per item to find your break-even unit count, and aim to bring at least 5×–8× that value in inventory.",
      },
      {
        q: "What card processing fee does Square charge at craft fairs?",
        a: "Standard US Square in-person tap/chip processing is 2.6% + $0.10 per transaction—already pre-selected on this page.",
      },
      {
        q: "Should I price booth items in whole dollars?",
        a: "Yes—clean whole-dollar prices ($10, $15, $25, $35) speed up cash change and look sharper on tabletop signs than $14.73.",
      },
      {
        q: "How can I raise average order value at a weekend market?",
        a: "Offer simple bundles like '1 for $8, 3 for $20'—just verify with this calculator that the bundle still meets your target margin.",
      },
      {
        q: "How do I handle custom orders taken at a booth?",
        a: "Take payment upfront using your phone, confirm spelling in writing, and add shipping if the buyer isn't picking up locally.",
      },
    ],
    relatedSlugs: [
      "shopify-vs-etsy-pricing-calculator",
      "etsy-fee-calculator",
      "slate-coaster-calculator",
      "3d-printed-keychain-calculator",
    ],
  },
  {
    slug: "shopify-vs-etsy-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Markets",
    shortTitle: "Shopify vs. Etsy",
    name: "Shopify vs. Etsy: How Much More Do You Keep Per Sale?",
    title: "Shopify vs Etsy Pricing Calculator (Profit Comparison)",
    description:
      "Compare exact Shopify (2.9% + $0.30) vs. Etsy (9.5%+ & Offsite Ads) pricing side by side so you keep the exact same net profit on every laser or 3D printed item.",
    intro:
      "Moving repeat buyers from Etsy to your own Shopify store saves ~6.6% on every order (and up to ~21.6% compared to Offsite Ads). Compare exact required selling prices side by side before launching your store.",
    quickAnswerLead:
      "With Shopify Payments (2.9% + $0.30) vs. Etsy US (6.5% + 3% + $0.25 + $0.20/unit listing), every order keeps significantly more—or lets you price lower at the exact same 45% margin:",
    defaults: {
      mode: "laser",
      jobTitle: "Online Store Product",
      machinePreset: "co2",
      blankCost: 8.5,
      packagingCost: 1.5,
      extrasCost: 0.45,
      wastePct: 8,
      machineMinutes: 12,
      machineHourlyRate: 18,
      setupMinutes: 10,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "shopify",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Shopify vs. Etsy selling prices (45% net margin)",
    benchmarkIntro:
      "Exact modeled quotes showing how channel fees change the listing price needed to keep the same dollar profit.",
    benchmarkScenarios: [
      {
        label: "Single engraved gift ($8.50 blank)",
        note: "12 min CO₂ · 10 min setup · mailer",
        overrides: { quantity: 1 },
      },
      {
        label: "Walnut cutting board ($18 blank)",
        note: "18 min CO₂ · 25 min setup · oil",
        overrides: {
          blankCost: 18,
          packagingCost: 2.25,
          extrasCost: 0.75,
          machineMinutes: 18,
          setupMinutes: 25,
          laborMinutes: 10,
        },
      },
      {
        label: "Single-color FDM print (85g)",
        note: "3.5 hrs · $22/kg PLA · box",
        overrides: {
          mode: "3d",
          printProcess: "fdm",
          filamentGrams: 85,
          purgeGrams: 0,
          spoolGrams: 1000,
          spoolPrice: 22,
          packagingCost: 0.9,
          extrasCost: 0.25,
          machineMinutes: 210,
          machineHourlyRate: 1.5,
          setupMinutes: 12,
          laborMinutes: 6,
          laborHourlyRate: 25,
        },
      },
      {
        label: "Multi-color AMS print (65g + 115g purge)",
        note: "7 hrs · $24/kg PLA · 10% fail buffer",
        overrides: {
          mode: "3d",
          printProcess: "fdm",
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
        },
      },
    ],
    workedExample: {
      heading: "Don't forget Shopify's fixed monthly cost",
      body: "Shopify saves ~6.6% per transaction over Etsy, plus skips the $0.20/unit listing renewal—but you pay a monthly store plan (~$39/mo Basic) and must bring your own traffic via Instagram, TikTok, email, or SEO. Once you pass ~$600–$800/mo in direct repeat sales, fee savings cover the plan.",
    },
    pitfalls: [
      {
        title: "Comparing Etsy traffic to Shopify assuming $0 marketing",
        detail:
          "Etsy fees buy built-in buyer intent. On Shopify you keep more per order, but should budget time or ad spend to drive your own visitors.",
      },
      {
        title: "Using different margins for repeat wholesale buyers",
        detail:
          "Send corporate and repeat buyers to your Shopify store or direct invoice instead of Etsy to avoid giving away 9.5%–24.5% unnecessarily.",
      },
    ],
    faqs: [
      {
        q: "How much cheaper are Shopify fees compared to Etsy?",
        a: "Standard Shopify Payments (2.9% + $0.30) saves ~6.6% per sale plus the $0.20/unit Etsy listing renewal—or saves ~18.6%–21.6% compared to Etsy Offsite Ads orders.",
      },
      {
        q: "When does Shopify become worth paying monthly over Etsy?",
        a: "If you generate roughly $600–$800+ per month from your own audience (social media, email list, craft fairs, repeat business clients), fee savings typically cover Shopify's monthly subscription.",
      },
      {
        q: "Should I list lower prices on Shopify than Etsy?",
        a: "Yes, many shops price 8%–12% lower on their own website—or keep prices identical and include free shipping or extra profit margin.",
      },
      {
        q: "Does Shopify charge fees on shipping?",
        a: "Payment processing (2.9%) applies to the total amount charged to the card, including shipping—just like Etsy processing.",
      },
      {
        q: "Can I use Etsy and Shopify together?",
        a: "Yes—many makers use Etsy to acquire first-time search buyers, then include a thank-you insert card directing repeat custom orders to their own website.",
      },
      {
        q: "What if a customer pays via PayPal or Shop Pay Installments?",
        a: "Use the Override channel fees option inside the calculator to enter higher processing percentages if an alternate payment gateway takes 3.49%+.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "craft-fair-pricing-calculator",
      "bulk-laser-quote-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
];

export const CALCULATOR_PAGES = [
  ...BASE_CALCULATOR_PAGES,
  ...BATCH2_CALCULATOR_PAGES,
  ...BATCH3_CALCULATOR_PAGES,
  ...BATCH4_CALCULATOR_PAGES,
];

export { MACHINE_PAGES };

export const ALL_DYNAMIC_PAGES = [...CALCULATOR_PAGES, ...MACHINE_PAGES];

export function getPageBySlug(slug) {
  return ALL_DYNAMIC_PAGES.find((p) => p.slug === slug) || null;
}

export function getAllCalculatorSlugs() {
  return ALL_DYNAMIC_PAGES.map((p) => p.slug);
}

export function getPagesByCategory(category) {
  return ALL_DYNAMIC_PAGES.filter((p) => p.category === category);
}
