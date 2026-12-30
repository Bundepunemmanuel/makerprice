export const BATCH2_CALCULATOR_PAGES = [
  {
    slug: "engraved-ornament-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Laser Ornaments",
    name: "Laser Engraved Ornament Pricing & Batch Calculator",
    title: "Laser Engraved Ornament Price & Batch Quote Calculator",
    description:
      "Quote wooden, Baltic birch, and acrylic Christmas ornaments with nested sheet costs, twine/ribbon prep, multi-pack Etsy pricing, and bulk family sets.",
    intro:
      "Calculate single, 3-pack, and full-sheet holiday ornament pricing across Baltic birch, basswood, and mirrored acrylic—including ribbon tying, gift envelopes, and holiday Etsy fees.",
    quickAnswerLead:
      "Modeled benchmark for a 3.5-inch nested wood or acrylic ornament ($0.95 blank, 4 min laser cut, ribbon prep, 10 min design setup, 45% target margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Laser Engraved Christmas Ornament",
      machinePreset: "co2",
      blankCost: 0.95,
      packagingCost: 0.55,
      extrasCost: 0.2,
      wastePct: 6,
      machineMinutes: 4,
      machineHourlyRate: 18,
      setupMinutes: 10,
      laborMinutes: 3,
      laborHourlyRate: 26,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Ornament quote comparison: singles vs. bundles (45% margin)",
    benchmarkIntro:
      "Auto-computed unit and set quotes showing how bundling 3-packs and corporate holiday orders transforms net profit.",
    benchmarkScenarios: [
      {
        label: "Personalized 1-layer wood ornament (1 unit)",
        note: "$0.95 birch cut · custom family name",
        overrides: { quantity: 1 },
      },
      {
        label: "Multi-layer 3D stained ornament (1 unit)",
        note: "$1.80 two-layer wood · glue & stain",
        overrides: {
          blankCost: 1.8,
          extrasCost: 0.45,
          machineMinutes: 7,
          laborMinutes: 6,
        },
      },
      {
        label: "Family set bundle (4 ornaments)",
        note: "Shared setup & shipping mailer",
        overrides: { quantity: 4, setupMinutes: 14, laborMinutes: 2.5 },
      },
      {
        label: "Realtor / church holiday batch (50 units)",
        note: "Identical logo · nested full-sheet run",
        overrides: {
          quantity: 50,
          packagingCost: 0.3,
          setupMinutes: 15,
          laborMinutes: 1.5,
        },
      },
    ],
    workedExample: {
      heading: "Single-layer cut vs. 3-layer painted ornament math",
      body: "A single-layer Baltic birch ornament takes 4 minutes to cut/score and 3 minutes to tie twine. Adding a stained walnut backer, white painted trees, and 3M adhesive doubles cut time and jumps hands-on assembly from 3 minutes to 7 minutes per piece.",
    },
    pitfalls: [
      {
        title: "Leaving twine, beads, and velvet bags uncounted",
        detail:
          "Jute cord, wooden accent beads, and kraft gift sleeves add $0.25–$0.65 per ornament and 60+ seconds of stringing time.",
      },
      {
        title: "Keeping the same setup timer for custom family names",
        detail:
          "Re-typing 6 pets and 4 kids per custom tree ornament requires 8–12 minutes of proofing—keep Setup Minutes realistic on singles.",
      },
    ],
    faqs: [
      {
        q: "What do personalized laser engraved ornaments usually sell for?",
        a: "Single-layer personalized wooden ornaments commonly sell for $14–$22 on Etsy, while intricate 2- to 3-layer painted or mirrored-acrylic ornaments often range from $22–$34.",
      },
      {
        q: "How many 3.5-inch ornaments fit on a 12×20 Baltic birch sheet?",
        a: "Efficient nesting yields about 15–18 single-layer ornaments per 12×20 sheet—cutting raw material cost down to roughly $0.45–$0.95 each.",
      },
      {
        q: "Does selling 3-pack or 5-pack ornament sets improve profit?",
        a: "Yes—combining ornaments into one checkout spreads Etsy's $0.25 processing fixed fee, setup time, and rigid mailer cost across 3–5 units.",
      },
      {
        q: "Should I apply wood glue or 3M adhesive sheets on layered ornaments?",
        a: "3M 467MP/300LSE transfer tape speeds up assembly dramatically compared to clamping PVA glue; include tape sheet cost inside Extras Cost.",
      },
      {
        q: "What machine works fastest for holiday ornament batches?",
        a: "A 40W–80W CO₂ gantry cuts 3mm Baltic birch and clear/mirrored acrylic 2×–4× faster than a diode laser, letting you run full honeycomb sheets overnight.",
      },
      {
        q: "When should I quote wholesale holiday ornaments to realtors or schools?",
        a: "Switch Channel to Direct / Invoice and raise Quantity to 25–100 to verify your tiered discount price still earns full hourly wages.",
      },
    ],
    relatedSlugs: [
      "baltic-birch-laser-cutting-calculator",
      "acrylic-sign-pricing-calculator",
      "bulk-laser-quote-calculator",
      "craft-fair-pricing-calculator",
    ],
  },
  {
    slug: "glassware-rotary-engraving-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Glassware Rotary",
    name: "Engraved Glassware & Pint Glass Pricing Calculator",
    title: "Laser Engraved Glassware & Pint Glass Calculator",
    description:
      "Price rotary-engraved pint glasses, wine stems, whiskey rocks glasses, and decanters with damp-towel prep, breakage buffer, foam boxes, and Etsy fees.",
    intro:
      "Rotary glassware carries shatter risk during chuck clamping, laser thermal shock, and parcel transit. Model pint glasses, stemless wine glasses, and heavy barware sets accurately below.",
    quickAnswerLead:
      "Modeled quote for one custom rotary-engraved pint or rocks glass ($2.80 glass blank, 10 min CO₂/UV run, 16 min rotary setup, damp-towel prep, 12% shatter buffer):",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Pint / Rocks Glass",
      machinePreset: "co2",
      blankCost: 2.8,
      packagingCost: 2.25,
      extrasCost: 0.4,
      wastePct: 12,
      machineMinutes: 10,
      machineHourlyRate: 18,
      setupMinutes: 16,
      laborMinutes: 8,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Engraved glassware quote table (45% margin)",
    benchmarkIntro:
      "Compare single custom whiskey glasses, stemmed wine sets, and brewery pint-glass runs.",
    benchmarkScenarios: [
      {
        label: "Single engraved rocks glass (1 glass)",
        note: "$2.80 blank · 16 min rotary chuck setup",
        overrides: { quantity: 1 },
      },
      {
        label: "Bridesmaid wine glasses (Set of 4)",
        note: "Shared rotary setup across 4 glasses",
        overrides: { quantity: 4, setupMinutes: 18, laborMinutes: 7 },
      },
      {
        label: "Decanter + 2 glasses gift set",
        note: "$14 blanks · double chuck change · foam box",
        overrides: {
          blankCost: 14,
          packagingCost: 4.5,
          extrasCost: 0.75,
          machineMinutes: 22,
          setupMinutes: 25,
          laborMinutes: 14,
          quantity: 1,
        },
      },
      {
        label: "Taproom / brewery batch (24 pints)",
        note: "Same logo · roller rotary speed batch",
        overrides: {
          blankCost: 2.1,
          packagingCost: 0.65,
          extrasCost: 0.25,
          machineMinutes: 8,
          setupMinutes: 20,
          laborMinutes: 4.5,
          wastePct: 8,
          quantity: 24,
        },
      },
    ],
    workedExample: {
      heading: "Why glass needs a 10%–15% breakage & shatter buffer",
      body: "Uneven glass wall thickness, chipped rims out of the wholesale case, excessive chuck tension, or courier drops break more pieces than wood or metal. Setting Waste Buffer to 12% and budgeting $2.25+ for double-walled bubble mailers prevents negative orders.",
    },
    pitfalls: [
      {
        title: "Forgetting chuck swaps & dish-soap/towel masking",
        detail:
          "Applying wet paper towels or dish soap to prevent micro-shattering and then washing/drying every glass adds 4–6 minutes per piece.",
      },
      {
        title: "Under-packing fragile stemware for shipping",
        detail:
          "Wine stems snap easily in poly bags—always price corrugated dividers, kraft peanuts, or molded foam inserts.",
      },
    ],
    faqs: [
      {
        q: "How do shops price laser engraved pint or whiskey glasses?",
        a: "Single personalized rocks or pint glasses typically sell for $24–$38 online once rotary prep and fragile-box packaging are covered, while 4-piece sets commonly run $65–$95.",
      },
      {
        q: "Can a standard blue diode laser engrave clear glassware?",
        a: "Not directly—blue diode beams pass through clear glass unless you coat it with tempera paint, black masking tape, or marking spray. CO₂ and UV lasers mark glass directly.",
      },
      {
        q: "How much extra cost does Cermark or tempera coating add?",
        a: "Brushing tempera paint adds ~$0.15 and 2 minutes of wash time; laser marking sprays on bare metal/glass can add $0.75–$2.00 per piece in Extras Cost.",
      },
      {
        q: "What waste percentage should I budget for laser glassware?",
        a: "Budget 10%–15% for tapered wine stems and heavy decanters, and 6%–10% for straight-walled cylindrical pint glasses.",
      },
      {
        q: "Is roller rotary or chuck rotary better for batches?",
        a: "For straight pint glasses, roller rotaries swap glasses in seconds—dropping Labor Minutes per unit sharply on 24–48 unit brewery orders.",
      },
      {
        q: "Should I price glassware with free shipping on Etsy?",
        a: "Glass weighs heavily and ships in medium boxes ($8–$14 postage). Either charge calculated shipping separately or enter buyer-paid shipping in the calculator so Etsy's percentage fee on postage stays covered.",
      },
    ],
    relatedSlugs: [
      "tumbler-engraving-calculator",
      "wedding-favor-engraving-calculator",
      "bulk-laser-quote-calculator",
      "omtech-co2-laser-rate-calculator",
    ],
  },
  {
    slug: "charcuterie-board-engraving-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Charcuterie Boards",
    name: "Charcuterie & Epoxy Wood Board Pricing Calculator",
    title: "Charcuterie & Epoxy Board Engraving Price Calculator",
    description:
      "Calculate pricing for large custom charcuterie boards, epoxy river inlays, resin pours, sanding, food-safe oil curing, and luxury realtor gift sets.",
    intro:
      "Oversized acacia, walnut, and epoxy river charcuterie boards carry steep blank prices, longer bed alignment, and heavier finishing consumables than standard kitchen boards. Build exact margins below.",
    quickAnswerLead:
      "Modeled quote for a large custom engraved charcuterie board ($26 board blank, 22 min CO₂ run, 25 min layout/proofing, food-safe butter finish, 8% wood-grain buffer):",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Walnut & Epoxy Charcuterie Board",
      machinePreset: "co2",
      blankCost: 26.0,
      packagingCost: 3.5,
      extrasCost: 1.5,
      wastePct: 8,
      machineMinutes: 22,
      machineHourlyRate: 18,
      setupMinutes: 25,
      laborMinutes: 16,
      laborHourlyRate: 32,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Charcuterie & epoxy board price benchmarks (45% margin)",
    benchmarkIntro:
      "Calculated across standard acacia boards, carved deep epoxy-fill inlays, and 10-board realtor closing batches.",
    benchmarkScenarios: [
      {
        label: "Acacia serving board (1 unit)",
        note: "$14 blank · light monogram · oil rub",
        overrides: {
          blankCost: 14,
          packagingCost: 2.5,
          extrasCost: 0.75,
          machineMinutes: 14,
          setupMinutes: 15,
          laborMinutes: 10,
        },
      },
      {
        label: "Large walnut charcuterie board (1 unit)",
        note: "$26 blank · 25 min proof · heavy box",
        overrides: {},
      },
      {
        label: "Engraved + colored epoxy inlay board",
        note: "Deep pocket · 24h resin pour & plane/sand",
        overrides: {
          blankCost: 28,
          extrasCost: 6.5,
          machineMinutes: 35,
          setupMinutes: 30,
          laborMinutes: 45,
          wastePct: 10,
        },
      },
      {
        label: "Real estate closing gifts (10 boards)",
        note: "Same brokerage mark · bulk packing",
        overrides: {
          blankCost: 22,
          quantity: 10,
          setupMinutes: 25,
          laborMinutes: 12,
        },
      },
    ],
    workedExample: {
      heading: "How epoxy-fill engraving shifts labor time",
      body: "Standard surface engraving cleans up in 10–15 minutes. Carving deep pockets and pouring tinted epoxy requires sealing the grain first, mixing/torch-popping resin, waiting 24 hours, surfacing or orbital sanding through 400 grit, and re-oiling—tripling hands-on labor.",
    },
    pitfalls: [
      {
        title: "Pricing oversized boards without box & void-fill math",
        detail:
          "Paddle handles need long custom cartons (24×12×4) and extra bubble sleeve protection—$3.50–$6.00 per shipment.",
      },
      {
        title: "Undercharging custom house-sketch vector traces",
        detail:
          "Turning a realtor's closing photo of a home into clean engraving lines adds 30–45 minutes before firing.",
      },
    ],
    faqs: [
      {
        q: "How much do custom engraved charcuterie boards sell for?",
        a: "Standard acacia and bamboo serving boards typically retail for $48–$85, while large solid walnut or epoxy-inlay boards range from $110–$220+ depending on finishing labor.",
      },
      {
        q: "How much extra should epoxy color-fill engraving cost?",
        a: "Factor $4–$8 in two-part food-safe resin, pigment, and sandpaper plus 30–60 hands-on minutes for pouring, sanding flush, and re-oiling.",
      },
      {
        q: "Do charcuterie boards fit inside a desktop diode laser?",
        a: "Long paddle boards often require a pass-through slot or a cabinet CO₂ bed; small 12×12 boards work on open-frame diodes with proper spacer risers.",
      },
      {
        q: "What wood species engrave cleanest for charcuterie gifts?",
        a: "Hard maple, cherry, and walnut produce smooth, even dark contrast. Coarse-grained oak and oily teak can burn inconsistently.",
      },
      {
        q: "Should I include a tin of board butter in the package?",
        a: "Adding a 2 oz beeswax care tin (+$2.25 in Extras Cost) helps justify a premium gift price and encourages repeat realtor orders.",
      },
      {
        q: "How should I quote annual bulk client gifts for mortgage lenders?",
        a: "Run Channel on Direct / Invoice and review the 10, 25, and 50-unit tiers below so repeat corporate batches stay profitable.",
      },
    ],
    relatedSlugs: [
      "cutting-board-calculator",
      "slate-coaster-calculator",
      "bulk-laser-quote-calculator",
      "omtech-co2-laser-rate-calculator",
    ],
  },
  {
    slug: "metal-business-card-pricing-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Metal Cards",
    name: "Laser Engraved Metal Business Card Pricing Calculator",
    title: "Metal Business Card Laser Quote Calculator (Fiber/Diode)",
    description:
      "Quote aluminum and stainless steel business cards across 25, 50, 100, and 250-card packs—including double-sided alignment, QR codes, and corporate setup.",
    intro:
      "Metal business cards are strictly a batch product: a customer buys 50, 100, or 250 cards at once. Model anodized aluminum vs. thick brushed stainless steel cards with exact setup amortization.",
    quickAnswerLead:
      "Modeled quote for a 50-card anodized aluminum pack ($0.32 blank/card, 0.8 min dual-side fiber mark, 20 min logo/QR setup, 45% target margin on Direct invoice):",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Aluminum Business Cards",
      machinePreset: "fiber",
      blankCost: 0.32,
      packagingCost: 0.12,
      extrasCost: 0.05,
      wastePct: 6,
      machineMinutes: 0.8,
      machineHourlyRate: 22,
      setupMinutes: 20,
      laborMinutes: 0.5,
      laborHourlyRate: 28,
      quantity: 50,
      channel: "direct",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Metal business card quote table by pack size (45% margin)",
    benchmarkIntro:
      "Per-card and pack totals comparing 25, 50, and 100 anodized cards plus thicker stainless steel runs.",
    benchmarkScenarios: [
      {
        label: "Starter pack — aluminum (25 cards)",
        note: "Single or double-sided · 20 min QR setup",
        overrides: { quantity: 25 },
      },
      {
        label: "Standard pack — aluminum (50 cards)",
        note: "0.4 min setup amortized per card",
        overrides: { quantity: 50 },
      },
      {
        label: "Pro business run — aluminum (100 cards)",
        note: "Grid jig batch · alcohol wipe & sleeve",
        overrides: { quantity: 100, setupMinutes: 22, laborMinutes: 0.4 },
      },
      {
        label: "Heavy stainless steel pack (50 cards)",
        note: "$0.95 thick blank · slower dark annealing",
        overrides: {
          blankCost: 0.95,
          machineMinutes: 2.2,
          wastePct: 8,
          quantity: 50,
        },
      },
    ],
    workedExample: {
      heading: "Card-by-card handling beats laser beam time",
      body: "On a fiber laser with a 10-card grid jig, marking 50 cards takes 25–40 minutes total—but checking both sides, rubbing off brass/anodized dust with alcohol wipes, sleeving, and aligning QR codes still requires 25–45 minutes of human attention.",
    },
    pitfalls: [
      {
        title: "Not testing smartphone QR scannability before batching",
        detail:
          "Silver engraving on brushed silver or gold blanks can fail phone autofocus. Always run 1 test card and verify QR links before running all 100.",
      },
      {
        title: "Quoting stainless steel at anodized aluminum speeds",
        detail:
          "Thick stainless requires slow MOPA/fiber dark-marking passes that take 3×–5× longer per card than thin black anodized aluminum.",
      },
    ],
    faqs: [
      {
        q: "What should a 50-pack of engraved metal business cards cost?",
        a: "Anodized aluminum 50-packs typically price around $90–$145 ($1.80–$2.90/card) depending on double-sided artwork, while thick brushed stainless or brass runs $160–$260+.",
      },
      {
        q: "Can a diode laser make metal business cards?",
        a: "Yes—painted/anodized black aluminum cards engrave cleanly in light silver on 10W–40W diodes, though at slower speeds than a galvo fiber laser.",
      },
      {
        q: "How much does a card jig save on 100-card runs?",
        a: "Marking 10–15 cards per jig load instead of swapping 1 card at a time cuts Hands-On Labor in half and keeps alignment uniform.",
      },
      {
        q: "Should I price individual NFC tap cards higher?",
        a: "Yes—PVC/metal hybrid NFC cards cost $1.80–$4.50 each upfront and require NFC programming + testing per card.",
      },
      {
        q: "What thickness metal cards feel best to corporate clients?",
        a: "0.45mm–0.8mm cards feel sturdy without bending in wallets; budget 0.21mm cards are cheaper but feel flimsy unless clearly disclosed.",
      },
      {
        q: "Do transparent sleeves add noticeable cost?",
        a: "Buying sleeves in bulk runs ~$0.03–$0.08 per card—plus the labor to sleeve 100 finished cards cleanly without fingerprints.",
      },
    ],
    relatedSlugs: [
      "fiber-mopa-laser-rate-calculator",
      "dog-tag-engraving-calculator",
      "bulk-laser-quote-calculator",
      "engraved-keychain-pricing-calculator",
    ],
  },
  {
    slug: "baltic-birch-laser-cutting-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Baltic Birch Yield",
    name: "Baltic Birch & Basswood Sheet Yield Cost Calculator",
    title: "Baltic Birch & Basswood Laser Sheet Cost Calculator",
    description:
      "Calculate real wood cost per cut part from 12×20 or 24×36 plywood sheets—including kerf/scrap offcuts, masking tape, sanding, and CO₂ vs. diode cut times.",
    intro:
      "Sheet-good projects (earrings, door hangers, cake toppers, layered signs) lose profit when makers divide sheet price by raw square inches without counting perimeter scrap, void knots, and transfer masking.",
    quickAnswerLead:
      "Benchmark for a medium laser-cut Baltic birch sign/blank ($2.40 effective wood yield after 20% offcut waste, masking tape, 7 min CO₂ cut, sanding, 45% margin):",
    defaults: {
      mode: "laser",
      jobTitle: "Laser Cut Baltic Birch Project",
      machinePreset: "co2",
      blankCost: 2.4,
      packagingCost: 0.9,
      extrasCost: 0.55,
      wastePct: 10,
      machineMinutes: 7,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Sheet-wood project pricing by yield size (45% margin)",
    benchmarkIntro:
      "Exact modeled quotes from delicate nested wood earrings up to 16-inch front door hanger cutouts.",
    benchmarkScenarios: [
      {
        label: "Wood earring pair (small nested yield)",
        note: "$0.35 sheet share + jump rings + card",
        overrides: {
          blankCost: 0.35,
          packagingCost: 0.35,
          extrasCost: 0.45,
          machineMinutes: 2.5,
          setupMinutes: 8,
          laborMinutes: 4,
        },
      },
      {
        label: "Medium 8-inch sign / topper",
        note: "$2.40 birch yield · masked & sanded",
        overrides: {},
      },
      {
        label: "Large 18-inch multi-layer door hanger",
        note: "$8.50 1/4-in birch · heavy paint & bow",
        overrides: {
          blankCost: 8.5,
          packagingCost: 3.25,
          extrasCost: 2.25,
          machineMinutes: 20,
          setupMinutes: 20,
          laborMinutes: 22,
        },
      },
      {
        label: "Nested craft-kit batch (20 cutouts)",
        note: "Shared sheet layout · minimal sanding",
        overrides: {
          blankCost: 1.65,
          packagingCost: 0.35,
          extrasCost: 0.25,
          machineMinutes: 4,
          setupMinutes: 15,
          laborMinutes: 2.5,
          quantity: 20,
        },
      },
    ],
    workedExample: {
      heading: "Why a $5 wood sheet really yields $6.50+ per part area",
      body: "Round cutouts and awkward borders typically leave 20%–35% unusable skeleton scrap, plus inner glue voids that block diode beams. Always inflate your sheet Blank Cost by ~25% over raw area math.",
    },
    pitfalls: [
      {
        title: "Masking tape and orbital sanding ignored",
        detail:
          "12-inch wide transfer paper tape runs ~$0.15–$0.35 per side—plus peeling smoke paper off intricate fonts takes real minutes.",
      },
      {
        title: "Buying retail craft-pack birch instead of lumberyard sheets",
        detail:
          "Paying $6 per 12×12 hobby pack vs. cutting a $45 5×5-ft B/BB cabinet sheet triples raw wood cost.",
      },
    ],
    faqs: [
      {
        q: "How do I calculate blank cost per piece from a full plywood sheet?",
        a: "Divide total sheet price (plus shipping) by how many usable parts actually nest on that sheet—not theoretical square inches—then add a 6%–12% Waste Buffer for glue voids or scorch marks.",
      },
      {
        q: "Is 3mm Baltic birch or basswood better for laser cutting?",
        a: "Basswood cuts easier and cleaner on 10W–20W diode lasers (fewer dark knots), while true B/BB Baltic birch stays stiffer and cheaper in bulk for CO₂ gantry beds.",
      },
      {
        q: "How much does masking paper tape add to a wood cut job?",
        a: "Roughly $0.15–$0.45 per square foot of covered wood, plus 2–6 minutes of applying and weeding tape depending on font detail.",
      },
      {
        q: "Why did my cut fail halfway through a cheap birch sheet?",
        a: "Interior ply glue pockets and filler putty block laser beams completely. Keep a 10% Waste Buffer on multi-ply sheets unless using solid hardwood or laser-grade MDF-core plywood.",
      },
      {
        q: "Should I price wood cutouts lower when selling wholesale paint-kit blanks?",
        a: "Yes—unpainted DIY craft kits skip hand-painting, gluing, and sealing labor. Drop Extras Cost and Labor Minutes and switch Channel to Direct or Faire.",
      },
      {
        q: "Does thickness (3mm vs 6mm) change hourly cost?",
        a: "Machine hourly rate stays steady, while 6mm (1/4-inch) plywood requires slower speeds or multiple passes—increase Machine Minutes directly to reflect longer bed time.",
      },
    ],
    relatedSlugs: [
      "engraved-ornament-pricing-calculator",
      "laser-engraving-pricing-calculator",
      "omtech-co2-laser-rate-calculator",
      "acrylic-sign-pricing-calculator",
    ],
  },
  {
    slug: "leatherette-wallet-patch-calculator",
    category: "laser",
    categoryLabel: "Laser Engraving",
    shortTitle: "Wallets & Journals",
    name: "Laser Engraved Leather Wallet & Journal Price Calculator",
    title: "Engraved Leather Wallet & Journal Pricing Calculator",
    description:
      "Calculate selling prices for engraved leatherette wallets, portfolio journals, Bible covers, and passport holders—with jig prep, cleanup, and Etsy margins.",
    intro:
      "Pre-made leatherette wallets, notebooks, and portfolio covers engrave cleanly on both diode and CO₂ lasers—just balance high blank value against alignment risk and soot cleanup.",
    quickAnswerLead:
      "Modeled quote for a custom engraved leatherette bifold wallet or A5 journal ($6.80 blank, 5 min laser run, 14 min proofing/jig alignment, gift pouch, 8% fail buffer):",
    defaults: {
      mode: "laser",
      jobTitle: "Engraved Leatherette Wallet / Journal",
      machinePreset: "co2",
      blankCost: 6.8,
      packagingCost: 0.95,
      extrasCost: 0.35,
      wastePct: 8,
      machineMinutes: 5,
      machineHourlyRate: 18,
      setupMinutes: 14,
      laborMinutes: 5,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Engraved leather gift benchmarks (45% margin)",
    benchmarkIntro:
      "Compare budget leatherette wallets, full-grain leather journals, and corporate notebook gift batches.",
    benchmarkScenarios: [
      {
        label: "Leatherette bifold wallet (1 unit)",
        note: "$6.80 blank · 14 min monogram setup",
        overrides: { quantity: 1 },
      },
      {
        label: "Full-grain leather wallet (1 unit)",
        note: "$16 blank · leather balm & odor air-out",
        overrides: {
          blankCost: 16,
          extrasCost: 0.85,
          machineMinutes: 6,
          laborMinutes: 8,
          wastePct: 10,
        },
      },
      {
        label: "Refillable A5 portfolio journal (1 unit)",
        note: "$9.50 blank · large 6×8 cover engrave",
        overrides: {
          blankCost: 9.5,
          packagingCost: 1.5,
          machineMinutes: 11,
          setupMinutes: 18,
          laborMinutes: 7,
        },
      },
      {
        label: "Corporate notebook gifts (25 units)",
        note: "Shared company logo · jig alignment",
        overrides: {
          blankCost: 7.5,
          packagingCost: 0.6,
          machineMinutes: 7,
          setupMinutes: 20,
          laborMinutes: 3.5,
          quantity: 25,
        },
      },
    ],
    workedExample: {
      heading: "Genuine vegetable-tanned leather vs. vegan leatherette",
      body: "Faux vegan leatherette costs $5–$9 and produces clean high-contrast black or silver marks in one pass. Real full-grain leather doubles blank cost, varies in hide darkness, and needs soot wiping plus saddle conditioner before packing.",
    },
    pitfalls: [
      {
        title: "Using PVC vinyl blanks that damage laser optics",
        detail:
          "Only laser certified PU leatherette or vegetable-tanned leather—never chlorine/PVC faux leather, which corrodes metal rails and ruins tubes.",
      },
      {
        title: "Crooked engraving on folded stitched wallets",
        detail:
          "Always place flat weights or spacers inside zippered/bifold wallets so thickness stays level under the focal lens.",
      },
    ],
    faqs: [
      {
        q: "How much should custom engraved leatherette wallets and journals sell for?",
        a: "Single personalized leatherette wallets commonly retail for $28–$44, while genuine full-grain leather wallets and custom journals typically sell for $48–$85+.",
      },
      {
        q: "Does engraved leatherette need cleaning after lasering?",
        a: "Usually just a quick dry microfiber brush or lightly damp cloth—genuine leather requires firmer wiping and leather balm to avoid black soot transfer onto buyers' hands.",
      },
      {
        q: "Can a diode laser engrave vegan leatherette cleanly?",
        a: "Yes—even 10W diodes mark light tan, gray, and blue PU leatherette with crisp dark lines at fast speeds.",
      },
      {
        q: "Should I charge more for engraving inside wallet flaps?",
        a: "Yes—inside secret-message engraving means flipping the wallet, flattening tight seams, and re-focusing the bed. Add 5–8 minutes to Setup and Machine Time.",
      },
      {
        q: "How do I quote groomsmen wallet sets?",
        a: "With 6 different names on identical wallet blanks, increase Quantity to 6 and add 15–20 minutes to Setup Time for individual name proofing.",
      },
      {
        q: "What markup works best on genuine full-grain leather blanks?",
        a: "Keep a 45%–50% target net margin and 8%–10% Waste Buffer so one mismatched grain texture doesn't hurt weekly earnings.",
      },
    ],
    relatedSlugs: [
      "leather-patch-hat-calculator",
      "cutting-board-calculator",
      "bulk-laser-quote-calculator",
      "diode-laser-cost-calculator",
    ],
  },
  {
    slug: "lithophane-3d-print-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Lithophanes",
    name: "3D Printed Lithophane & LED Frame Price Calculator",
    title: "3D Printed Lithophane & Lightbox Cost Calculator",
    description:
      "Quote curved lithophanes, moon lamps, and LED lightboxes—including ultra-slow 0.12mm layer print hours, white PLA spool math, LED strips, and Etsy fees.",
    intro:
      "Lithophanes look tiny on weight (75g–150g of filament) while taking 8 to 16 hours at fine 0.12mm layer heights. Model long machine hold times and LED hardware extras accurately.",
    quickAnswerLead:
      "Benchmark for a 5×7 curved lithophane with LED stand (110g white PLA, 10 hrs print at 0.12mm, $4.50 LED base/cord, photo prep, 10% fail buffer):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Custom Photo Lithophane + LED Frame",
      machinePreset: "fdm",
      filamentGrams: 110,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 23,
      packagingCost: 1.75,
      extrasCost: 4.5,
      wastePct: 10,
      machineMinutes: 600,
      machineHourlyRate: 1.5,
      setupMinutes: 20,
      laborMinutes: 12,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Lithophane & lightbox pricing by format (45% margin)",
    benchmarkIntro:
      "Live calculations comparing standalone curved nightlights, backlit oak/LED frames, and full color CMYK lithophanes.",
    benchmarkScenarios: [
      {
        label: "Plug-in lithophane nightlight (45g · 4.5 hrs)",
        note: "100mm tall · $2.50 nightlight bulb fixture",
        overrides: {
          filamentGrams: 45,
          extrasCost: 2.5,
          packagingCost: 1.1,
          machineMinutes: 270,
          setupMinutes: 14,
          laborMinutes: 8,
        },
      },
      {
        label: "Curved 5×7 lithophane + LED stand (110g)",
        note: "10 hr 0.12mm print · photo crop + base",
        overrides: {},
      },
      {
        label: "Full CMYK AMS color lithophane (135g)",
        note: "+65g purge · 15 hrs · backlighting panel",
        overrides: {
          filamentGrams: 135,
          purgeGrams: 65,
          extrasCost: 7.5,
          machineMinutes: 900,
          machineHourlyRate: 2.25,
          setupMinutes: 25,
        },
      },
      {
        label: "3D moon photo lamp (220g · 18 hrs)",
        note: "150mm sphere · rechargeable RGB puck",
        overrides: {
          filamentGrams: 220,
          extrasCost: 6.0,
          packagingCost: 2.75,
          machineMinutes: 1080,
          setupMinutes: 20,
          laborMinutes: 15,
        },
      },
    ],
    workedExample: {
      heading: "Print hours drive lithophane pricing, not plastic weight",
      body: "A 110g lithophane uses just $2.53 of white PLA—but holding a printer bed for 10 hours at slow 40–60 mm/s detail speeds plus cropping customer photos, assembling USB LED strips, and buffering top-layer wobble adds real cost.",
    },
    pitfalls: [
      {
        title: "Charging the same for CMYK color lithophanes and mono white",
        detail:
          "Four-color Bambu CMYK lithophanes add purge towers, color filament kits, acrylic diffuser boards, and 4–6 extra print hours.",
      },
      {
        title: "Leaving photo brightness retouching out",
        detail:
          "Dark shadows or blown-out wedding dresses need Lightroom/contrast curves before generating the STL—keep 15–25 minutes in Setup Time.",
      },
    ],
    faqs: [
      {
        q: "How much should a custom 3D printed lithophane cost with a frame?",
        a: "Plug-in nightlights typically sell for $28–$42, curved 5×7 LED desk stands for $48–$72, and full-color CMYK illuminated lightboxes for $75–$120+.",
      },
      {
        q: "Which filament works best for sharp lithophanes?",
        a: "Warm-neutral white PLA+ (such as eSUN Cool White or Bambu Jade White) gives smooth light diffusion without harsh streaks.",
      },
      {
        q: "Why should lithophanes use a 10%+ failure buffer?",
        a: "Tall, thin curved lithophanes can wobble on bed-slingers near the top 20% of the print—brims and slower jerk settings reduce failures, while a 10% buffer protects profit.",
      },
      {
        q: "Should LED strips, power bricks, and frames go in Extras Cost?",
        a: "Yes—USB dimmer cords, 5V LED strips, acrylic diffusers, and wood/printed frames typically add $3–$12 per order.",
      },
      {
        q: "How does CMYK Bambu filament affect spool math?",
        a: "CMYK bundles often cost more per kg than bulk white PLA—enter the higher bundle price and add sliced Prime/Flush waste in Purge Grams.",
      },
      {
        q: "Is resin printing better for small jewelry lithophanes?",
        a: "MSLA resin captures incredible micro-detail on tiny pendants and keychains; switch Process to MSLA Resin to price IPA wash and bottle mL.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "multicolor-ams-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "resin-print-cost-calculator",
    ],
  },
  {
    slug: "gridfinity-organizer-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Gridfinity & Bins",
    name: "Gridfinity & Modular Desk Organizer Print Cost Calculator",
    title: "Gridfinity & Desk Organizer 3D Print Cost Calculator",
    description:
      "Calculate multi-bin Gridfinity, tool drawer, and modular desk tray quotes—covering full-plate batch times, 6×2 magnets, spool volume, and Etsy fees.",
    intro:
      "Modular systems like Gridfinity, Skadis pegboard hooks, and kitchen drawer dividers are sold as multi-piece sets rather than single parts. Calculate full tray yields, neodymium magnets, and bulk shipping cleanly.",
    quickAnswerLead:
      "Benchmark for a 4-bin Gridfinity starter kit (180g PLA/PETG, 5 hrs combined plate, 16× 6×2mm magnets, minimal cleanup, 45% target margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Gridfinity 4-Piece Organizer Set",
      machinePreset: "fdm",
      filamentGrams: 180,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 20,
      packagingCost: 1.4,
      extrasCost: 0.65,
      wastePct: 6,
      machineMinutes: 300,
      machineHourlyRate: 1.5,
      setupMinutes: 10,
      laborMinutes: 8,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Modular organizer quote benchmarks (45% margin)",
    benchmarkIntro:
      "Compare single baseplates, standard 4-bin desk kits, heavy magnetic tool trays, and custom full-drawer sets.",
    benchmarkScenarios: [
      {
        label: "Single 4×4 baseplate (48g · 1.5 hrs)",
        note: "Simple low-height grid print",
        overrides: {
          filamentGrams: 48,
          machineMinutes: 90,
          extrasCost: 0,
          packagingCost: 0.85,
          laborMinutes: 3,
        },
      },
      {
        label: "Starter 4-bin desk set (180g · 5 hrs)",
        note: "+16 magnets glued · 10 min setup",
        overrides: {},
      },
      {
        label: "Large full-drawer tool kit (650g · 17 hrs)",
        note: "PETG durability · 60 magnets + foam box",
        overrides: {
          filamentGrams: 650,
          spoolPrice: 23,
          extrasCost: 2.4,
          packagingCost: 3.25,
          machineMinutes: 1020,
          setupMinutes: 25,
          laborMinutes: 22,
        },
      },
      {
        label: "Workshop pack — 10 identical tool trays",
        note: "Amortized slicing · bulk spool pricing",
        overrides: {
          filamentGrams: 150,
          spoolPrice: 17,
          extrasCost: 0.45,
          machineMinutes: 240,
          setupMinutes: 12,
          laborMinutes: 5,
          quantity: 10,
        },
      },
    ],
    workedExample: {
      heading: "Press-fit vs. glued 6×2mm neodymium magnets",
      body: "Press-fit baseplates save CA glue cost while taking 30–60 seconds with a magnet-insertion jig. Loose-pocket bins requiring superglue add glue cost, curing wait time, and occasional polarity mistakes—always check your Labor Minutes per kit.",
    },
    pitfalls: [
      {
        title: "Leaving 6×2mm magnet bulk packs out of Extras",
        detail:
          "Putting 4 magnets in each bin across a 12-bin drawer uses 48 magnets (~$1.50–$2.50) plus 10+ minutes of polarity pressing.",
      },
      {
        title: "Selling single small bins instead of complete drawer sets",
        detail:
          "A single $6 bin on Etsy loses margin to $0.45 fixed fees and shipping boxes; bundle 4–8 compatible bins + baseplates.",
      },
    ],
    faqs: [
      {
        q: "How much does a Gridfinity bin cost to 3D print?",
        a: "Raw filament for a typical 1×2 bin (25–35g at $20/kg) is only $0.50–$0.70, while full retail sets sell for $28–$55+ once 4–6 hours of printer time, magnets, box packaging, and Etsy fees are priced in.",
      },
      {
        q: "Can I legally sell Zach Freedman Gridfinity prints?",
        a: "Base Gridfinity specs use an open MIT license—just double-check individual creator remixes on Printables or MakerWorld to confirm commercial resale is allowed.",
      },
      {
        q: "Does a 0.6mm nozzle save money on desk organizers?",
        a: "Yes—switching from 0.4mm to a 0.6mm high-flow nozzle often cuts organizer print time by 35%–45%, lowering Machine Minutes and expanding daily printer output.",
      },
      {
        q: "Should I print workshop organizers in PLA or PETG?",
        a: "PLA prints faster and cleaner for indoor desks; PETG resists warm garages and heavy socket weight without creeping over time.",
      },
      {
        q: "How do I price custom-fitted toolbox drawer layouts?",
        a: "Enter client drawer measurement + CAD grid layout time (30–60 minutes) into Setup Time so engineering doesn't come out of profit.",
      },
      {
        q: "How much do bulk 10 kg filament spools reduce cost?",
        a: "Dropping Spool Price from $22 to $14/kg lowers raw plastic cost by ~36%, making high-volume workshop orders noticeably more competitive.",
      },
    ],
    relatedSlugs: [
      "3d-print-batch-quote-calculator",
      "bambu-lab-a1-mini-cost-calculator",
      "filament-cost-calculator",
      "shopify-vs-etsy-pricing-calculator",
    ],
  },
  {
    slug: "tpu-cf-nylon-print-cost-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "TPU / ASA / CF-Nylon",
    name: "TPU, ASA & Carbon-Fiber Nylon 3D Print Cost Calculator",
    title: "TPU, ASA & CF-Nylon Specialty Print Cost Calculator",
    description:
      "Calculate pricing for engineering and flexible filaments (TPU, ASA, PC, PA6-CF)—with filament drying, hardened nozzle wear, annealing, and failure buffers.",
    intro:
      "Engineering filaments are a different ballgame from $18 PLA: 500g–750g spools cost $35–$80+, moisture ruins half-finished rolls without drying, and abrasive carbon fibers wear hardened nozzles.",
    quickAnswerLead:
      "Benchmark for a functional 90g Carbon-Fiber Nylon or tough ASA bracket ($58/kg spool, 4 hrs enclosed run at $2.75/hr, drying/anneal prep, 12% fail buffer):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "Engineering CF-Nylon / ASA Functional Part",
      machinePreset: "fdm_multicolor",
      filamentGrams: 90,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 58,
      packagingCost: 1.0,
      extrasCost: 0.75,
      wastePct: 12,
      machineMinutes: 240,
      machineHourlyRate: 2.75,
      setupMinutes: 18,
      laborMinutes: 8,
      laborHourlyRate: 32,
      quantity: 1,
      channel: "direct",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Engineering filament print benchmarks (45% margin)",
    benchmarkIntro:
      "Compare flexible TPU gaskets, UV-resistant ASA outdoor clips, and industrial PA6-CF brackets.",
    benchmarkScenarios: [
      {
        label: "Flexible 95A TPU grip / bumper (60g · 3 hrs)",
        note: "Slow 35 mm/s print · $34 / 750g spool",
        overrides: {
          filamentGrams: 60,
          spoolGrams: 750,
          spoolPrice: 34,
          machineMinutes: 180,
          machineHourlyRate: 2.0,
          wastePct: 10,
        },
      },
      {
        label: "Outdoor ASA UV bracket (85g · 3.5 hrs)",
        note: "$32/kg spool · heated chamber · 10% warp risk",
        overrides: {
          filamentGrams: 85,
          spoolGrams: 1000,
          spoolPrice: 32,
          machineMinutes: 210,
          machineHourlyRate: 2.25,
          wastePct: 10,
        },
      },
      {
        label: "PA6-CF Carbon-Fiber Nylon part (90g · 4 hrs)",
        note: "$58/kg · active dry-box + hardened nozzle",
        overrides: {},
      },
      {
        label: "Functional B2B batch (10 PA6-CF parts)",
        note: "Amortized chamber preheat & test gauge",
        overrides: {
          quantity: 10,
          setupMinutes: 25,
          laborMinutes: 5,
        },
      },
    ],
    workedExample: {
      heading: "Why engineering spools should be priced by true net weight",
      body: "Many PAHT-CF, PET-CF, and TPU spools come in 500g or 750g packages rather than 1,000g. Paying $45 for a 500g carbon-fiber spool equals $90/kg ($0.09/gram)—four times typical PLA cost before counting dryer wattage or slow TPU print times.",
    },
    pitfalls: [
      {
        title: "Pricing 500g specialty spools as 1,000g spools",
        detail:
          "Always verify Spool Net Weight on Bambu, Polymaker, or Prusament engineering boxes so your per-gram math isn't halved.",
      },
      {
        title: "Leaving filament drying & annealing out",
        detail:
          "Nylon needs 8–12 hours in a 70°C dryer plus glue-stick bed prep and post-print annealing—factor higher machine rate and prep labor.",
      },
    ],
    faqs: [
      {
        q: "How much more should Carbon-Fiber Nylon prints cost than PLA?",
        a: "Raw material runs 3×–5× higher ($0.05–$0.10/g vs. $0.02/g), plus slower volumetric speeds, dryer electricity, hardened steel nozzles, and warp risk—usually putting finished quotes 2×–3× higher than PLA.",
      },
      {
        q: "Why does TPU cost more per hour even though spool price is moderate?",
        a: "Flexible TPU must print slowly (25–50 mm/s) to avoid extruder jams, stretching a 60g part to 2.5–4 hours on the machine.",
      },
      {
        q: "What waste buffer is realistic for ABS, ASA, and Nylon?",
        a: "Budget 10%–15% for bed warping, corner lift, and moisture stringing—especially on tall mechanical parts.",
      },
      {
        q: "Should heat-set brass threaded inserts be listed separately?",
        a: "Yes—enter M3/M4/M5 Ruthex or CNC Kitchen inserts ($0.10–$0.25 each) in Extras Cost and add soldering-iron pressing minutes to Labor.",
      },
      {
        q: "Can I charge extra for chamber filtering when printing ABS/ASA?",
        a: "Yes—higher Machine Hourly Rate ($2.25–$3.50/hr) covers enclosed CoreXY printers, HEPA/carbon filter replacements, and 100°C heated bed power.",
      },
      {
        q: "Do drone and automotive clients expect direct quotes rather than Etsy?",
        a: "Yes—functional engineering buyers usually pay direct invoices or Stripe links; keep Channel on Direct for B2B volume tiers.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "filament-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "prusa-mk4s-xl-cost-calculator",
    ],
  },
  {
    slug: "dice-tower-board-game-insert-calculator",
    category: "3d",
    categoryLabel: "3D Printing",
    shortTitle: "Gaming & Inserts",
    name: "3D Printed Dice Tower & Board Game Insert Calculator",
    title: "3D Printed Dice Tower & Board Game Insert Calculator",
    description:
      "Quote long overnight board game organizers, multi-tray box inserts, and painted/raw FDM dice towers with realistic bed-hour math, shipping boxes, and fees.",
    intro:
      "Tabletop gaming organizers and castle dice towers tie up print beds for 12 to 36 hours across multiple trays. Model multi-plate print time, felt lining, and oversized boxes cleanly.",
    quickAnswerLead:
      "Benchmark for a complete multi-tray board game insert or standard dice tower (420g PLA, 13 hrs print time, sturdy box, 8% fail buffer, 45% target margin):",
    defaults: {
      mode: "3d",
      printProcess: "fdm",
      jobTitle: "3D Printed Dice Tower / Game Insert",
      machinePreset: "fdm",
      filamentGrams: 420,
      purgeGrams: 0,
      spoolGrams: 1000,
      spoolPrice: 22,
      packagingCost: 2.5,
      extrasCost: 0.75,
      wastePct: 8,
      machineMinutes: 780,
      machineHourlyRate: 1.5,
      setupMinutes: 18,
      laborMinutes: 12,
      laborHourlyRate: 25,
      quantity: 1,
      channel: "etsy",
      targetMarginPct: 45,
    },
    benchmarkHeading: "Tabletop gaming print quote table (45% margin)",
    benchmarkIntro:
      "Auto-computed quotes from travel dice cups up to 900g sleeved-card deluxe game box organizers.",
    benchmarkScenarios: [
      {
        label: "Compact folding dice tray (110g · 4 hrs)",
        note: "Single plate · optional stick-on felt",
        overrides: {
          filamentGrams: 110,
          machineMinutes: 240,
          packagingCost: 1.1,
          extrasCost: 0.6,
          setupMinutes: 10,
          laborMinutes: 6,
        },
      },
      {
        label: "Standard castle dice tower (420g · 13 hrs)",
        note: "Single or two-piece · clean support trim",
        overrides: {},
      },
      {
        label: "Full multi-tray board game insert (850g)",
        note: "25 hrs across 4 plates · 12 card trays",
        overrides: {
          filamentGrams: 850,
          machineMinutes: 1500,
          packagingCost: 3.75,
          extrasCost: 0.5,
          setupMinutes: 25,
          laborMinutes: 20,
        },
      },
      {
        label: "4-color AMS dice tower (420g + 95g purge)",
        note: "Stone + moss + wood tones · 18 hrs",
        overrides: {
          purgeGrams: 95,
          spoolPrice: 24,
          machineMinutes: 1080,
          machineHourlyRate: 2.25,
          wastePct: 10,
        },
      },
    ],
    workedExample: {
      heading: "Multi-plate game inserts eat swap time between plates",
      body: "An 850g board game organizer spans 3 to 5 build plates over 24+ hours. Clearing finished trays, verifying interlocking lids fit sleeved cards, and packing 12 loose bins neatly adds 20–30 hands-on minutes.",
    },
    pitfalls: [
      {
        title: "Charging raw plastic cost on 20-hour box inserts",
        detail:
          "At $1.50/hr capacity, a 25-hour organizer incurs $37.50 in machine allocation alone before filament ($18.70) or Etsy fees.",
      },
      {
        title: "Ignoring designer royalty / commercial STL fees",
        detail:
          "Many popular tabletop tower STL artists charge $10–$30/mo for merchant tiers—build licensing into shop overhead or Extras Cost.",
      },
    ],
    faqs: [
      {
        q: "How much should a 3D printed board game insert cost?",
        a: "Compact 4-tray inserts commonly retail for $40–$60, while massive 700g–1,000g full-box sleeved organizers often sell for $85–$145+ to stay profitable across 24+ print hours.",
      },
      {
        q: "How much for a standard raw FDM dice tower?",
        a: "Unpainted FDM dice towers in marble or dual-color silk PLA typically sell for $35–$65 depending on height, felt padding, and base catch trays.",
      },
      {
        q: "Should I line dice tower trays with adhesive felt?",
        a: "Adding peel-and-stick craft felt softens loud dice rolls and lifts perceived quality for ~$0.40–$0.75 + 3 minutes of trimming.",
      },
      {
        q: "Can I use a 0.6mm nozzle for game inserts?",
        a: "Yes—organizer walls rarely need 0.12mm layer precision. A 0.6mm nozzle slashes print hours dramatically and boosts farm throughput.",
      },
      {
        q: "What infill works best for dice towers and trays?",
        a: "10%–15% gyroid infill with 2–3 perimeters keeps trays rigid and lightweight while preventing warped corners.",
      },
      {
        q: "How does multi-color AMS change tower pricing?",
        a: "Color bands down a castle tower trigger hundreds of filament swaps; always add slicer Flushed + Prime Tower grams into Purge Waste.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "resin-print-cost-calculator",
      "cosplay-prop-3d-print-calculator",
      "baltic-birch-laser-cutting-calculator",
    ],
  },
  {
    slug: "faire-wholesale-pricing-calculator",
    category: "channels",
    categoryLabel: "Channels & Markets",
    shortTitle: "Faire Wholesale",
    name: "Faire Wholesale & 50% Keystone Pricing Calculator",
    title: "Faire Wholesale & 50% Keystone Margin Calculator",
    description:
      "Price laser and 3D printed products for boutiques and Faire Wholesale—modeling 15% reorders, 25% + $10 opening orders, 50% retail keystone math, and MOQs.",
    intro:
      "Selling wholesale to gift shops or on Faire flips retail math: boutiques expect ~50% off MSRP (keystone pricing), and Faire deducts 15% commission on reorders (25% + $10 on new marketplace matches). Check exact margins before saying yes.",
    quickAnswerLead:
      "Keystone wholesale rule check: an item retailing at $28–$32 typically sells wholesale at ~$14–$16. On a 24-unit wholesale order at $6.50 production cost, Faire 15% commission requires:",
    defaults: {
      mode: "laser",
      jobTitle: "Wholesale Boutique Order (24 Units)",
      machinePreset: "co2",
      blankCost: 3.2,
      packagingCost: 0.45,
      extrasCost: 0.2,
      wastePct: 5,
      machineMinutes: 4,
      machineHourlyRate: 18,
      setupMinutes: 15,
      laborMinutes: 2.5,
      laborHourlyRate: 26,
      quantity: 24,
      channel: "faire",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Wholesale channel price check by fee tier (40% net margin)",
    benchmarkIntro:
      "Exact unit wholesale prices required across Direct wholesale invoices, Faire 15% reorders, and Faire 25% opening orders.",
    benchmarkScenarios: [
      {
        label: "Faire reorder (15% commission · 24 units)",
        note: "Boutique repeat order via marketplace",
        overrides: { channel: "faire", quantity: 24 },
      },
      {
        label: "Direct boutique invoice (0% commission)",
        note: "Faire Direct 0% or direct bank/check",
        overrides: { channel: "direct", quantity: 24 },
      },
      {
        label: "Faire opening order (25% + $10)",
        note: "Custom fee override for new buyer match",
        overrides: {
          channel: "faire",
          customPercentFee: "25",
          customFixedFee: "10",
          quantity: 24,
        },
      },
      {
        label: "Large stockist run (50 units · Faire 15%)",
        note: "Lower per-unit setup & case pack",
        overrides: { channel: "faire", quantity: 50 },
      },
    ],
    workedExample: {
      heading: "Why retail blanks often fail 50% keystone wholesale",
      body: "If an item costs $14 to produce and retails on Etsy for $30, cutting it in half for a $15 wholesale tag leaves just $1 gross before Faire's 15% fee ($2.25)—losing money on every unit. Only batchable, jig-ready items with 2.5×–4× room work for wholesale.",
    },
    pitfalls: [
      {
        title: "Not using Faire Direct links for buyers you found yourself",
        detail:
          "Inviting boutiques through your Faire Direct link drops marketplace commission to 0% instead of 15%–25%—saving huge margin on every reorder.",
      },
      {
        title: "Missing case-pack minimums and net payout delays",
        detail:
          "Enforce clean minimum order values ($150–$250 MOQ) and case-pack multiples (4, 6, 12) so picking, labeling, and boxing stay efficient.",
      },
    ],
    faqs: [
      {
        q: "What commission does Faire charge makers in 2026?",
        a: "Faire typically charges 15% on marketplace reorders, 25% + $10 on opening orders with new marketplace-matched retailers, and 0% commission when orders arrive via your Faire Direct link (plus optional payout/processing fees if selecting instant payouts).",
      },
      {
        q: "How does 50% keystone wholesale pricing work?",
        a: "Boutiques generally double wholesale cost for shelf MSRP—meaning if you quote $14 wholesale, the shop lists it around $28 retail. Your production cost + platform fee must fit comfortably under $14.",
      },
      {
        q: "What minimum net margin should makers keep on wholesale orders?",
        a: "Because quantities are higher and customer service is lower than single Etsy retail, most shops target 30%–45% net margin on wholesale batches.",
      },
      {
        q: "How do I model Faire's 25% + $10 opening order here?",
        a: "Click Override channel fees manually in Section 3, enter 25 in Custom percentage fee and 10 in Custom fixed fee/order.",
      },
      {
        q: "Which laser and 3D print products work best for Faire?",
        a: "Repeatable non-personalized items (slate coasters, state/city ornaments, Gridfinity sets, bookish bookmarks, standard planters) that pack flat and don't need individual proofing.",
      },
      {
        q: "Who pays shipping on wholesale orders?",
        a: "Buyers normally pay wholesale shipping separately—add only master carton/pack materials in Packaging Cost.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "3d-print-batch-quote-calculator",
      "amazon-handmade-fee-calculator",
      "shopify-vs-etsy-pricing-calculator",
    ],
  },
  {
    slug: "amazon-handmade-fee-calculator",
    category: "channels",
    categoryLabel: "Channels & Markets",
    shortTitle: "Amazon Handmade",
    name: "Amazon Handmade (15% Referral Fee) Price Calculator",
    title: "Amazon Handmade Fee & Profit Calculator (15% Referral)",
    description:
      "Calculate selling prices for Amazon Handmade's 15% referral fee (including shipping fee cuts), waived monthly fee math, and side-by-side Etsy vs. Shopify quotes.",
    intro:
      "Amazon Handmade waives the $39.99/mo Professional selling fee for approved artisans and charges a flat 15% referral fee on total order value (item + shipping). Compare exact required prices against Etsy and Shopify below.",
    quickAnswerLead:
      "On a custom item costing $16.50 to produce with a 40% target net margin, Amazon Handmade's flat 15% referral fee sits between Standard Etsy (~9.5% + fixed) and Etsy Offsite Ads (21.5%–24.5%):",
    defaults: {
      mode: "laser",
      jobTitle: "Amazon Handmade Custom Item",
      machinePreset: "co2",
      blankCost: 5.5,
      packagingCost: 1.0,
      extrasCost: 0.35,
      wastePct: 8,
      machineMinutes: 8,
      machineHourlyRate: 18,
      setupMinutes: 12,
      laborMinutes: 6,
      laborHourlyRate: 28,
      quantity: 1,
      channel: "amazon_handmade",
      targetMarginPct: 40,
    },
    benchmarkHeading: "Amazon Handmade vs. Etsy & Shopify (40% margin)",
    benchmarkIntro:
      "Live price comparisons across common maker price points keeping your exact net margin intact.",
    benchmarkScenarios: [
      {
        label: "Amazon Handmade (15% flat referral)",
        note: "No $0.20 listing fee · fee applies to shipping",
        overrides: { channel: "amazon_handmade" },
      },
      {
        label: "Etsy US Standard (9.5% + $0.45)",
        note: "Lower % fee, adds fixed order & listing cost",
        overrides: { channel: "etsy" },
      },
      {
        label: "Shopify Online (2.9% + $0.30)",
        note: "Lowest % fee when bringing own traffic",
        overrides: { channel: "shopify" },
      },
      {
        label: "Etsy Offsite Ads 15% (24.5% total)",
        note: "Higher effective rate on ad-attributed sales",
        overrides: { channel: "etsy_offsite" },
      },
    ],
    workedExample: {
      heading: "Where Amazon Handmade beats or trails Etsy on fees",
      body: "On low $10–$14 orders, Etsy's fixed $0.45 ($0.25 + $0.20) pushes effective Etsy fees close to 14%—nearly matching Amazon Handmade's flat 15%. On $50–$100 items, Etsy Standard drops toward ~10% while Amazon stays 15% (though still cheaper than Etsy Offsite Ads).",
    },
    pitfalls: [
      {
        title: "Forgetting 15% applies to gift-wrap and shipping too",
        detail:
          "If you charge $6 shipping on Amazon Handmade, Amazon takes 15% ($0.90) of that postage—enter Buyer-Paid Shipping to protect your margin.",
      },
      {
        title: "Underpricing FBA storage and oversized return rates",
        detail:
          "If sending stock into FBA instead of Merchant Fulfilled (FBM), override fixed fees or add pick-and-pack + FBA storage fees into Packaging Cost.",
      },
    ],
    faqs: [
      {
        q: "How much does Amazon Handmade charge per sale?",
        a: "Amazon Handmade charges a flat 15% referral fee on the total transaction amount (item price + buyer-paid shipping + gift wrap), with a $1.00 minimum referral fee on certain low-price orders.",
      },
      {
        q: "Do Amazon Handmade sellers pay the $39.99 monthly subscription?",
        a: "No—approved Amazon Handmade makers receive a permanent waiver on the $39.99/month Professional selling plan fee as long as Handmade remains their primary catalog.",
      },
      {
        q: "Is Amazon Handmade cheaper than Etsy?",
        a: "Standard US Etsy (~9.5% + $0.45) is cheaper on orders above ~$10 unless you trigger Etsy Offsite Ads (21.5%–24.5% total), where Amazon Handmade's 15% rate is lower.",
      },
      {
        q: "Does Amazon Handmade charge a $0.20 listing fee?",
        a: "No—there are no per-listing publishing or 4-month renewal fees on Amazon Handmade.",
      },
      {
        q: "How do I price Merchant Fulfilled (FBM) vs. FBA?",
        a: "Keep FBM postage in Buyer-Paid Shipping (or baked into price with free shipping), and for FBA add exact fulfillment weight fees directly into Packaging Cost.",
      },
      {
        q: "Can I add custom personalization time for Amazon Custom orders?",
        a: "Yes—enter buyer text/font preview and layout verification time in Setup Minutes before publishing ASIN prices.",
      },
    ],
    relatedSlugs: [
      "etsy-fee-calculator",
      "shopify-vs-etsy-pricing-calculator",
      "faire-wholesale-pricing-calculator",
      "tumbler-engraving-calculator",
    ],
  },
];
