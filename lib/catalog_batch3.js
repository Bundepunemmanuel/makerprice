export const BATCH3_CALCULATOR_PAGES = [
  {
    slug: "zippo-lighter-engraving-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Zippo & Metal Lighters",
    name: "Laser Engraved Zippo & Metal Lighter Price Calculator",
    title: "Laser Engraved Zippo & Metal Lighter Price Calculator",
    description:
      "Quote engraved brass, matte, and chrome lighters with jig alignment, fiber/galvo or Cermark spray costs, dual-side flip time, and Etsy or gift-shop margins.",
    intro:
      "Model single custom and batch engraved metal lighters across fiber, MOPA, dual-IR galvo, and CO₂ marking-spray workflows—including gift boxes, fluid-safe shipping inserts, and dual-side engraving.",
    quickAnswerLead:
      "Modeled benchmark for a matte or brushed metal lighter ($12.50 blank, dual-side jig setup, 3 min galvo run at $24/hr, 42% target margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Laser Engraved Metal Lighter",
      machinePreset: "fiber",
      blankCost: 12.5,
      packagingCost: 1.15,
      extrasCost: 0.25,
      wastePct: 6,
      machineMinutes: 3,
      machineHourlyRate: 24,
      setupMinutes: 12,
      laborMinutes: 4,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 42,
    },
    benchmarkHeading: "Engraved lighter quotes by finish & batch tier",
    benchmarkIntro:
      "Auto-calculated across matte painted blanks, bare brass deep-engrave runs, and groomsmen gift batches.",
    benchmarkScenarios: [
      {
        label: "Single-side matte black lighter (1 unit)",
        note: "$12.50 blank · 3 min galvo · gift sleeve",
        overrides: { quantity: 1 },
      },
      {
        label: "Deep-engraved bare brass 2-sided lighter",
        note: "$18.00 armor brass · 14 min fiber multi-pass",
        overrides: {
          blankCost: 18.0,
          machineMinutes: 14,
          laborMinutes: 6,
          setupMinutes: 15,
        },
      },
      {
        label: "CO₂ + Cermark spray chrome lighter",
        note: "$0.95 spray coating + acetone wipe",
        overrides: {
          machinePreset: "co2",
          machineHourlyRate: 18,
          machineMinutes: 6,
          extrasCost: 0.95,
          laborMinutes: 7,
        },
      },
      {
        label: "Groomsmen party set (6 identical lighters)",
        note: "Shared logo jig · amortized setup",
        overrides: { quantity: 6, setupMinutes: 16, laborMinutes: 3 },
      },
    ],
    workedExample: {
      heading: "Bare brass deep relief vs. matte-coated ablation",
      body: "Matte black powder-coated lighters ablate cleanly in 90–180 seconds on an IR or diode laser. Bare brushed brass takes 10–18 minutes of multi-pass fiber hatch plus cleanup passes—changing machine time from ~$1.20 to nearly $6.00 before margin.",
    },
    pitfalls: [
      {
        title: "Leaving hinged-lid alignment jigs and red-dot checks unpriced",
        detail:
          "Because lighter lids pivot slightly on the hinge pin, framing front and lid artwork separately adds 4–6 minutes of careful setup per custom order.",
      },
      {
        title: "Forgetting Cermark or Brilliance laser spray on CO₂ chrome blanks",
        detail:
          "A $65–$85 aerosol can covers roughly 60–90 lighters—add $0.80–$1.10 in Extras Cost plus wet-rag cleanup minutes whenever marking stainless or chrome with a CO₂.",
      },
    ],
    faqs: [
      {
        q: "How much do custom laser engraved Zippo lighters sell for?",
        a: "Single-side custom engraved genuine Zippo lighters typically retail between $36 and $55 on Etsy, while deep-engraved 3D relief brass armor editions often command $65–$95+.",
      },
      {
        q: "Can a 20W diode laser engrave genuine chrome or brass lighters?",
        a: "A 20W diode cleanly strips matte painted Zippos to expose brass underneath, and permanently marks bare stainless/chrome using laser marking spray—but requires a fiber or IR laser for deep bare-brass relief.",
      },
      {
        q: "What waste percentage is safe for genuine metal lighter blanks?",
        a: "Keep 5%–8% waste buffer for alignment slips on curved bevel edges or paint flaking near the hinge.",
      },
      {
        q: "Should I remove the flint wheel or insert before engraving?",
        a: "Always slide the cotton/flint insert out before lasering and lay the shell flat in a custom cradle jig—add 1–2 minutes of handling into Labor Minutes.",
      },
      {
        q: "How do I quote bulk groomsmen or biker club orders?",
        a: "Raise Quantity to 6–25 and test Direct / Invoice pricing to offer a clean multi-unit discount while protecting your full hourly wage.",
      },
      {
        q: "Are brand-new lighters allowed to ship via standard USPS Ground?",
        a: "Unfueled dry lighters without fluid inside can ship standard parcel—verify carrier rules and include bubble mailers inside Packaging Cost.",
      },
    ],
    relatedSlugs: [
      "xtool-f1-ultra-galvo-rate-calculator",
      "fiber-mopa-laser-rate-calculator",
      "metal-business-card-pricing-calculator",
      "wedding-favor-engraving-calculator",
    ],
  },
  {
    slug: "acrylic-cake-topper-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Acrylic Cake Toppers",
    name: "Laser Cut Acrylic Cake Topper & Event Sign Calculator",
    title: "Laser Cut Acrylic Cake Topper Pricing Calculator",
    description:
      "Calculate wedding and birthday acrylic cake topper pricing with mirrored/glitter sheet costs, fragile-stem breakage buffers, weeding labor, and rigid mailers.",
    intro:
      "Price mirrored gold, frosted, and cast glitter acrylic cake toppers from sheet offcut yield, protective-film weeding, custom cursive script setup, and stiff cardboard packaging.",
    quickAnswerLead:
      "Modeled benchmark for a 6-inch mirrored gold acrylic cake topper ($2.60 sheet yield, 5 min CO₂ cut, 12% snap buffer, 14 min weeding & design, 45% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Acrylic Wedding Cake Topper",
      machinePreset: "co2",
      blankCost: 2.6,
      packagingCost: 1.45,
      extrasCost: 0.3,
      wastePct: 12,
      machineMinutes: 5,
      machineHourlyRate: 18,
      setupMinutes: 14,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Cake topper quotes by acrylic material & event tier",
    benchmarkIntro:
      "Live unit pricing comparing single custom script toppers against multi-layer painted wood/acrylic combos and bakery bulk packs.",
    benchmarkScenarios: [
      {
        label: "Single custom name topper (mirrored gold)",
        note: "1/8\" cast mirrored acrylic · rigid mailer",
        overrides: { quantity: 1 },
      },
      {
        label: "2-layer shaker / painted backing topper",
        note: "$4.80 layered acrylic · glue & glitter",
        overrides: {
          blankCost: 4.8,
          extrasCost: 0.75,
          machineMinutes: 8,
          laborMinutes: 10,
        },
      },
      {
        label: "Cupcake toppers (12-piece set)",
        note: "Small 2\" picks nested cleanly on offcuts",
        overrides: {
          blankCost: 0.45,
          packagingCost: 0.3,
          extrasCost: 0.1,
          machineMinutes: 1.2,
          laborMinutes: 1.5,
          setupMinutes: 12,
          quantity: 12,
        },
      },
      {
        label: "Bakery standard 'Happy Birthday' stock (25 units)",
        note: "Pre-saved vector · shared sheet nesting",
        overrides: {
          blankCost: 1.9,
          packagingCost: 0.45,
          setupMinutes: 8,
          laborMinutes: 2.5,
          quantity: 25,
        },
      },
    ],
    workedExample: {
      heading: "Thin cursive script breakage & rigid-mailer math",
      body: "A mirrored acrylic cake topper costs only $2.60 in plastic, yet joining delicate serif loops, peeling back-paper off narrow swirls, snapping 1 out of 10 thin stakes during weeding, and sandwiching it between two corrugated sheets adds over $11 in true labor, waste, and shipping armor.",
    },
    pitfalls: [
      {
        title: "Using standard 5% waste on narrow cake-pick stems",
        detail:
          "Delicate mirrored acrylic (often extruded or brittle gold-backed) snaps easily at stem junctions—10%–15% Waste Buffer keeps transit breakage covered.",
      },
      {
        title: "Under-sizing rigid corrugated sandwich packaging",
        detail:
          "A standard poly mailer snaps cake toppers in sorting machines; include double cardboard stiffeners or flat pizza-style boxes in Packaging Cost.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for a custom acrylic cake topper?",
        a: "Custom personalized script cake toppers typically retail between $22 and $36 on Etsy when factoring in custom cursive welding, mirrored cast sheet yield, and rigid protective packaging.",
      },
      {
        q: "Can a diode laser cut clear or white mirrored acrylic?",
        a: "Blue diode lasers pass straight through clear acrylic and struggle with white/pastel sheets—CO₂ lasers are standard for clean flame-polished edges on clear, frosted, and gold mirrored cast acrylic.",
      },
      {
        q: "Why does custom cursive lettering take 12–18 minutes of Setup?",
        a: "Welding disconnected dots on i's/j's, thickening hairlines so they don't snap, and sending buyer font proofs happen once per custom name.",
      },
      {
        q: "What thickness acrylic works best for 6-inch cake toppers?",
        a: "1/8-inch (3mm) cast acrylic balances rigid upright stakes with fast cut times and lower weight than 1/4-inch sheets.",
      },
      {
        q: "Should I leave protective masking film on mirrored acrylic during shipping?",
        a: "Keeping front clear protective film intact prevents scratches in transit, though you must peel laser-charred edge kerf carefully—account for weeding time inside Labor Minutes.",
      },
      {
        q: "How do I price wholesale stock toppers for local bakeries?",
        a: "Set Quantity to 25 and switch Channel to Direct / Invoice or Faire Wholesale to quote reusable generic phrases like 'Happy Birthday' or 'Congrats'.",
      },
    ],
    relatedSlugs: [
      "acrylic-sign-pricing-calculator",
      "wedding-favor-engraving-calculator",
      "engraved-ornament-pricing-calculator",
      "xtool-p2-s1-laser-rate-calculator",
    ],
  },
  {
    slug: "laser-cut-earrings-jewelry-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Laser Cut Earrings",
    name: "Laser Cut Wood & Acrylic Earrings Pricing Calculator",
    title: "Laser Cut Wood & Acrylic Earrings Pricing Calculator",
    description:
      "Calculate jewelry pair pricing for laser cut walnut, Baltic birch, and acrylic earrings—including ear wires, jump rings, display cards, and craft-fair packs.",
    intro:
      "Price lightweight laser-cut earrings and boutique jewelry pairs using tiny offcut sheet yield, hypoallergenic hardware costs, pliers assembly time, and display-card packaging.",
    quickAnswerLead:
      "Modeled benchmark for 1 pair of layered wood or acrylic earrings ($0.75 sheet material, $0.55 hooks & card, 4 min laser cut, 6 min assembly, 50% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Laser Cut Earrings (1 Pair)",
      machinePreset: "diode",
      blankCost: 0.75,
      packagingCost: 0.4,
      extrasCost: 0.55,
      wastePct: 7,
      machineMinutes: 4,
      machineHourlyRate: 8,
      setupMinutes: 6,
      laborMinutes: 6,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 50,
    },
    benchmarkHeading: "Earring pair quotes: singles, seasonal drops & boutique wholesale",
    benchmarkIntro:
      "Modeled at a 50% retail margin showing why jewelry assembly and display cards dominate material cost.",
    benchmarkScenarios: [
      {
        label: "Single engraved walnut/birch pair (1 pair)",
        note: "Offcut wood + sterling/stainless hooks",
        overrides: { quantity: 1 },
      },
      {
        label: "3-tier stacked leather & acrylic pair",
        note: "3 jump rings/side + leather backing",
        overrides: {
          blankCost: 1.45,
          extrasCost: 0.85,
          machineMinutes: 6,
          laborMinutes: 9,
        },
      },
      {
        label: "Craft fair 10-pair restock batch (Square)",
        note: "Nested offcuts · zero shipping box",
        overrides: {
          quantity: 10,
          packagingCost: 0.2,
          setupMinutes: 8,
          laborMinutes: 4.5,
          channel: "craft_fair",
        },
      },
      {
        label: "Boutique wholesale line sheet (24 pairs)",
        note: "Faire 15% reorder channel · carded & poly-bagged",
        overrides: {
          quantity: 24,
          setupMinutes: 12,
          laborMinutes: 4,
          channel: "faire",
          targetMarginPct: 40,
        },
      },
    ],
    workedExample: {
      heading: "Why pliers assembly beats wood cost 4-to-1",
      body: "Cutting two 2-inch earring drops from walnut or cast acrylic offcuts consumes under $0.75 of sheet stock. Opening 4 jump rings, attaching hypoallergenic fishhooks, slipping silicone backs on, and punching onto logo cards still takes 5–7 minutes per pair—making hands-on assembly your real cost driver.",
    },
    pitfalls: [
      {
        title: "Treating jewelry like free 'scrap wood' inventory",
        detail:
          "While earrings fit nicely between sign cuts, masking tape, edge sanding, and finishing sealer still take material budget and minutes per pair.",
      },
      {
        title: "Forgetting Etsy's $0.45 fixed fees on low-ticket jewelry",
        detail:
          "On a $16 pair of earrings, Etsy's $0.20 listing + $0.25 transaction base fee alone eats ~2.8% before the 9.5% percentage cut.",
      },
    ],
    faqs: [
      {
        q: "How much should laser cut wooden or acrylic earrings sell for?",
        a: "Most handmade laser-cut earrings sell for $16–$24 for single-layer wood/acrylic pairs, and $24–$34 for multi-tier statement designs with brass or stainless findings.",
      },
      {
        q: "How many earring pairs fit on a single 12×20 inch sheet?",
        a: "A standard 12×20 sheet easily yields 45 to 70 pairs of 1.5–2 inch earrings—making raw sheet cost ~$0.35–$0.90 per pair depending on acrylic vs. walnut plywood.",
      },
      {
        q: "Should hardware go in Blank Cost or Extras Cost?",
        a: "Keep sheet wood/acrylic inside Blank Cost and put ear wires, jump rings, stud posts, and silicone backs in Extras Cost so your hardware inventory is tracked separately.",
      },
      {
        q: "What profit margin works best for boutique wholesale on Faire?",
        a: "Keep at least 35%–42% net margin on wholesale orders of 20+ pairs—batching card assembly lets you drop retail price cleanly without dipping below shop wages.",
      },
      {
        q: "How do I price stud earrings vs. dangling hook earrings?",
        a: "Dangle pairs take 2–4 minutes more pliers assembly (jump rings), while flat studs require E6000/gel superglue curing jigs—adjust Extras Cost and Labor Minutes accordingly.",
      },
      {
        q: "Are earring cards and poly sleeves counted in Packaging Cost?",
        a: "Yes—budget $0.20–$0.45 for printed cardstock display cards, cello bags, and small rigid gift boxes or bubble mailers.",
      },
    ],
    relatedSlugs: [
      "baltic-birch-laser-cutting-calculator",
      "acrylic-sign-pricing-calculator",
      "craft-fair-pricing-calculator",
      "faire-wholesale-pricing-calculator",
    ],
  },
  {
    slug: "engraved-leather-journal-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Engraved Journals",
    name: "Laser Engraved Leather Journal & Notebook Calculator",
    title: "Laser Engraved Leather Journal & Notebook Calculator",
    description:
      "Quote vegan PU leatherette and full-grain leather notebooks with higher blank spoilage buffers, edge-masking soot cleanup, strap removal, and gift wrapping.",
    intro:
      "Price refillable leatherette, cork, and vegetable-tanned leather journals accurately—accounting for bulky cover leveling, soot/char wiping, strap unbuckling, and higher replacement cost on ruined blanks.",
    quickAnswerLead:
      "Modeled benchmark for an A5 engraved leather or vegan PU journal ($7.80 blank, 9 min laser fill, 10% replacement buffer, 14 min setup, 40% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Laser Engraved Leather Journal",
      machinePreset: "diode",
      blankCost: 7.8,
      packagingCost: 1.25,
      extrasCost: 0.45,
      wastePct: 10,
      machineMinutes: 9,
      machineHourlyRate: 12,
      setupMinutes: 14,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Engraved notebook & journal pricing tiers",
    benchmarkIntro:
      "Compares budget PU vegan gift notebooks against heirloom full-grain stitched covers and corporate conference batches.",
    benchmarkScenarios: [
      {
        label: "Vegan PU leatherette A5 journal (1 unit)",
        note: "$7.80 blank · crisp contrast · 9 min run",
        overrides: { quantity: 1 },
      },
      {
        label: "Full-grain refillable leather journal",
        note: "$19.50 hide blank · 12% risk buffer · conditioner",
        overrides: {
          blankCost: 19.5,
          wastePct: 12,
          extrasCost: 0.65,
          machineMinutes: 12,
          laborMinutes: 9,
        },
      },
      {
        label: "Corporate workshop / pastor batch (20 units)",
        note: "Shared logo template · boxed shipping",
        overrides: {
          quantity: 20,
          setupMinutes: 18,
          laborMinutes: 4,
          packagingCost: 0.8,
        },
      },
      {
        label: "Back-and-front custom poem + monogram",
        note: "Flip fixture alignment · 16 min total laser time",
        overrides: {
          machineMinutes: 16,
          setupMinutes: 22,
          laborMinutes: 8,
        },
      },
    ],
    workedExample: {
      heading: "Full-grain leather blanks carry asymmetric spoilage risk",
      body: "Ruining one $19.50 full-grain stitched notebook wipes out nearly half the net profit of two good sales unless a 10%–12% Waste Buffer is built into every quote—alongside leather balm and soot-cleaning swabs.",
    },
    pitfalls: [
      {
        title: "Forgetting non-PVC safety checks and ventilation time",
        detail:
          "Only laser PVC-free PU leatherette or vegetable-tanned hides—chrome-tanned and PVC vinyl covers release toxic chlorine gas and corrode optics.",
      },
      {
        title: "Ignoring bookmark ribbons and elastic bands during framing",
        detail:
          "Tucking elastic closures, magnetic clasps, and metal pen loops flat takes 3–5 minutes of extra jigging before pressing Start.",
      },
    ],
    faqs: [
      {
        q: "How much should custom engraved leather journals cost on Etsy?",
        a: "Custom engraved PU leatherette A5 journals commonly sell for $28–$39, while refillable top-grain or vegetable-tanned leather notebooks sell for $48–$85+.",
      },
      {
        q: "What waste buffer should I set for leather journal blanks?",
        a: "Set 8%–12% Waste Buffer—natural hide grain density varies across cows, causing uneven burn depth or scorch spots on rare blanks.",
      },
      {
        q: "Do I need masking tape when engraving vegetable-tanned leather?",
        a: "Low-tack transfer tape or a light coat of damp leather balm prevents smoky residue around crisp serif text, though weeding tiny letters inside script takes extra Labor Minutes.",
      },
      {
        q: "Can a 10W or 20W diode laser engrave leatherette journals?",
        a: "Yes—diode lasers excel on PVC-free laserable leatherette and veg-tan hides, leaving clean dark contrast without needing high wattage.",
      },
      {
        q: "How do I quote bulk corporate conference notebooks?",
        a: "Increase Quantity to 20–100 and toggle Channel to Direct / Invoice—amortizing custom logo setup lowers per-unit quotes smoothly while keeping profit intact.",
      },
      {
        q: "What extras belong in journal orders?",
        a: "Include matching engraved pens (bundled inside Blank/Extras Cost), leather conditioner wipes, and protective kraft sleeves.",
      },
    ],
    relatedSlugs: [
      "leatherette-wallet-patch-calculator",
      "leather-patch-hat-calculator",
      "bulk-laser-quote-calculator",
      "diode-laser-cost-calculator",
    ],
  },
  {
    slug: "wood-challenge-coin-plaque-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Plaques & Challenge Coins",
    name: "Wooden Challenge Coin & Award Plaque Pricing Calculator",
    title: "Wooden Challenge Coin & Award Plaque Cost Calculator",
    description:
      "Quote military wooden challenge coins, retirement paddles, and award plaques—modeling deep multi-pass 3D relief time, epoxy/stain fill, and brass plates.",
    intro:
      "Deep-engraved walnut challenge coins, military retirement flags, and engraved award plaques run dramatically longer than surface-etched coasters. Model multi-pass laser hours, lacquer sealing, and brass accents cleanly.",
    quickAnswerLead:
      "Modeled benchmark for an 8×10 solid walnut award plaque ($11.00 blank, 24 min deep laser fill, 18 min sanding & sealing, 40% target margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Laser Engraved Award Plaque",
      machinePreset: "co2",
      blankCost: 11.0,
      packagingCost: 1.8,
      extrasCost: 1.4,
      wastePct: 7,
      machineMinutes: 24,
      machineHourlyRate: 18,
      setupMinutes: 20,
      laborMinutes: 18,
      laborHourlyRate: 30,
      quantity: 1,
      channel: "direct",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Plaque, trophy & challenge coin benchmark quotes",
    benchmarkIntro:
      "Shows how deep multi-pass laser runtime and brass/acrylic inlay labor raise pricing over flat surface signs.",
    benchmarkScenarios: [
      {
        label: "8×10 walnut corporate award plaque (Direct)",
        note: "24 min deep engrave + oil finish",
        overrides: { quantity: 1, channel: "direct" },
      },
      {
        label: "3D relief wooden challenge coin (2-sided)",
        note: "2.5\" walnut blank · 16 min deep relief · clear coat",
        overrides: {
          blankCost: 3.4,
          extrasCost: 0.75,
          packagingCost: 0.65,
          machineMinutes: 16,
          setupMinutes: 22,
          laborMinutes: 10,
        },
      },
      {
        label: "Mounted black brass plate + piano-finish board",
        note: "$18.50 plaque + $3.50 metal plate · fiber + CO₂",
        overrides: {
          blankCost: 18.5,
          extrasCost: 3.5,
          machineMinutes: 10,
          laborMinutes: 12,
        },
      },
      {
        label: "Department recognition set (10 plaques)",
        note: "Mail-merge names · Direct school/org invoice",
        overrides: {
          quantity: 10,
          setupMinutes: 35,
          laborMinutes: 12,
        },
      },
    ],
    workedExample: {
      heading: "Deep 3D relief passes transform machine hours",
      body: "Running a 3D grayscale depth map or heavy 600 DPI deep pocket pass takes 20–35 minutes on a CO₂ or diode gantry. Combined with 18 minutes of orbital sanding, tack-cloth wiping, and matte poly spray, labor and machine time triple the cost of the raw walnut plaque.",
    },
    pitfalls: [
      {
        title: "Pricing multi-name award batches as 'identical' setup",
        detail:
          "Switching recipient names, dates, and titles across 10 plaques still takes 2–3 minutes per plate for proofing and alignment checks—keep Setup Minutes realistic.",
      },
      {
        title: "Underestimating drying & second-coat finishing minutes",
        detail:
          "Clear satin lacquer, beeswax, or black acrylic paint-fill inside deep letters requires extra wiping and drying cycles beyond raw laser time.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for a custom laser engraved award plaque?",
        a: "Standard 8×10 walnut or alder plaques with custom logos and recipient text typically sell for $55–$95 direct to organizations, and $75–$120+ with layered acrylic or brass plate inlays.",
      },
      {
        q: "Why do wooden challenge coins take longer per square inch than signs?",
        a: "Challenge coins often require 2–4 deep passes on both front and back faces inside tight jig pockets so lettering stays recessed and crisp.",
      },
      {
        q: "How do I price metal nameplates mounted onto a wooden plaque?",
        a: "Enter the base wood board inside Blank Cost and the sublimated or anodized aluminum plate inside Extras Cost.",
      },
      {
        q: "Should corporate awards default to Direct / Invoice instead of Etsy?",
        a: "Yes—most teams, fire departments, and corporate offices pay by invoice or check; switching Channel to Direct avoids unnecessary 9.5%–24.5% marketplace deductions.",
      },
      {
        q: "What wood species give the cleanest plaque contrast?",
        a: "Red alder engraves warm medium-brown without heavy charring, while walnut pairs beautifully with clear satin topcoats or gold/silver rub-n-buff inlay.",
      },
      {
        q: "How can I account for saw-tooth hangers and easel stands?",
        a: "Include keyhole routing time in Labor Minutes and add brass keyhole plates or plastic display easels inside Extras Cost.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "cutting-board-calculator",
      "snapmaker-hybrid-cost-calculator",
      "thunder-boss-co2-rate-calculator",
    ],
  },
  {
    slug: "anodized-flask-bottle-opener-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Flasks & Bottle Openers",
    name: "Engraved Hip Flask & Bottle Opener Pricing Calculator",
    title: "Engraved Hip Flask & Bottle Opener Cost Calculator",
    description:
      "Quote powder-coated stainless flasks and anodized aluminum barware with curved-surface setup, tray jig batching, gift funnels, and wedding/bar bulk pricing.",
    intro:
      "Price stainless hip flasks, leather-wrapped flasks, and heavy anodized bottle openers—balancing curved focal tolerance, quick full-bed grid jigs, and high-margin wedding or bar merch bundles.",
    quickAnswerLead:
      "Modeled benchmark for an engraved 6 oz matte stainless hip flask ($4.25 blank, gift box + funnel, 5 min laser run, 12 min setup, 45% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Stainless Hip Flask",
      machinePreset: "co2",
      blankCost: 4.25,
      packagingCost: 0.9,
      extrasCost: 0.45,
      wastePct: 6,
      machineMinutes: 5,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 4,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Flask & barware quotes: singles vs. wedding & brewery batches",
    benchmarkIntro:
      "Auto-calculated unit quotes comparing gift-boxed single flasks, groomsmen sets, and bulk 50-piece barware runs.",
    benchmarkScenarios: [
      {
        label: "Single engraved matte flask + gift box",
        note: "$4.25 blank · stainless funnel included",
        overrides: { quantity: 1 },
      },
      {
        label: "Heavy anodized speed bottle opener (5 pack)",
        note: "$1.85 blank · fast tray jig · 2 min/unit",
        overrides: {
          blankCost: 1.85,
          extrasCost: 0.1,
          packagingCost: 0.45,
          machineMinutes: 2,
          laborMinutes: 1.5,
          quantity: 5,
        },
      },
      {
        label: "Wedding party 8-flask bundle",
        note: "Individual names · shared crest setup",
        overrides: {
          quantity: 8,
          setupMinutes: 22,
          laborMinutes: 3.5,
          packagingCost: 0.75,
        },
      },
      {
        label: "Brewery / bar promo openers (50 units)",
        note: "Full-bed 25-slot jig · Direct invoice",
        overrides: {
          blankCost: 1.5,
          extrasCost: 0.05,
          packagingCost: 0.25,
          machineMinutes: 1.5,
          setupMinutes: 15,
          laborMinutes: 1,
          quantity: 50,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Tray jig speed turns 50 openers into high-margin production",
      body: "Running 1 custom flask requires 12 minutes of artwork alignment and individual wiping. Cutting a quick cardboard bed jig to hold 20 anodized openers at once cuts alignment per piece under 30 seconds and drops direct cost under $3.50/unit.",
    },
    pitfalls: [
      {
        title: "Running wide artwork across curved flasks without a rotary or Z-offset check",
        detail:
          "Flask faces curve horizontally; exceeding ~2 inches wide blurs edges or requires curved surface mapping—keep Waste Buffer at 6%–8%.",
      },
      {
        title: "Skipping funnel, shot cup, and rigid box add-ons",
        detail:
          "Groomsmen buyers love complete box sets—include $0.45–$1.20 for miniature pouring funnels and foam-insert gift boxes inside Extras and Packaging Cost.",
      },
    ],
    faqs: [
      {
        q: "How much do personalized laser engraved hip flasks sell for?",
        a: "Single personalized powder-coated or leather-wrapped flasks typically sell for $22–$32 on Etsy, while complete gift-box sets with shot glasses and funnel reach $32–$45.",
      },
      {
        q: "Can diode lasers engrave anodized bottle openers and powder-coated flasks?",
        a: "Yes—10W–40W diode lasers cleanly bleach anodized aluminum white and vaporize matte powder coatings down to bright stainless steel.",
      },
      {
        q: "Do I need a rotary chuck to engrave a curved flask?",
        a: "For 1.5–2 inch centered crests, flat-bed focus at the mid-arc works cleanly without a rotary; wide wrap designs require a rotary or 3D curve correction.",
      },
      {
        q: "What should I charge wholesale for 50 bar/brewery bottle openers?",
        a: "At 50 units on a Direct invoice, anodized bar blades cost roughly $2.50–$3.50 to produce, leaving healthy 40%+ margin around $4.75–$6.00 each.",
      },
      {
        q: "Why include 12 minutes setup on single flasks?",
        a: "Checking customer monogram initials, positioning centered inside a slightly bowed blank, and wiping stainless residue happens once per order.",
      },
      {
        q: "Which channel fits wedding groomsmen sets best?",
        a: "Multi-pack bundles (4–8 flasks on one Etsy listing) spread Etsy's fixed fees and shipping box across the entire order, lowering price per flask noticeably.",
      },
    ],
    relatedSlugs: [
      "tumbler-engraving-calculator",
      "wedding-favor-engraving-calculator",
      "bulk-laser-quote-calculator",
      "zippo-lighter-engraving-calculator",
    ],
  },
  {
    slug: "engraved-rolling-pin-utensil-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Rolling Pins & Utensils",
    name: "Laser Engraved Rolling Pin & Wood Utensil Calculator",
    title: "Laser Engraved Rolling Pin & Wood Utensil Cost Calculator",
    description:
      "Calculate pricing for embossed cookie rolling pins, bamboo spoons, and spatulas—factoring rotary taper setup, deep relief pass time, sanding, and mineral oil.",
    intro:
      "Price embossed cookie-stamp rolling pins and custom engraved wooden spoons with rotary diameter setup, multi-minute cylinder raster times, fuzz sanding, and food-safe conditioning oil.",
    quickAnswerLead:
      "Modeled benchmark for a deep-embossed 10-inch beechwood rolling pin ($6.90 blank, 26 min rotary run, 12 min sanding & oiling, 42% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Laser Embossed Wooden Rolling Pin",
      machinePreset: "co2",
      blankCost: 6.9,
      packagingCost: 1.35,
      extrasCost: 0.4,
      wastePct: 8,
      machineMinutes: 26,
      machineHourlyRate: 18,
      setupMinutes: 14,
      laborMinutes: 12,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 42,
    },
    benchmarkHeading: "Rolling pin vs. engraved wooden spoon pricing",
    benchmarkIntro:
      "Compares deep rotary embossed rolling pins against quick bamboo spoons and 5-piece bridal utensil sets.",
    benchmarkScenarios: [
      {
        label: "Embossed cookie pattern rolling pin (1 unit)",
        note: "Full-barrel deep engrave · 26 min rotary run",
        overrides: { quantity: 1 },
      },
      {
        label: "Engraved bamboo spoon / spatula (1 unit)",
        note: "$1.10 blank · flat handle engrave · 3.5 min run",
        overrides: {
          blankCost: 1.1,
          packagingCost: 0.6,
          extrasCost: 0.2,
          machineMinutes: 3.5,
          setupMinutes: 10,
          laborMinutes: 4,
        },
      },
      {
        label: "5-piece engraved bamboo utensil set",
        note: "Twine wrap + gift tag · shared setup",
        overrides: {
          blankCost: 4.8,
          packagingCost: 1.1,
          extrasCost: 0.35,
          machineMinutes: 12,
          setupMinutes: 14,
          laborMinutes: 7,
        },
      },
      {
        label: "Realtor closing gift rolling pins (12 units)",
        note: "Identical logo handle · batch oiling",
        overrides: {
          quantity: 12,
          setupMinutes: 18,
          laborMinutes: 8,
          machineMinutes: 18,
        },
      },
    ],
    workedExample: {
      heading: "Deep barrel embossing triples laser & oiling minutes",
      body: "An embossed Christmas or floral cookie rolling pin must engrave 1.5–2mm deep across the entire 360-degree cylinder—taking 22–35 minutes on a rotary chuck, plus wire-brushing char out of fine grooves and sealing with food-grade beeswax oil.",
    },
    pitfalls: [
      {
        title: "Leaving rotary handle clearance and diameter variance unbuffered",
        detail:
          "Turned wooden rolling pins vary ±1–2mm between batches and require wheel or chuck support under spinning handles—set 8% Waste Buffer.",
      },
      {
        title: "Under-counting char brushing on embossed cookie pins",
        detail:
          "Customers press dough straight onto the barrel; stiff-nylon scrubbing and mineral-oil conditioning easily add 10–15 minutes per pin.",
      },
    ],
    faqs: [
      {
        q: "How much do laser embossed cookie rolling pins sell for?",
        a: "Custom or intricate seasonal embossed rolling pins typically sell for $34–$52 on Etsy, while engraved flat spoons and 5-piece bamboo sets range from $14–$28.",
      },
      {
        q: "Which wood species works best for embossed rolling pins?",
        a: "Close-grained European beechwood and hard maple hold crisp 1.5mm cookie edges without splintering, whereas soft pine chars and loses fine detail.",
      },
      {
        q: "How fast can a diode laser engrave a deep embossed rolling pin?",
        a: "Deep multi-pass embossing on a 10W–20W diode often takes 35–55 minutes vs. 18–28 minutes on a CO₂—raise Machine Minutes when quoting slow diode runs.",
      },
      {
        q: "Do I need food-safe oil after engraving wooden utensils?",
        a: "Yes—wiping soot clear and applying food-grade mineral oil or board butter protects beechwood from dough moisture and elevates gift presentation.",
      },
      {
        q: "Why bundle spoons into 3- or 5-piece kitchen sets?",
        a: "A single $1.10 bamboo spoon rarely supports Etsy's fixed fees and rigid box shipping alone; 5-piece gift bundles raise average order value cleanly.",
      },
      {
        q: "What waste percentage fits natural wood spoons?",
        a: "Keep 6%–8% Waste Buffer to absorb dark mineral streaks, warped handles, or crooked chuck rotation.",
      },
    ],
    relatedSlugs: [
      "cutting-board-calculator",
      "charcuterie-board-engraving-calculator",
      "glassware-rotary-engraving-calculator",
      "wedding-favor-engraving-calculator",
    ],
  },
  {
    slug: "laser-cut-mylar-stencil-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Laser Cut Mylar Stencils",
    name: "Laser Cut Mylar Stencil & Template Pricing Calculator",
    title: "Laser Cut Mylar Stencil & Template Cost Calculator",
    description:
      "Calculate custom mylar stencil pricing across 7.5 mil, 10 mil, and 14 mil PET sheets—covering bridge setup time, edge-melt scrap, and flat cardboard mailers.",
    intro:
      "Price reusable custom airbrush, baking, wood-sign, and concrete stencils from 7–14 mil mylar roll stock, vector bridge-editing setup, low-power cut speeds, and bend-proof flat envelopes.",
    quickAnswerLead:
      "Modeled benchmark for a 12×12 inch 10-mil custom mylar stencil ($1.35 film sheet, 7 min laser cut, 15 min stencil-bridge setup, 48% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Laser Cut Mylar Stencil",
      machinePreset: "co2",
      blankCost: 1.35,
      packagingCost: 1.2,
      extrasCost: 0.15,
      wastePct: 8,
      machineMinutes: 7,
      machineHourlyRate: 18,
      setupMinutes: 15,
      laborMinutes: 5,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 48,
    },
    benchmarkHeading: "Mylar stencil quotes by thickness & sheet dimensions",
    benchmarkIntro:
      "Shows how custom bridge artwork setup and large flat-mailer shipping affect 6×6, 12×12, and 24×24 stencil pricing.",
    benchmarkScenarios: [
      {
        label: "12×12 custom sign stencil (10 mil)",
        note: "$1.35 PET sheet · 15 min bridge setup",
        overrides: { quantity: 1 },
      },
      {
        label: "5.5×5.5 cookie / coffee stencil (7.5 mil)",
        note: "Small rigid mailer · nested 4-up sheets",
        overrides: {
          blankCost: 0.45,
          packagingCost: 0.65,
          machineMinutes: 3,
          setupMinutes: 10,
          laborMinutes: 3,
        },
      },
      {
        label: "Oversized 20×20 wall / floor tile stencil (14 mil)",
        note: "Heavy mylar · corner-reinforced box",
        overrides: {
          blankCost: 4.5,
          packagingCost: 3.1,
          machineMinutes: 18,
          setupMinutes: 20,
          laborMinutes: 8,
        },
      },
      {
        label: "Workshop / contractor logo batch (15 stencils)",
        note: "Shared logo file · Direct invoice",
        overrides: {
          quantity: 15,
          setupMinutes: 15,
          laborMinutes: 2.5,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Bridge vectoring takes longer than cutting PET film",
      body: "An entire 12×12 square foot of 10-mil mylar costs around $1.10–$1.50 off a wholesale roll and cuts in 5–8 minutes. Splitting enclosed letters (A, O, R, B, P, D) with clean stencil bridges and testing zero-droop spacing accounts for 70%+ of your job cost.",
    },
    pitfalls: [
      {
        title: "Using PVC vinyl film instead of polyester (PET) mylar",
        detail:
          "True PET mylar cuts cleanly without chlorine fumes; vinyl acetate or PVC melts and destroys mirrors. Source certified PET rolls and hold 8% scrap buffer for corner heat curl.",
      },
      {
        title: "Quoting oversized 18×24+ stencils with cheap mailer assumptions",
        detail:
          "Anything wider than 12 inches bends easily unless shipped flat between oversized corrugated pads or rolled cleanly inside rigid tubes.",
      },
    ],
    faqs: [
      {
        q: "How much should custom laser cut mylar stencils sell for?",
        a: "Custom 12×12 mylar stencils typically sell for $20–$32 on Etsy, while small 5-inch cookie stencils sell for $10–$16 and oversized 24-inch wall stencils range from $38–$65+.",
      },
      {
        q: "Can a diode laser cut clear mylar sheets?",
        a: "No—clear translucent PET mylar passes visible blue diode wavelengths right through. Matte dark-tinted or opaque stencil films work on diodes, while CO₂ lasers cut clear 7–14 mil PET cleanly.",
      },
      {
        q: "What thickness mylar works best for paint vs. frosting?",
        a: "5–7.5 mil is crisp for cookies, royal icing, and airbrushing; 10 mil is the universal wood-sign/wall standard; 14 mil survives heavy floor/concrete stippling.",
      },
      {
        q: "How long does adding stencil bridges take in LightBurn or Illustrator?",
        a: "Converting standard buyer logos into connected islands without loose drop-outs takes 12–25 minutes—keep that clearly inside Setup Minutes.",
      },
      {
        q: "Why include 5 minutes of weeding/inspection per stencil?",
        a: "Poking tiny floating PET islands free and wiping subtle molten burrs off intricate floral designs takes several minutes per sheet.",
      },
      {
        q: "How do I price stock catalog stencils vs. bespoke client logos?",
        a: "For repeat catalog designs where bridging is already finished, drop Setup Minutes to 2–3 minutes for file loading and batch nesting.",
      },
    ],
    relatedSlugs: [
      "acrylic-sign-pricing-calculator",
      "baltic-birch-laser-cutting-calculator",
      "cookie-cutter-3d-print-calculator",
      "omtech-co2-laser-rate-calculator",
    ],
  },
  {
    slug: "custom-rubber-stamp-laser-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Custom Rubber Stamps",
    name: "Laser Engraved Rubber Stamp Pricing Calculator",
    title: "Laser Engraved Rubber Stamp Pricing Calculator",
    description:
      "Quote custom logo, return-address, and packaging rubber stamps—modeling gray low-odor laser rubber cost, mirrored ramp engraving time, foam cushion, and wood blocks.",
    intro:
      "Price wooden-block and self-inking replacement rubber dies using A4 laserable rubber sheet yield, mirrored negative-relief engraving passes, soapy ash scrubbing, EZ-mount cling foam, and beechwood mounts.",
    quickAnswerLead:
      "Modeled benchmark for a 3×3 inch wooden-mounted logo stamp ($2.40 rubber + block + foam, 12 min ramp pass, 12 min setup, 45% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Custom Laser Engraved Rubber Stamp",
      machinePreset: "co2",
      blankCost: 2.4,
      packagingCost: 0.9,
      extrasCost: 0.55,
      wastePct: 7,
      machineMinutes: 12,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 8,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Custom rubber stamp pricing by size & mount style",
    benchmarkIntro:
      "Shows unit prices across address stamps, 3×3 kraft-bag packaging stamps, and oversized 6×6 tote-bag stamps.",
    benchmarkScenarios: [
      {
        label: "3×3 business logo wood-mounted stamp",
        note: "Beech block + cushion foam + rubber die",
        overrides: { quantity: 1 },
      },
      {
        label: "Return address self-inking replacement pad + die",
        note: "Trodat/Shiny body ($5.80) · 6 min die cut",
        overrides: {
          blankCost: 5.8,
          extrasCost: 0.25,
          machineMinutes: 6,
          setupMinutes: 10,
          laborMinutes: 5,
        },
      },
      {
        label: "Oversized 6×6 shipping bag / pizza box stamp",
        note: "Large maple cradle mount · 32 min deep relief",
        overrides: {
          blankCost: 6.5,
          extrasCost: 1.2,
          packagingCost: 1.6,
          machineMinutes: 32,
          setupMinutes: 14,
          laborMinutes: 12,
        },
      },
      {
        label: "Boutique / notary office 5-stamp kit",
        note: "Shared logo cleanup · single shipping box",
        overrides: {
          quantity: 5,
          setupMinutes: 18,
          laborMinutes: 6,
        },
      },
    ],
    workedExample: {
      heading: "Negative relief removes 85% of the rubber surface",
      body: "Unlike surface-marking wood, a crisp stamp removes ~1.2mm of background rubber around thin serif letters with sloped shoulders—taking 12–35 minutes of slow raster passes plus warm soapy tooth-brushing and die-cutting before mounting onto cushion foam.",
    },
    pitfalls: [
      {
        title: "Skipping mirrored image checks and ink test impressions",
        detail:
          "Stamping onto scratch cardstock to verify zero halo chatter before shipping saves returns, adding 3–5 minutes per finished stamp.",
      },
      {
        title: "Ignoring heavy filter wear from engraving vulcanized rubber",
        detail:
          "Laser rubber creates fine sticky gray soot that loads exhaust blades and purifier pre-filters faster—keep Machine Hourly Rate and Waste Buffer accurate.",
      },
    ],
    faqs: [
      {
        q: "How much should custom wooden business logo stamps sell for?",
        a: "Custom 2.5–3 inch logo stamps typically sell for $26–$38 on Etsy, while large 5×5 to 6×6 shipping-bag stamps run $48–$85+.",
      },
      {
        q: "What special rubber is safe to laser cut?",
        a: "Always use dedicated odorless gray laser-engraving natural or silicone stamp rubber (2.3mm thick)—avoid hardware-store neoprene or PVC compounds.",
      },
      {
        q: "Why do rubber stamps take longer to engrave than acrylic signs?",
        a: "You must invert the artwork and vaporize 1.0–1.3mm of surrounding background rubber while applying a tapered shoulder ramp so fine lines never flex when stamped.",
      },
      {
        q: "Do I need static cushion foam between rubber and wood blocks?",
        a: "Yes—1/8-inch EZ-Mount or double-sided cushion tape absorbs tiny unevenness between wood mounts and paper surfaces; budget $0.35–$0.75 inside Extras Cost.",
      },
      {
        q: "Can a 10W–20W diode laser engrave gray stamp rubber?",
        a: "Yes—dark gray laser rubber absorbs diode wavelengths reliably, though at slower speeds (~18–25 min for a 3×3 stamp) compared to a 50W CO₂.",
      },
      {
        q: "How do I price oversized tote-bag stamps for bakeries and coffee shops?",
        a: "Enter your oversized lumber handle + rubber sheet yield inside Blank Cost, raise Machine Minutes to 25–40 minutes, and quote via Direct / Invoice on multi-location orders.",
      },
    ],
    relatedSlugs: [
      "laser-cut-mylar-stencil-calculator",
      "baltic-birch-laser-cutting-calculator",
      "bulk-laser-quote-calculator",
      "glowforge-laser-cost-calculator",
    ],
  },
  {
    slug: "cookie-cutter-3d-print-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "3D Cookie Cutters",
    name: "3D Printed Cookie Cutter & Clay Stamp Price Calculator",
    title: "3D Printed Cookie Cutter & Clay Stamp Price Calculator",
    description:
      "Quote 3D printed cookie cutters, polymer clay earrings cutters, and debossers with fast thin-wall PLA/PETG batching, multi-piece set bundling, and poly-bag labor.",
    intro:
      "Price custom cookie cutters and polymer-clay stamp sets across 1-piece singles and 6-cutter seasonal bundles—covering food-safe filament weight, 40–60 minute print cycles, brim cleanup, and retail packaging.",
    quickAnswerLead:
      "Modeled benchmark for a 3.5-inch cutter + matching inner stamp (26g PLA/PETG, 55 min print, 10 min STL prep, 48% target margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Printed Cookie Cutter + Stamp",
      machinePreset: "fdm",
      filamentGrams: 26,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 22,
      packagingCost: 0.55,
      extrasCost: 0.15,
      wastePct: 6,
      machineMinutes: 55,
      machineHourlyRate: 1.5,
      setupMinutes: 10,
      laborMinutes: 4,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 48,
    },
    benchmarkHeading: "Cookie & clay cutter quotes: singles vs. 6-piece sets",
    benchmarkIntro:
      "Shows why packing 6–12 cutters on one build plate and selling 3-piece sets multiplies profit per checkout.",
    benchmarkScenarios: [
      {
        label: "Single 3.5\" cutter + stamp (1 unit)",
        note: "26g PLA · 55 min print · custom outline",
        overrides: { quantity: 1 },
      },
      {
        label: "Polymer clay micro-earring cutter set (6 shapes)",
        note: "0.4mm razor wall · 38g total set · 1.5 hr plate",
        overrides: {
          filamentGrams: 38,
          machineMinutes: 90,
          setupMinutes: 12,
          laborMinutes: 6,
        },
      },
      {
        label: "Holiday bakery 4-cutter themed bundle",
        note: "4 shapes per order · shared bag & shipping box",
        overrides: {
          filamentGrams: 24,
          machineMinutes: 50,
          quantity: 4,
          setupMinutes: 14,
          laborMinutes: 2.5,
        },
      },
      {
        label: "Bespoke wedding pet-portrait cutter (custom trace)",
        note: "25 min SVG-to-STL modeling · one-off proof",
        overrides: {
          setupMinutes: 25,
          laborMinutes: 6,
        },
      },
    ],
    workedExample: {
      heading: "Why custom trace cutters cost 2× catalog shapes",
      body: "Re-printing a catalog flower cutter takes 3 minutes of shop handling and $0.57 of PLA. Tracing a customer's dog photo into clean 0.8mm cutting blades and recessed stamp reliefs takes 20–30 minutes of CAD/CookieCad setup—lifting single-order cost sharply.",
    },
    pitfalls: [
      {
        title: "Selling $8 single cutters with high shipping expectations",
        detail:
          "Under $12 on Etsy, fixed order fees ($0.45) plus corrugated box packaging quickly eat margin—bundle 3–6 cutters per listing whenever possible.",
      },
      {
        title: "Skipping edge deburring and food-safety care cards",
        detail:
          "Tweezing stray stringing off 0.4mm–0.8mm sharp clay edges and slipping a 'Hand Wash Only — Do Not Dishwasher' card inside bags adds essential minutes and print cost.",
      },
    ],
    faqs: [
      {
        q: "How much should 3D printed cookie and polymer clay cutters sell for?",
        a: "Stock 3–4 inch cutters typically sell for $10–$14 individually or $24–$38 in 3-to-6 piece themed bundles, while bespoke custom-portrait cutters range from $18–$28.",
      },
      {
        q: "Which filament is best for cookie vs. polymer clay cutters?",
        a: "Food-contact certified virgin PLA or PETG is standard for single-season baking cutters (hand wash in warm water), while stiff matte PLA works best for sharp 0.4mm polymer clay edges.",
      },
      {
        q: "How many cookie cutters can print on one Bambu or Ender 3 plate?",
        a: "A standard 220–256mm bed easily holds 9 to 16 3-inch cutters overnight—lowering hands-on plate clearing to ~1 minute per cutter.",
      },
      {
        q: "Should I include care-instruction card printing in Extras Cost?",
        a: "Yes—budget $0.10–$0.20 inside Extras Cost for printed cardstock care tags and cellophane resealable bags.",
      },
      {
        q: "Why does Setup Minutes jump on bespoke pet or logo cutters?",
        a: "Tracing buyer artwork into clean single-stroke cutter walls without gaps or tight dough traps requires 15–30 minutes of CAD cleanup.",
      },
      {
        q: "Do 0.2mm nozzles slow down clay cutter pricing?",
        a: "Yes—switching to a 0.2mm nozzle for ultra-sharp clay blades can double print duration; adjust Machine Minutes upward accordingly.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "bambu-lab-a1-mini-cost-calculator",
      "ender-3-neptune-farm-cost-calculator",
      "laser-cut-mylar-stencil-calculator",
    ],
  },
  {
    slug: "articulated-3d-toy-fidget-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Articulated Toys & Fidgets",
    name: "Articulated 3D Printed Toys & Fidget Pricing Calculator",
    title: "Articulated 3D Toy & Fidget Dragon Price Calculator",
    description:
      "Quote articulated dragons, flexi animals, and fidget toys across silk/tri-color PLA, multi-color AMS plates, STL commercial licenses, and craft-fair booths.",
    intro:
      "Price print-in-place flexi dragons, sensory fidgets, and articulated desk pets—accounting for silk PLA spool markups, commercial Patreon/Thangs license royalties, full-plate farm yields, and market vs. Etsy fees.",
    quickAnswerLead:
      "Modeled benchmark for a 110g tri-color silk articulated dragon (5.5 hr farm run, $30/kg silk spool, STL license allowance, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Articulated 3D Printed Dragon (Silk PLA)",
      machinePreset: "fdm",
      filamentGrams: 110,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 30,
      packagingCost: 1.1,
      extrasCost: 0.75,
      wastePct: 8,
      machineMinutes: 330,
      machineHourlyRate: 1.75,
      setupMinutes: 6,
      laborMinutes: 4,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Flexi toy & dragon quotes by size, filament & sales channel",
    benchmarkIntro:
      "Compares standard silk-PLA dragons against 4-color AMS multi-head prints, mini keychain batches, and craft-fair booth pricing.",
    benchmarkScenarios: [
      {
        label: "14-inch tri-color silk dragon (Etsy)",
        note: "110g $30/kg silk PLA · $0.75 license alloc.",
        overrides: { quantity: 1 },
      },
      {
        label: "4-color AMS painted flexi dragon (4-up plate)",
        note: "110g model + 35g amortized purge · 10h plate",
        overrides: {
          machinePreset: "fdm_multicolor",
          machineHourlyRate: 2.25,
          purgeGrams: 35,
          machineMinutes: 600,
          laborMinutes: 5,
        },
      },
      {
        label: "Same tri-color dragon at Craft Fair (Square)",
        note: "2.6% fee · zero shipping box · bag only",
        overrides: {
          packagingCost: 0.25,
          channel: "craft_fair",
        },
      },
      {
        label: "Mini 2.5\" pocket fidget pack (10 identical batch)",
        note: "22g each · 10 fit on one 6h overnight plate",
        overrides: {
          filamentGrams: 22,
          machineMinutes: 36,
          extrasCost: 0.25,
          packagingCost: 0.35,
          laborMinutes: 2,
          quantity: 10,
        },
      },
    ],
    workedExample: {
      heading: "Plate batching slashes multi-color AMS toy purge costs",
      body: "Printing 1 multi-color dragon flushes ~140g of purge poop, adding $4.20 of wasted filament to one toy. Packing 4 identical dragons on the same plate shares those exact color changes across all 4 toys—cutting purge waste down to ~35g ($1.05) per dragon.",
    },
    pitfalls: [
      {
        title: "Leaving commercial STL creator memberships unallocated",
        detail:
          "Paying $10–$30/mo for licensed flexi STLs adds $0.50–$1.50 per sold print depending on monthly volume—track that per-unit fee inside Extras Cost.",
      },
      {
        title: "Printing delicate joint tails without an 8%–10% fail buffer",
        detail:
          "Tall silk-PLA dragons or tiny articulated links curl easily on bed edges; one fused-joint failure ruins 5+ machine hours.",
      },
    ],
    faqs: [
      {
        q: "How much should a 3D printed articulated dragon sell for?",
        a: "Standard 12–16 inch silk or dual-color dragons typically sell for $22–$32 at craft fairs and $28–$42 on Etsy, while large 24-inch or multi-color AMS dragons command $45–$68+.",
      },
      {
        q: "Why does tri-color or silk PLA cost more than standard matte PLA?",
        a: "Tri-color co-extrusion and silk spools run $26–$34/kg vs. $15–$20/kg for basic bulk PLA—always update Spool Price to match your specialty roll.",
      },
      {
        q: "Where do I put Patreon/Thangs commercial STL license fees?",
        a: "Divide your monthly designer membership fee by the number of licensed prints sold that month (often $0.50–$1.25/unit) and enter it in Extras Cost.",
      },
      {
        q: "Can I add dragon eggs as an upsell bundle?",
        a: "Yes—add the egg's filament weight (~95g) and print time (~3.5 hrs) to quote complete egg-plus-dragon gift sets at one combined price.",
      },
      {
        q: "Why are craft fair dragon prices slightly more profitable than Etsy?",
        a: "In-person craft fairs skip Etsy's 9.5%–24.5% fees and ~$1.10 shipping cartons, keeping extra profit even when priced competitively for impulse buyers.",
      },
      {
        q: "How many mini fidgets can run on one overnight plate?",
        a: "Most 256mm CoreXY beds fit 8 to 16 mini pocket flexis per plate—keeping machine cost and morning plate clearing under a couple minutes per unit.",
      },
    ],
    relatedSlugs: [
      "multicolor-ams-cost-calculator",
      "craft-fair-pricing-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
  {
    slug: "hueforge-filament-painting-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "HueForge Wall Art",
    name: "HueForge & 3D Filament Painting Price Calculator",
    title: "HueForge & 3D Filament Painting Price Calculator",
    description:
      "Calculate 3D printed HueForge art pricing—factoring 0.08mm fine-layer long print times, manual/AMS filament swaps, frame & hanger backing, and protective sleeves.",
    intro:
      "Price layered HueForge filament paintings and multi-tone wall panels from slow 0.08mm layer runtimes, 4–7 swap spools, 3D-printed display frames, and rigid flat-art shipping boxes.",
    quickAnswerLead:
      "Modeled benchmark for a 200×200mm 4-color HueForge filament painting (95g TD-calibrated PLA, 7.5 hr fine-layer print, frame & backing, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "HueForge 200x200mm Filament Painting",
      machinePreset: "fdm_multicolor",
      filamentGrams: 95,
      purgeGrams: 4,
      spoolGrams: 1000,
      spoolPrice: 25,
      packagingCost: 1.85,
      extrasCost: 1.5,
      wastePct: 7,
      machineMinutes: 450,
      machineHourlyRate: 2.0,
      setupMinutes: 12,
      laborMinutes: 8,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "HueForge & filament art pricing by size and framing",
    benchmarkIntro:
      "Shows why 0.08mm layer duration and rigid wall-art packaging matter far more than raw filament grams.",
    benchmarkScenarios: [
      {
        label: "200×200mm framed 4-color HueForge (unframed stand)",
        note: "95g PLA · 7.5 hr print · 4 single-layer swaps",
        overrides: { quantity: 1 },
      },
      {
        label: "250×250mm 6-color print + matching printed frame",
        note: "210g total · 14 hr print · manual dual-AMS swaps",
        overrides: {
          filamentGrams: 210,
          purgeGrams: 6,
          machineMinutes: 840,
          extrasCost: 2.4,
          laborMinutes: 14,
          setupMinutes: 18,
        },
      },
      {
        label: "Custom family photo color-calibrated HueForge",
        note: "25 min TD color slicing & proof revision",
        overrides: {
          setupMinutes: 25,
          laborMinutes: 10,
        },
      },
      {
        label: "4×6 coaster / desk-stand edition (4-pack)",
        note: "4-up plate · cork/felt backing + desktop easel",
        overrides: {
          filamentGrams: 35,
          purgeGrams: 1,
          machineMinutes: 150,
          extrasCost: 0.65,
          packagingCost: 0.6,
          quantity: 4,
          setupMinutes: 15,
          laborMinutes: 4,
        },
      },
    ],
    workedExample: {
      heading: "HueForge swaps once per color—not once per layer",
      body: "Unlike multi-color 3D statues that flush filament hundreds of times, a 4-color HueForge only swaps once per color band (roughly 4–6 total purges, ~4g waste). Your main cost comes from 7–14 hour 0.08mm slow prints plus rigid protective cartons.",
    },
    pitfalls: [
      {
        title: "Pricing 0.08mm fine-layer duration like standard 0.20mm parts",
        detail:
          "A thin 2mm-thick HueForge panel still takes 25+ slow high-detail layers—run times rival tall figurines and tie up printers for full shifts.",
      },
      {
        title: "Omitting wall-mounting hardware, easels, and license allocations",
        detail:
          "3M Command strips, printed desktop stands, custom wood frames, and commercial artist royalties belong inside Extras Cost on every piece.",
      },
    ],
    faqs: [
      {
        q: "How much should a 200×200mm 3D printed HueForge painting cost?",
        a: "Unframed 200×200mm HueForge panels typically sell for $34–$48 on Etsy, while custom photo conversions or framed 250×250mm wall pieces sell for $55–$85+.",
      },
      {
        q: "Why is Purge Grams so low on HueForge compared to normal AMS prints?",
        a: "HueForge layers blend by Z-height transmission distance—so your AMS swaps filaments only 3 to 7 times per entire painting instead of hundreds of times.",
      },
      {
        q: "How should I charge for manual color pauses without an AMS?",
        a: "If you physically pause and swap 5–6 spools during a 7-hour print, add 10–15 extra Labor Minutes to compensate for staying near the machine.",
      },
      {
        q: "Can I add a wood or 3D-printed frame cost cleanly?",
        a: "Put bought shadowbox frames or extra printed frame grams/hardware directly into Extras Cost or Filament Grams.",
      },
      {
        q: "How do I account for Transmission Distance (TD) test prints and failed shading?",
        a: "Keep a 7%–10% Waste Buffer so occasional edge-warping or poorly matched spool colors never erase profit.",
      },
      {
        q: "What packaging protects thin 2mm HueForge sheets in transit?",
        a: "Use double-walled flat mailers or thin rigid boxes with bubble wrap—thin 2mm PLA edges crack easily if bent in transit.",
      },
    ],
    relatedSlugs: [
      "lithophane-3d-print-calculator",
      "multicolor-ams-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "3d-printing-cost-calculator",
    ],
  },
  {
    slug: "desk-cable-tray-headphone-stand-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Desk Organizers & Mounts",
    name: "3D Printed Desk Cable Tray & Tech Mount Price Calculator",
    title: "3D Printed Desk Cable Tray & Stand Price Calculator",
    description:
      "Calculate 3D printed under-desk cable tray, laptop dock, monitor riser, and headphone stand prices—factoring heavy filament, heat-set inserts, and clamps.",
    intro:
      "Price functional desktop setups, under-desk Secretlab/IKEA trays, headphone hooks, and vertical laptop docks—accounting for high-gram structural infill, brass threaded inserts, screws, and silicone grip pads.",
    quickAnswerLead:
      "Modeled benchmark for a structural vertical laptop stand or cable tray (195g PETG/PLA+, 6.5 hr print, 4 brass inserts + foam pads, 42% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Printed Under-Desk Mount / Stand",
      machinePreset: "fdm",
      filamentGrams: 195,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 23,
      packagingCost: 1.5,
      extrasCost: 1.15,
      wastePct: 7,
      machineMinutes: 390,
      machineHourlyRate: 1.75,
      setupMinutes: 8,
      laborMinutes: 8,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 42,
    },
    benchmarkHeading: "Desk mount, dock & cable tray pricing tiers",
    benchmarkIntro:
      "Compares compact headphone hooks against multi-piece under-desk trays and office studio setup kits.",
    benchmarkScenarios: [
      {
        label: "Vertical laptop dock / under-desk mount (195g)",
        note: "PETG structural walls + adhesive/foam strips",
        overrides: { quantity: 1 },
      },
      {
        label: "Clamp-on headphone & controller stand (260g)",
        note: "Printed screw bolt + TPU bumper pad + 8.5 hr run",
        overrides: {
          filamentGrams: 260,
          machineMinutes: 510,
          extrasCost: 0.9,
          laborMinutes: 10,
        },
      },
      {
        label: "Small under-desk router / Mac Mini bracket (95g)",
        note: "Wood screws + drywall anchors included",
        overrides: {
          filamentGrams: 95,
          machineMinutes: 210,
          extrasCost: 0.6,
          laborMinutes: 5,
        },
      },
      {
        label: "Startup / remote team bulk kit (10 identical trays)",
        note: "Direct B2B invoice · multi-plate run",
        overrides: {
          quantity: 10,
          setupMinutes: 15,
          laborMinutes: 6,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Heat-set inserts & cork/silicone pads turn plastic into hardware",
      body: "Installing four M4 brass heat-set inserts with a soldering iron and sticking die-cut neoprene pads inside a laptop slot adds $1.15 in hardware and 6–8 minutes of hands-on bench labor—turning a $4.50 plastic shell into a retail-ready $32+ office accessory.",
    },
    pitfalls: [
      {
        title: "Using brittle basic PLA for heavy clamp threads or warm laptops",
        detail:
          "Warm MacBook power bricks and Mac Studios soften standard PLA around 55°C; switch to PETG or ABS/ASA and budget 6%–8% extra print/waste time.",
      },
      {
        title: "Under-sizing corrugated boxes for bulky L-shaped trays",
        detail:
          "Large under-desk brackets occupy 10×8×5 boxes easily—account for carton cost and bubble wrap inside Packaging Cost.",
      },
    ],
    faqs: [
      {
        q: "How much do 3D printed under-desk mounts and laptop docks sell for?",
        a: "Custom router/Mac Mini brackets typically sell for $22–$32, while heavy clamp-on headphone stands and dual laptop docks sell for $34–$55.",
      },
      {
        q: "Where do M3/M4 bolts, 3M VHB tape, and rubber feet go?",
        a: "Sum all fasteners, brass heat-set inserts, screws, and adhesive strips inside Extras Cost, and add 3–8 minutes in Labor Minutes for soldering inserts and applying pads.",
      },
      {
        q: "Should desk brackets print in PETG or PLA+?",
        a: "PETG resists creep under continuous spring-clamp pressure and warm laptop vents far better than standard PLA—update Spool Price (~$22–$26/kg) accordingly.",
      },
      {
        q: "How do I price custom dimensions for an odd-sized audio interface?",
        a: "Increase Setup Minutes from 8 to 20–30 minutes to cover measuring calipers, adjusting parametric CAD brackets, and slicing a one-off fit.",
      },
      {
        q: "Can B2B office managers order bulk desk cable brackets?",
        a: "Yes—raise Quantity to 10–50 and switch Channel to Direct / Invoice or Shopify for office workstation rollouts.",
      },
      {
        q: "What infill and wall loops affect Filament Grams?",
        a: "4-wall perimeters with 25% gyroid infill make under-desk clamps rigid; check your slicer's exact filament weight and runtime before finalizing quotes.",
      },
    ],
    relatedSlugs: [
      "gridfinity-organizer-cost-calculator",
      "3d-printing-cost-calculator",
      "tpu-cf-nylon-print-cost-calculator",
      "shopify-vs-etsy-pricing-calculator",
    ],
  },
  {
    slug: "drone-fpv-rc-3d-print-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Drone, FPV & RC Parts",
    name: "3D Printed Drone, FPV & RC Part Pricing Calculator",
    title: "3D Printed Drone, FPV & RC Part Price Calculator",
    description:
      "Quote 95A TPU GoPro mounts, carbon-nylon drone skids, and RC crawler accessories—factoring slow flex print speeds, dry-box power, support removal, and kit bundles.",
    intro:
      "Price high-impact FPV drone canopies, GoPro action-cam cages, antenna tubes, and RC rock-crawler bumpers across slow-speed 95A TPU and stiff PA12-CF—including dry-box prep and custom multi-piece kit packs.",
    quickAnswerLead:
      "Modeled benchmark for a 42g 95A TPU FPV GoPro cage + antenna mount set (3.2 hr slow TPU print, $34/kg spool, support trimming, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "95A TPU FPV Drone Mount Kit",
      machinePreset: "fdm",
      filamentGrams: 42,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 34,
      packagingCost: 0.7,
      extrasCost: 0.65,
      wastePct: 10,
      machineMinutes: 190,
      machineHourlyRate: 2.0,
      setupMinutes: 8,
      laborMinutes: 9,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "FPV, drone & RC upgrade kit pricing",
    benchmarkIntro:
      "Compares single TPU GoPro cages against full 5-inch quad bumper kits, carbon-nylon mounts, and team race packs.",
    benchmarkScenarios: [
      {
        label: "Single 95A TPU GoPro cage + antenna tail",
        note: "42g flex TPU · 3.2 hr slow run · support clean",
        overrides: { quantity: 1 },
      },
      {
        label: "Complete 5\" quad protection kit (6 pieces)",
        note: "Arm guards, skid plates, GPS & RX mounts (95g)",
        overrides: {
          filamentGrams: 95,
          machineMinutes: 390,
          laborMinutes: 14,
          extrasCost: 0.85,
        },
      },
      {
        label: "PA12-CF rigid landing gear / RC gearbox mount",
        note: "$65/500g CF-nylon · hardened nozzle wear",
        overrides: {
          spoolGrams: 500,
          spoolPrice: 65,
          filamentGrams: 55,
          machineMinutes: 180,
          machineHourlyRate: 3.0,
          wastePct: 12,
        },
      },
      {
        label: "RC / drone club spares pack (8 sets)",
        note: "Direct / team order · bundled screws & straps",
        overrides: {
          quantity: 8,
          setupMinutes: 12,
          laborMinutes: 6,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "TPU cuts print speed in half and doubles support cleanup",
      body: "95A TPU prints cleanly at 35–60mm/s instead of 250mm/s PLA—turning a 42g GoPro mount into a 3+ hour job, followed by flush-cutting stubborn flexible supports and torch-kissing micro-strings so camera straps slide smoothly.",
    },
    pitfalls: [
      {
        title: "Forgetting 6–12 hour filament-drying electricity & moisture scrap",
        detail:
          "Wet TPU bubbles and strings severely, forcing reprints—budget 10%+ Waste Buffer and slightly higher Machine Hourly Rate for active heated-drybox feeding.",
      },
      {
        title: "Excluding M2/M3 standoff screws, zip-ties, and battery pads",
        detail:
          "FPV pilots gladly pay more for bolt-on kits; include stainless hardware and ND-filter gaskets in Extras Cost.",
      },
    ],
    faqs: [
      {
        q: "How much do 3D printed TPU FPV GoPro mounts and kits sell for?",
        a: "Single custom GoPro/Action TPU cages typically sell for $18–$26, while full 5-piece quad arm-guard and GPS kits sell for $28–$44.",
      },
      {
        q: "Why use 10% waste buffer for TPU and nylon drone parts?",
        a: "Supports stick fiercely to 95A TPU, and moisture pickup can ruin entire plates if filament isn't kept inside an active dry box.",
      },
      {
        q: "Should RC crawler bumpers in PA6-CF or PETG cost more?",
        a: "Yes—CF-nylon uses $55–$75 per 500g spools and wears out steel nozzles faster, requiring higher Spool Price and Machine Hourly Rate.",
      },
      {
        q: "Where do M3 longer motor screws or captive nuts go?",
        a: "Include all included screws, washers, or battery grip pads inside Extras Cost so hardware margins stay protected.",
      },
      {
        q: "How much time should I budget for TPU post-processing?",
        a: "Cutting flexible tree supports and smoothing lens rings with a quick heat gun pass easily takes 6–12 minutes per cage.",
      },
      {
        q: "Can racers buy multi-pack spare arm guards?",
        a: "Yes—setting Quantity to 4 or 8 lets you price crash-spare bundles cleanly while amortizing setup time.",
      },
    ],
    relatedSlugs: [
      "tpu-cf-nylon-print-cost-calculator",
      "automotive-bracket-3d-print-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "creality-k1-k2-cost-calculator",
    ],
  },
  {
    slug: "aquarium-hydroponic-3d-print-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Aquarium & Hydroponics",
    name: "Aquarium, Terrarium & Hydroponic 3D Print Calculator",
    title: "Aquarium & Hydroponic 3D Print Price Calculator",
    description:
      "Quote reef-safe PETG frag racks, betta caves, spray bars, and hydroponic net cups—accounting for 100% dense sinking walls, food-safe spools, and suction cups.",
    intro:
      "Price reef-safe PETG and ABS aquarium caves, filter baffles, coral frag racks, and vertical hydroponic tower pods—modeling 100% solid sink infill, aquarium-grade suction cups/magnets, and waterproof testing.",
    quickAnswerLead:
      "Modeled benchmark for a 130g 100%-infill reef-safe PETG aquarium cave or baffle (5.5 hr run, virgin PETG, suction cups, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Aquarium-Safe PETG Filter Baffle / Cave",
      machinePreset: "fdm",
      filamentGrams: 130,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 24,
      packagingCost: 1.25,
      extrasCost: 1.4,
      wastePct: 8,
      machineMinutes: 330,
      machineHourlyRate: 1.65,
      setupMinutes: 8,
      laborMinutes: 6,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Aquarium & hydroponic print quotes by weight & hardware",
    benchmarkIntro:
      "Shows unit prices across sunken substrate caves, magnetic coral frag racks, and bulk vertical hydroponic cups.",
    benchmarkScenarios: [
      {
        label: "100%-infill sunken shrimp / pleco cave (130g)",
        note: "Zero-float solid PETG · 5.5 hr print",
        overrides: { quantity: 1 },
      },
      {
        label: "Magnetic reef coral frag rack (epoxy magnets)",
        note: "Encapsulated waterproof N52 magnets ($4.20 extras)",
        overrides: {
          filamentGrams: 95,
          extrasCost: 4.2,
          machineMinutes: 240,
          laborMinutes: 9,
        },
      },
      {
        label: "Fluval / rimless tank flow diffuser + spray bar",
        note: "Snap-fit precision · suction cups included",
        overrides: {
          filamentGrams: 65,
          extrasCost: 0.9,
          machineMinutes: 170,
          laborMinutes: 5,
        },
      },
      {
        label: "Hydroponic tower net-pot 12-pack (food-safe PETG)",
        note: "22g per cup · 12-up plate · Direct grower batch",
        overrides: {
          filamentGrams: 22,
          extrasCost: 0.05,
          packagingCost: 0.35,
          machineMinutes: 45,
          quantity: 12,
          laborMinutes: 2,
        },
      },
    ],
    workedExample: {
      heading: "Dense 100%-infill prints take twice the filament & runtime",
      body: "An ordinary hollow 15% infill cave floats straight to the top of a fish tank. Switching to 95%–100% solid infill with un-dyed virgin PETG jumps plastic from ~55g to 130g+ and extends print duration over 5 hours.",
    },
    pitfalls: [
      {
        title: "Forgetting reef-safe epoxy sealing on encapsulated N52 magnets",
        detail:
          "Bare neodymium magnets rust and poison shrimp/coral tanks fast—include waterproof silicone/epoxy potting and magnet costs in Extras Cost.",
      },
      {
        title: "Pricing hydro tower modular sets with single-cup shipping overhead",
        detail:
          "Selling 6-packs and 12-packs of hydroponic net cups spreads shipping boxes and Etsy fees smoothly while increasing average cart value.",
      },
    ],
    faqs: [
      {
        q: "How much should 3D printed aquarium baffles and caves sell for?",
        a: "Tank filter baffles and sunken shrimp caves typically sell for $18–$29 on Etsy, while magnetic coral frag racks and custom rimless overflow boxes sell for $28–$55+.",
      },
      {
        q: "Which filament is safest for freshwater fish, shrimp, and reef tanks?",
        a: "Pure un-pigmented or food-grade virgin PETG (and unmodified ABS/ASA) resist water breakdown safely without leaching dyes or hydrolyzing like standard PLA.",
      },
      {
        q: "Why does 100% solid infill matter for submerged aquarium decor?",
        a: "PLA and PETG have ~1.24–1.27 g/cm³ density—solid walls sink naturally without trapping stagnant air bubbles inside hollow gyroid pockets.",
      },
      {
        q: "Where do suction cups, rubber grommets, and reef-safe magnets go?",
        a: "Sum silicone suction cups, O-rings, and coated magnets inside Extras Cost and add 3–6 minutes to Labor Minutes for fitting and testing.",
      },
      {
        q: "How do I quote multi-tier hydroponic garden tower kits?",
        a: "Calculate per-module weight (often 180g–260g per tower ring) and set Quantity to 4–8 modules so customers get accurate bundled pricing.",
      },
      {
        q: "Does slow PETG printing require a higher failure buffer?",
        a: "Budget 8% Waste Buffer for PETG stringing cleanup, oozing blobs, or warped flat tank lids.",
      },
    ],
    relatedSlugs: [
      "3d-printed-planter-calculator",
      "3d-printing-cost-calculator",
      "3d-print-batch-quote-calculator",
      "prusa-mk4s-xl-cost-calculator",
    ],
  },
  {
    slug: "architectural-topographic-model-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Architectural & Topo Models",
    name: "3D Printed Architectural & Topographic Model Calculator",
    title: "3D Architectural & Topographic Model Price Calculator",
    description:
      "Quote large multi-day 3D printed architectural scale models and mountain contour maps—modeling 24–48h runs, wood frames, GIS/STL cleanup, and shipping crates.",
    intro:
      "Price developer architectural massing models, real-estate site plans, and custom USGS topographic mountain reliefs—covering 20–45 hour multi-tile print runs, DEM-to-STL terrain prep, stained frames, and foam crating.",
    quickAnswerLead:
      "Modeled benchmark for an 8×10 framed topographic relief map or building scale tile (290g matte white PLA, 16 hr print, 35 min GIS/CAD prep, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Topographic Map / Architectural Model",
      machinePreset: "fdm",
      filamentGrams: 290,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 23,
      packagingCost: 3.5,
      extrasCost: 6.5,
      wastePct: 10,
      machineMinutes: 960,
      machineHourlyRate: 2.0,
      setupMinutes: 35,
      laborMinutes: 25,
      laborHourlyRate: 35,
      quantity: 1,
      channel: "direct",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Architectural & terrain scale model quotes",
    benchmarkIntro:
      "Compares Etsy framed peak reliefs against multi-tile commercial real-estate site models and multi-color lake depth maps.",
    benchmarkScenarios: [
      {
        label: "8×10 framed mountain topo relief (Direct)",
        note: "290g matte PLA · $6.50 wood frame · 16h print",
        overrides: { quantity: 1, channel: "direct" },
      },
      {
        label: "Same framed topo map listed on Etsy",
        note: "Includes Etsy US 9.5% + fixed fee margin",
        overrides: { quantity: 1, channel: "etsy" },
      },
      {
        label: "Commercial multi-building site model (4 tiled plates)",
        note: "1.1kg total · 44 hr print · acrylic base + assembly",
        overrides: {
          filamentGrams: 1100,
          machineMinutes: 2640,
          extrasCost: 24.0,
          packagingCost: 12.0,
          setupMinutes: 90,
          laborMinutes: 75,
          laborHourlyRate: 45,
        },
      },
      {
        label: "Bathymetric multi-color lake contour print (AMS)",
        note: "220g + 25g depth swaps · 18h high-detail run",
        overrides: {
          machinePreset: "fdm_multicolor",
          machineHourlyRate: 2.5,
          filamentGrams: 220,
          purgeGrams: 25,
          machineMinutes: 1080,
          channel: "etsy",
        },
      },
    ],
    workedExample: {
      heading: "DEM contour prep & framing outweigh filament cost 8-to-1",
      body: "290g of matte white architectural PLA costs ~$6.67. Extracting USGS elevation data, exaggerating vertical Z-scale cleanly, running a 16-hour fine-layer print, glueing onto stained walnut framing, and packing foam corners adds over $50 in real skilled labor and hardware.",
    },
    pitfalls: [
      {
        title: "Charging generic craft rates for developer/architect client work",
        detail:
          "Commercial engineering firms expect $35–$60/hr CAD prep rates and high reliability—raise Labor Hourly Rate and Setup Minutes accordingly.",
      },
      {
        title: "Leaving multi-day corner warping or seam mismatch unbuffered",
        detail:
          "A single lifted tile edge at hour 14 ruins a full multi-plate architectural base; hold 10%–12% Waste Buffer.",
      },
    ],
    faqs: [
      {
        q: "How much should a custom 3D printed topographic mountain map cost?",
        a: "Framed 8×10 or 10×10 custom peak or ski-resort topo maps typically sell for $85–$145 on Etsy, while multi-tile architectural presentation models for developers run $250–$900+.",
      },
      {
        q: "How should I price multi-plate commercial architectural models?",
        a: "Sum filament grams and total print minutes across all plates (e.g., 1,100g and 2,640 minutes), and include acrylic display bases plus glue/sanding time.",
      },
      {
        q: "Why is Setup Minutes 35+ minutes on custom elevation maps?",
        a: "Pulling clean GIS/DEM tiles, bounding coordinates accurately, building clean base skirts, and confirming crop boundaries with buyers takes 30–60 minutes.",
      },
      {
        q: "Which filament looks best for museum-style architectural massing models?",
        a: "Matte chalk white, marble PLA, or cool architectural gray hides 0.12mm layer lines gracefully under gallery lighting.",
      },
      {
        q: "Where should wood shadowbox frames and brass nameplates go?",
        a: "Combine wood frames, backing boards, brass plaques, and mounting glue inside Extras Cost.",
      },
      {
        q: "How do I protect fragile scale trees and spires during shipping?",
        a: "Use double-boxed cartons with cut-to-fit foam sheets inside Packaging Cost—never ship scale buildings in thin bubble mailers.",
      },
    ],
    relatedSlugs: [
      "cad-modeling-prototyping-quote-calculator",
      "hueforge-filament-painting-calculator",
      "prusa-mk4s-xl-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
    ],
  },
  {
    slug: "tabletop-terrain-mini-base-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Terrain & Mini Bases",
    name: "3D Printed Tabletop Terrain & Miniature Base Calculator",
    title: "3D Printed Tabletop Terrain & Mini Base Price Calculator",
    description:
      "Compare FDM castle/dungeon ruin pricing against MSLA resin miniature base plates—modeling multi-plate build sets, support cleanup, magnetizing, and STL licensing.",
    intro:
      "Price D&D modular dungeon tiles, sci-fi wargaming ruins, and 25mm–100mm textured miniature bases across bulk FDM filament plates and ultra-crisp MSLA resin wash-and-cure batches.",
    quickAnswerLead:
      "Modeled benchmark for a 10-piece FDM dungeon wall/ruin set (240g PLA, 9 hr plate, commercial STL royalty, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Tabletop Wargaming Terrain Building Set",
      machinePreset: "fdm",
      filamentGrams: 240,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 20,
      packagingCost: 1.6,
      extrasCost: 1.25,
      wastePct: 8,
      machineMinutes: 540,
      machineHourlyRate: 1.6,
      setupMinutes: 8,
      laborMinutes: 10,
      laborHourlyRate: 24,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "FDM terrain sets vs. resin miniature base plate pricing",
    benchmarkIntro:
      "Compare large multi-piece FDM building sets against detailed MSLA resin miniature bases and single custom bosses.",
    benchmarkScenarios: [
      {
        label: "FDM gothic ruin / tavern building set (240g)",
        note: "9 hr overnight plate · $1.25 merchant STL alloc.",
        overrides: { quantity: 1 },
      },
      {
        label: "Resin textured 32mm bases (20-pack MSLA plate)",
        note: "190ml tough resin · 3.5 hr cure · IPA wash & trim",
        overrides: {
          printProcess: "resin",
          machinePreset: "resin",
          resinMl: 190,
          bottleMl: 1000,
          bottlePrice: 32,
          extrasCost: 1.9,
          machineMinutes: 210,
          machineHourlyRate: 3.0,
          laborMinutes: 18,
          wastePct: 10,
        },
      },
      {
        label: "Large multi-tier dragon encounter centerpiece (FDM)",
        note: "520g PLA · 19 hr total · glued multi-part trim",
        overrides: {
          filamentGrams: 520,
          machineMinutes: 1140,
          laborMinutes: 22,
          packagingCost: 2.5,
          extrasCost: 2.0,
        },
      },
      {
        label: "Full tabletop tournament table bundle (6 terrain sets)",
        note: "Direct club/store invoice · shared merchant fee",
        overrides: {
          quantity: 6,
          setupMinutes: 16,
          laborMinutes: 7,
          channel: "direct",
        },
      },
    ],
    workedExample: {
      heading: "Resin mini cleanup & IPA consumables exceed raw resin cost",
      body: "On an MSLA plate of 20 textured miniature bases, resin itself costs ~$6.08, yet peeling 150 delicate tree supports, running 2-stage IPA alcohol baths, wearing nitrile gloves, and UV-curing adds nearly $2 in consumables and 15–20 minutes of gloved cleanup.",
    },
    pitfalls: [
      {
        title: "Under-counting merchant license fees across small terrain add-ons",
        detail:
          "Wargaming STL merchants typically pay $15–$50/mo per creator tier—allocate $0.75–$2.00 per order inside Extras Cost.",
      },
      {
        title: "Overlooking bottom-magnet slots and hollowing drainage on resin pieces",
        detail:
          "Gluing 5×2mm magnets under bases or rinsing hollow terrain interiors cleanly adds 5–10 minutes of bench work per batch.",
      },
    ],
    faqs: [
      {
        q: "How much should 3D printed D&D terrain and wargaming buildings sell for?",
        a: "Single mid-size FDM ruins or cottages typically sell for $28–$45 on Etsy, while full multi-building tournament table bundles sell for $110–$240+.",
      },
      {
        q: "Should miniature bases print in FDM or MSLA resin?",
        a: "Textured cobblestone, skull, or sci-fi bases look dramatically sharper in MSLA resin (switching Print Process to Resin above), while large modular terrain tiles are far cheaper in FDM PLA.",
      },
      {
        q: "How do I price primer coat or dry-brushed tabletop terrain?",
        a: "Add filler primer/spray paint cost inside Extras Cost and include 12–20 minutes of masking/painting inside Labor Minutes.",
      },
      {
        q: "What waste buffer protects against snapped resin spears or warped tiles?",
        a: "Use 7%–8% on FDM terrain plates and 10%–12% on MSLA resin batches where thin sword tips or base rims occasionally stick to ACF film.",
      },
      {
        q: "Can game stores order wholesale terrain packs?",
        a: "Yes—use Quantity 6–20 and switch Channel to Direct / Invoice or Faire Wholesale to quote local hobby shops reliably.",
      },
      {
        q: "Where do magnets and felt pads go for tournament bases?",
        a: "Enter N52 disc magnet pack costs inside Extras Cost and magnet-glueing time in Labor Minutes.",
      },
    ],
    relatedSlugs: [
      "resin-print-cost-calculator",
      "anycubic-photon-resin-cost-calculator",
      "elegoo-saturn-resin-cost-calculator",
      "dice-tower-board-game-insert-calculator",
    ],
  },
  {
    slug: "automotive-bracket-3d-print-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Automotive & Shop Jigs",
    name: "Automotive Clips, Brackets & Shop Jig 3D Print Calculator",
    title: "Automotive Brackets & Shop Jig 3D Print Calculator",
    description:
      "Quote high-temp ASA, ABS, and CF-nylon car gauge pods, console brackets, and shop jigs—factoring heated chamber draw, nozzle wear, and brass inserts.",
    intro:
      "Price heat-resistant car console gauge pods, vintage trim clips, vanlife mounts, and woodworking track-saw jigs using enclosed ASA/PA6-GF filaments, chamber heating wattage, and hardened hardware extras.",
    quickAnswerLead:
      "Modeled benchmark for an enclosed ASA/ABS car gauge pod or console bracket (115g ASA, 4.5 hr heated chamber print, brass inserts, 45% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Heat-Resistant ASA Automotive Bracket",
      machinePreset: "fdm",
      filamentGrams: 115,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 32,
      packagingCost: 1.3,
      extrasCost: 1.5,
      wastePct: 12,
      machineMinutes: 270,
      machineHourlyRate: 2.5,
      setupMinutes: 12,
      laborMinutes: 10,
      laborHourlyRate: 30,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Automotive & workshop fixture pricing benchmarks",
    benchmarkIntro:
      "Shows why enclosed high-temp plastics, test fitting, and stainless hardware shift pricing well above basic PLA decor.",
    benchmarkScenarios: [
      {
        label: "ASA dash gauge pod / cupholder insert (1 unit)",
        note: "115g UV/heat-proof ASA · 12% warp buffer",
        overrides: { quantity: 1 },
      },
      {
        label: "Woodworking / Festool track-saw shop jig",
        note: "160g PETG/ASA + T-track bolts & knobs ($2.80)",
        overrides: {
          filamentGrams: 160,
          spoolPrice: 28,
          extrasCost: 2.8,
          machineMinutes: 340,
          wastePct: 8,
        },
      },
      {
        label: "Glass-filled nylon (PA6-GF) under-hood bracket",
        note: "$62/500g engineering spool · 100°C anneal",
        overrides: {
          spoolGrams: 500,
          spoolPrice: 62,
          filamentGrams: 85,
          machineMinutes: 260,
          machineHourlyRate: 3.5,
          laborMinutes: 15,
          wastePct: 15,
        },
      },
      {
        label: "Classic car restoration club batch (10 trim clips)",
        note: "Direct / Shopify · shared jig & hardware kit",
        overrides: {
          filamentGrams: 28,
          machineMinutes: 65,
          extrasCost: 0.4,
          quantity: 10,
          setupMinutes: 20,
          laborMinutes: 4,
          channel: "shopify",
        },
      },
    ],
    workedExample: {
      heading: "Dashboard heat & enclosed-chamber scrap justify 12%+ buffers",
      body: "Inside a summer car cabin, dashboards hit 75°C–90°C—meaning PLA melts immediately. Printing real ASA or PA-GF requires 100°C beds, slower speeds, dry-box prep, and acetone/vapor smoothing or brass heat-set inserts, pushing real shop costs far higher than decorative trinkets.",
    },
    pitfalls: [
      {
        title: "Priced-down PLA shop rates applied to 100°C bed-temp materials",
        detail:
          "ASA and PA-GF double heated-bed electricity, degrade PEI sheets faster, and warp far more often—use $2.50–$4.00/hr machine rates and 12%–15% Waste Buffer.",
      },
      {
        title: "Omission of vapor smoothing, brim filing, or stainless M5 hardware",
        detail:
          "Car enthusiasts expect crisp OEM fitment; include deburring, stainless screws, and foam anti-rattle tape inside Extras Cost and Labor Minutes.",
      },
    ],
    faqs: [
      {
        q: "How much should 3D printed automotive brackets and gauge pods cost?",
        a: "Custom ASA console brackets and gauge pods commonly sell for $28–$55, while glass-filled nylon under-hood mounts and heavy workshop router jigs range from $45–$95.",
      },
      {
        q: "Why should car interior prints use ASA or ABS instead of PLA or PETG?",
        a: "Standard PLA softens around 55°C and PETG around 75°C—black parked dashboards routinely exceed 80°C, making UV-stable ASA or PA-GF mandatory for summer longevity.",
      },
      {
        q: "Do enclosed CoreXY printers (X1C, K1 Max) change automotive hourly cost?",
        a: "Enclosed beds use ~180–240W continuously for heated beds and wear HEPA carbon filters steadily—use $2.25–$3.50/hr Machine Hourly Rate.",
      },
      {
        q: "How do I account for custom scan/caliper measurement on rare classic cars?",
        a: "Raise Setup Minutes to 30–60+ minutes when reverse-engineering a broken OEM trim clip or console cutout from customer measurements.",
      },
      {
        q: "Should T-bolts, wing nuts, and EPDM rattle tape be included?",
        a: "Yes—bundle exact mounting bolts and foam anti-vibration strips inside Extras Cost so the part installs straight out of the box.",
      },
      {
        q: "Can I quote small mechanic or car-club batches cleanly?",
        a: "Raise Quantity to 10–25 and switch Channel to Shopify or Direct / Invoice to quote restoration forums and speed shops profitably.",
      },
    ],
    relatedSlugs: [
      "tpu-cf-nylon-print-cost-calculator",
      "creality-k1-k2-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "cad-modeling-prototyping-quote-calculator",
    ],
  },
  {
    slug: "cad-modeling-prototyping-quote-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "CAD & Rapid Prototyping",
    name: "CAD Modeling & Rapid Prototyping Client Quote Calculator",
    title: "CAD Modeling & Rapid Prototyping Quote Calculator",
    description:
      "Quote end-to-end Fusion 360 / SolidWorks CAD design plus functional 3D prototype prints—combining engineering hourly billing, test iterations, and express delivery.",
    intro:
      "Combine engineering CAD design hours, 2–3 iterative test prints, machine runtime, and physical client delivery into one clear quote—built for freelance designers, invention prototypes, and replacement-part jobs.",
    quickAnswerLead:
      "Modeled benchmark for a custom designed enclosure prototype (2 hrs CAD/slicing setup at $55/hr, 140g PETG/ASA test + final prints, 20% iteration buffer, 40% margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Custom CAD Design + 3D Printed Prototype",
      machinePreset: "fdm",
      filamentGrams: 140,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 28,
      packagingCost: 2.0,
      extrasCost: 1.5,
      wastePct: 20,
      machineMinutes: 360,
      machineHourlyRate: 3.0,
      setupMinutes: 120,
      laborMinutes: 20,
      laborHourlyRate: 55,
      quantity: 1,
      channel: "direct",
      targetMarginPct: 40,
    },
    benchmarkHeading: "CAD + prototype service quotes by project complexity",
    benchmarkIntro:
      "Shows how Fusion 360 / SolidWorks modeling time dominates material cost on custom engineering engagements.",
    benchmarkScenarios: [
      {
        label: "Simple broken bracket reverse-engineer (1.5 hr CAD)",
        note: "90 min modeling · 75g PETG · Direct invoice",
        overrides: {
          filamentGrams: 75,
          machineMinutes: 180,
          setupMinutes: 90,
          laborMinutes: 15,
          wastePct: 15,
        },
      },
      {
        label: "Electronic PCB snap-fit enclosure (2.5 hr CAD)",
        note: "2 test fits built into 25% waste · 150 min design",
        overrides: {
          setupMinutes: 150,
          wastePct: 25,
          laborMinutes: 25,
          extrasCost: 2.5,
        },
      },
      {
        label: "10-unit pilot production run (CAD + 10 housings)",
        note: "Amortizes $165 CAD setup across 10 delivered enclosures",
        overrides: {
          quantity: 10,
          setupMinutes: 180,
          laborMinutes: 12,
          wastePct: 10,
        },
      },
      {
        label: "High-detail SLA resin functional prototype",
        note: "220ml engineering resin · $75/L bottle",
        overrides: {
          printProcess: "resin",
          machinePreset: "resin",
          resinMl: 220,
          bottleMl: 1000,
          bottlePrice: 75,
          machineHourlyRate: 5.0,
          machineMinutes: 300,
          laborMinutes: 30,
        },
      },
    ],
    workedExample: {
      heading: "Separating CAD engineering rate from machine billing",
      body: "An inventor enclosure might consume only $3.92 in PETG filament, yet taking caliper measurements, modeling snap latches in Fusion 360 (120 minutes at $55/hr), and printing two fit-check iterations (20% waste buffer) drives true delivery cost above $145 before profit.",
    },
    pitfalls: [
      {
        title: "Charging craft-hobby $20/hr rates for parametric CAD modeling",
        detail:
          "3D engineering software expertise, caliper tolerance checks, and IP/STEP delivery warrant $45–$85+/hr Labor Hourly Rate—never price design like basic bed clearing.",
      },
      {
        title: "Absorbing v1 & v2 tolerance test prints out of your own pocket",
        detail:
          "Snap-fits, press-fit bearings, and threads routinely require 1–2 test coupons; set Waste Buffer to 15%–25% so iteration time and plastic are automatically billed.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge for CAD design plus 3D printing a prototype?",
        a: "Simple replacement brackets typically run $95–$165 total, while custom multi-part electronic enclosures or invention prototypes commonly range from $180–$450+ depending on CAD hours.",
      },
      {
        q: "How do I bill iterative test prints in this calculator?",
        a: "Use a 15%–25% Waste Buffer to automatically add fractional material and machine time for fit-check revisions—or double Filament Grams and Machine Minutes for major 2-revision milestones.",
      },
      {
        q: "Should I hand over raw STL/STEP files at the same price as physical prints?",
        a: "Many CAD shops charge an optional IP-release buyout inside Extras Cost if clients also want native STEP/Fusion 360 source files for future injection molding.",
      },
      {
        q: "What hourly rate should I enter for CAD setup?",
        a: "Freelance mechanical/3D CAD work in the US typically bills $45–$90/hr ($55/hr default above), separate from your $2–$5/hr unattended machine rate.",
      },
      {
        q: "How does pilot batching (Quantity 10–25) lower unit cost for clients?",
        a: "Keeping Setup Minutes at 180 and increasing Quantity to 10 shows your client an exact amortized price break for small-batch pilot runs.",
      },
      {
        q: "Can I copy an itemized client estimate right from this tool?",
        a: "Yes—enter your shop and client details at the bottom of the calculator to copy a plain-text quote or print/save a clean PDF proposal.",
      },
    ],
    relatedSlugs: [
      "3d-print-batch-quote-calculator",
      "automotive-bracket-3d-print-calculator",
      "tpu-cf-nylon-print-cost-calculator",
      "prusa-mk4s-xl-cost-calculator",
    ],
  },
];
