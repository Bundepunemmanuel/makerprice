export const MACHINE_PAGES = [
  {
    slug: "bambu-lab-x1c-p1s-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Bambu Lab X1C / P1S",
    name: "Bambu Lab X1C & P1S 3D Printer Hourly Cost Calculator",
    title: "Bambu Lab X1C & P1S Operating Cost & Hourly Rate Calc",
    description:
      "Calculate Bambu Lab X1C and P1S running cost per hour—covering depreciation, hardened nozzles, AMS PTFE wear, 110W power draw, and suggested shop rates.",
    intro:
      "Model your exact hourly floor and billed quote rate for CoreXY Bambu Lab X1C and P1S printers (single spool or AMS combo) based on real component lifespans and annual print hours.",
    presetId: "fdm_multicolor",
    specs: {
      purchasePrice: 1150,
      lifespanHours: 4000,
      wattage: 110,
      electricityRate: 0.16,
      annualMaintenance: 240,
      annualHours: 1400,
      overheadPerHour: 0.5,
      billedRate: 2.25,
      machineClass: "CoreXY enclosed FDM (256×256×256 mm)",
      typicalPowerNote: "~105W average PLA · ~220W peak bed heat-up / ABS",
      keyConsumables: "Hardened steel nozzles, AMS PTFE tubes, filament cutter blades, PEI plates",
    },
    maintenanceItems: [
      {
        part: "AMS PTFE tubes & filament cutter blades",
        interval: "Every 400–800 print hours on multi-color runs",
        impact: "High-swap prints wear bowden bends and cutter edges faster than single-color work.",
      },
      {
        part: "Hotend nozzle & silicone socks",
        interval: "800–1,500 hrs (sooner with CF/GF filaments)",
        impact: "Hardened steel assemblies run ~$35; brass or abrasive wear accelerates maintenance cost.",
      },
      {
        part: "Build plates & CoreXY belts",
        interval: "Textured PEI every 6–12 months; belts ~2,500 hrs",
        impact: "Planned reserves prevent surprise downtime during busy holiday batches.",
      },
    ],
    faqs: [
      {
        q: "How much electricity does a Bambu Lab X1C or P1S use per hour?",
        a: "During steady PLA printing, average draw sits around 95–120W (~$0.02/hr at $0.16/kWh). Printing ABS/ASA at a 100°C bed increases average draw closer to 180–240W (~$0.03–$0.04/hr).",
      },
      {
        q: "What hourly machine rate should I enter for an X1C or P1S?",
        a: "Raw operating floor (wear + power + parts + light shop allocation) lands around $0.90–$1.10/hr, while commercial print farms commonly bill $1.75–$3.00/hr depending on backlog and AMS complexity.",
      },
      {
        q: "How many print hours does a Bambu X1C or P1S last before major overhaul?",
        a: "CoreXY frames routinely pass 3,500–5,000+ hours when rods, lead screws, and belts are maintained—so budgeting a 4,000-hour depreciation window protects capital.",
      },
      {
        q: "Does adding an AMS unit increase hourly operating cost?",
        a: "Yes. Beyond higher upfront hardware cost (~$1,150–$1,450 total), AMS setups add cutter blade replacements, hub gears, and desiccant maintenance.",
      },
      {
        q: "Does this account for AMS purge filament waste?",
        a: "Machine hourly rate covers printer wear and electricity—pair it with our Multi-Color AMS Cost Calculator to bill flushed and prime-tower grams separately.",
      },
    ],
    relatedSlugs: [
      "multicolor-ams-cost-calculator",
      "bambu-lab-a1-mini-cost-calculator",
      "3d-printing-cost-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
  {
    slug: "bambu-lab-a1-mini-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Bambu Lab A1 / Mini",
    name: "Bambu Lab A1 & A1 Mini Cost Per Hour Calculator",
    title: "Bambu Lab A1 & A1 Mini Cost Per Hour Calculator",
    description:
      "Calculate true hourly depreciation, 85W power draw, maintenance reserves, and suggested shop rates for Bambu Lab A1 and A1 Mini 3D printers.",
    intro:
      "Budget-friendly bed-slinger printers like the Bambu Lab A1 and A1 Mini achieve remarkably low cost per hour. Plug in your exact combo purchase price and annual output to calculate a clean shop floor.",
    presetId: "fdm",
    specs: {
      purchasePrice: 460,
      lifespanHours: 3500,
      wattage: 85,
      electricityRate: 0.16,
      annualMaintenance: 130,
      annualHours: 1200,
      overheadPerHour: 0.35,
      billedRate: 1.5,
      machineClass: "Open-frame bed-slinger (180³ or 256³ mm)",
      typicalPowerNote: "~75–95W steady PLA/PETG average draw",
      keyConsumables: "Quick-swap hotends, PEI sheets, PTFE bowden tubing, silicone brush wipes",
    },
    maintenanceItems: [
      {
        part: "Quick-swap hotend nozzles",
        interval: "Every 700–1,200 print hours",
        impact: "Magnetic quick-swap nozzles ($12–$15) keep swaps under 2 minutes with low annual spend.",
      },
      {
        part: "Linear rail lubrication & silicone nozzle wipers",
        interval: "Monthly cleaning & re-greasing",
        impact: "Keeps input-shaping speed accurate without X/Y bearing chatter.",
      },
      {
        part: "AMS Lite PTFE feeder tubes",
        interval: "Every 500–900 multi-color hours",
        impact: "Exposed four-tube routing sees flexing friction on high-frequency color changes.",
      },
    ],
    faqs: [
      {
        q: "What is the operating cost per hour of a Bambu A1 or A1 Mini?",
        a: "Because upfront purchase price ($250–$550 with AMS Lite) and wattage (~85W) are modest, raw operating floor typically lands near $0.55–$0.65/hr before your billed shop markup.",
      },
      {
        q: "How much power does an A1 Mini use on an 8-hour print?",
        a: "At ~85W average, an 8-hour print consumes roughly 0.68 kWh—about $0.11 at $0.16/kWh.",
      },
      {
        q: "Should A1 prints be priced much lower than X1C prints?",
        a: "Your raw floor is lower, though busy shops still charge $1.25–$1.75/hr for bed capacity on PLA/PETG jobs while reserving enclosed CoreXY machines for ASA/ABS or tall parts.",
      },
      {
        q: "What lifespan hours make sense for a Bambu A1?",
        a: "Setting 3,000–3,500 hours amortizes the machine smoothly over 2–3 years of commercial side-hustle use.",
      },
      {
        q: "Can I use A1 rates for batch print-farm quotes?",
        a: "Yes—take your suggested rate from the summary card and paste it into the 3D Print Batch Quote Calculator for 25–100 unit runs.",
      },
    ],
    relatedSlugs: [
      "bambu-lab-x1c-p1s-cost-calculator",
      "3d-printed-keychain-calculator",
      "3d-printing-cost-calculator",
      "3d-print-batch-quote-calculator",
    ],
  },
  {
    slug: "prusa-mk4s-xl-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Prusa MK4S / XL",
    name: "Prusa MK4S & Prusa XL Operating Cost Calculator",
    title: "Prusa MK4S & Prusa XL Hourly Operating Cost Calculator",
    description:
      "Calculate depreciation, high-flow nozzle wear, electricity, and commercial hourly shop rates for Prusa MK4S and multi-tool Prusa XL printers.",
    intro:
      "Prusa MK4S and Prusa XL toolchangers carry higher initial investment and longer structural lifespans. Configure purchase price (single or 5-tool XL) and annual print hours for accurate engineering quotes.",
    presetId: "fdm",
    specs: {
      purchasePrice: 1100,
      lifespanHours: 6000,
      wattage: 120,
      electricityRate: 0.16,
      annualMaintenance: 180,
      annualHours: 1400,
      overheadPerHour: 0.5,
      billedRate: 2.0,
      machineClass: "Workhorse FDM / Multi-Toolchanger",
      typicalPowerNote: "~110–130W MK4S steady · ~250W+ multi-head XL",
      keyConsumables: "Nextruder CHT/obXidian nozzles, satin/textured PEI sheets, thermistor/heater blocks",
    },
    maintenanceItems: [
      {
        part: "Nextruder nozzles & planetary gear grease",
        interval: "Every 1,000–1,500 hours",
        impact: "High-flow and hardened nozzles cost more per unit ($30–$60) than standard V6 tips.",
      },
      {
        part: "PEI spring steel build sheets",
        interval: "Smooth/satin surfaces rotated yearly",
        impact: "Heavy PETG and ASA farm production wears surface coatings steadily.",
      },
      {
        part: "Multi-tool dock calibration (XL)",
        interval: "Quarterly pin & dock check",
        impact: "Keeps 5-tool zero-purge alignment tight across long multi-material engineering prints.",
      },
    ],
    faqs: [
      {
        q: "How long do Prusa printers last for depreciation calculations?",
        a: "Prusa frames and linear bearings routinely exceed 5,000–8,000+ hours in print farms, supporting a 6,000-hour depreciation schedule.",
      },
      {
        q: "How do I adjust this calculator for a 5-toolhead Prusa XL?",
        a: "Change Purchase Price to ~$3,500–$4,000, raise Average Power Draw to ~220–260W, and double Annual Maintenance to cover 5 separate extruders and tool docks.",
      },
      {
        q: "Why does a multi-tool XL reduce filament cost vs. single-nozzle AMS?",
        a: "Dedicated toolheads swap colors without flushing large purge poops—letting you charge slightly higher hourly machine rate while slashing material waste.",
      },
      {
        q: "What hourly rate do commercial Prusa print farms charge?",
        a: "Single-extruder MK4S farms typically bill $1.75–$2.75/hr for machine time, while multi-material XL jobs bill $3.50–$6.00/hr.",
      },
      {
        q: "Where does CAD slicing and tolerance testing belong?",
        a: "Machine hourly rate covers print runtime only—add slicing and QC minutes in Setup/Labor inside our 3D Print Batch Calculator.",
      },
    ],
    relatedSlugs: [
      "3d-print-batch-quote-calculator",
      "tpu-cf-nylon-print-cost-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
      "3d-printing-cost-calculator",
    ],
  },
  {
    slug: "elegoo-saturn-resin-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Elegoo Saturn Resin",
    name: "Elegoo Saturn & MSLA Resin Printer Hourly Cost Calculator",
    title: "Elegoo Saturn & MSLA Resin Hourly Cost Calculator",
    description:
      "Calculate real Elegoo Saturn and Mars MSLA hourly cost—factoring 2,000-hour monochrome LCD lifespan, FEP film swaps, wash/cure stations, and power draw.",
    intro:
      "Resin printers carry lower upfront prices than flagship CoreXY machines, yet monochrome LCD screens and release films wear out much faster per UV hour. Quantify your exact MSLA hourly floor here.",
    presetId: "resin",
    specs: {
      purchasePrice: 650,
      lifespanHours: 2000,
      wattage: 110,
      electricityRate: 0.16,
      annualMaintenance: 260,
      annualHours: 700,
      overheadPerHour: 0.75,
      billedRate: 3.0,
      machineClass: "12K/14K MSLA Resin + Wash & Cure Setup",
      typicalPowerNote: "~90–120W combined UV matrix + wash/cure cycles",
      keyConsumables: "Monochrome LCD panels ($110–$170), ACF/NFEP release films, carbon filters",
    },
    maintenanceItems: [
      {
        part: "Monochrome LCD exposure screen",
        interval: "~1,800–2,200 UV hours (or accidental puncture)",
        impact: "A $130 replacement LCD alone adds ~$0.07/hr even before full printer depreciation.",
      },
      {
        part: "ACF / PFA / nFEP vat release film",
        interval: "Every 30–60 full plates",
        impact: "Cloudy or dented vat films cause failed supports and resin leaks onto the screen.",
      },
      {
        part: "Air purifier carbon blocks & UV curing LEDs",
        interval: "Quarterly active carbon swaps",
        impact: "Essential shop consumable overhead alongside IPA and gloves.",
      },
    ],
    faqs: [
      {
        q: "Why is MSLA resin hourly depreciation higher than FDM?",
        a: "Monochrome LCDs slowly dim from UV heat over ~2,000 exposure hours, so machine lifespan is roughly half that of a mechanical FDM gantry.",
      },
      {
        q: "Should I include my Wash & Cure station in Purchase Price?",
        a: "Yes—combining the Saturn/Mars printer (~$400–$500) plus Wash & Cure (~$150–$200) reflects your real capital equipment cost.",
      },
      {
        q: "Where do IPA alcohol, nitrile gloves, and paper towels go?",
        a: "Keep variable consumables (IPA, gloves, strainers) in Extras Cost per job inside our Resin Print Cost Calculator, and keep fixed hardware wear (FEP, LCD, carbon filters) here.",
      },
      {
        q: "How much electricity does an Elegoo Saturn use per print?",
        a: "Around 90–110W during UV exposure—roughly $0.05–$0.09 for a 4-hour plate at $0.16/kWh.",
      },
      {
        q: "What hourly machine rate works best for custom resin miniatures?",
        a: "Most miniature shops bill $2.50–$4.00/hr for printer capacity, plus hands-on support removal and wash/cure labor.",
      },
    ],
    relatedSlugs: [
      "resin-print-cost-calculator",
      "3d-printing-cost-calculator",
      "cosplay-prop-3d-print-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
    ],
  },
  {
    slug: "xtool-p2-s1-laser-rate-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "xTool P2 / S1 / F1",
    name: "xTool P2, S1 & F1 Laser Hourly Rate Calculator",
    title: "xTool P2, S1 & F1 Laser Hourly Operating Cost Calc",
    description:
      "Calculate operating floor and shop hourly rates for xTool P2 (55W CO₂), S1 (40W Diode), and F1 galvo lasers—including tube, lens, exhaust, and rotary reserves.",
    intro:
      "xTool's lineup spans galvo diodes (F1), enclosed diodes (S1), and smart 55W CO₂ cutters (P2). Pre-loaded with P2 55W workshop numbers—or adjust Purchase Price for S1 and F1 setups below.",
    presetId: "co2",
    specs: {
      purchasePrice: 4400,
      lifespanHours: 4500,
      wattage: 480,
      electricityRate: 0.16,
      annualMaintenance: 420,
      annualHours: 750,
      overheadPerHour: 2.0,
      billedRate: 18.0,
      machineClass: "55W Smart CO₂ / Diode Hybrid Lineup",
      typicalPowerNote: "~480W laser + exhaust + honeycomb ventilation",
      keyConsumables: "CO₂ glass tube (~$350), ZnSe focus lenses, mirrors, inline exhaust filters",
    },
    maintenanceItems: [
      {
        part: "55W CO₂ tube & internal coolant flush (P2)",
        interval: "2,500–4,500 active firing hours or 2–3 years",
        impact: "Tube degradation happens with age as well as hours, making annual reserves crucial.",
      },
      {
        part: "Focus lenses, mirror optics & air-assist nozzles",
        interval: "Weekly cleaning; lens swaps yearly",
        impact: "Resinous woods (plywood/MDF) cloud lenses fast and drop cutting power.",
      },
      {
        part: "Fume extractor HEPA & carbon cartridges",
        interval: "Every 150–300 cutting hours (if indoor filtered)",
        impact: "Replacement filter packs ($150–$300) belong in Annual Maintenance or Overhead.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge per minute for an xTool P2?",
        a: "Raw operating floor sits around $3.50–$4.20/hr ($0.06–$0.07/min), while most shops bill $15–$25/hr ($0.25–$0.42/min) for CO₂ capacity and fast ROI.",
      },
      {
        q: "How should I configure inputs for an xTool S1 40W diode?",
        a: "Set Purchase Price to ~$1,800–$2,200, Lifespan to 4,000–5,000 hours, Wattage to ~220W, and Annual Maintenance to ~$180.",
      },
      {
        q: "What about an xTool F1 or F1 Ultra galvo laser?",
        a: "Galvo IR/fiber sources last much longer (10,000+ hrs) and run short 10–60 second marks—focus more on billed setup and per-job minimums than raw minute rates.",
      },
      {
        q: "Why include Shop Overhead/hr on laser machines?",
        a: "Lasers demand LightBurn/XCS workflow, inline exhaust power, shop square footage, and fire safety equipment.",
      },
      {
        q: "Does rotary engraving change the machine hourly rate?",
        a: "Machine wear stays similar—account for the extra chuck swap and leveling time in Setup Minutes inside the Tumbler or Glassware calculators.",
      },
    ],
    relatedSlugs: [
      "acrylic-sign-pricing-calculator",
      "tumbler-engraving-calculator",
      "omtech-co2-laser-rate-calculator",
      "diode-laser-cost-calculator",
    ],
  },
  {
    slug: "glowforge-laser-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Glowforge Pro / Plus",
    name: "Glowforge Pro, Plus & Aura Hourly Cost Calculator",
    title: "Glowforge Pro, Plus & Aura Operating Cost Calculator",
    description:
      "Calculate real Glowforge hourly depreciation, glass tube replacement reserves, air filter cartridges, and shop billing rates for Pro, Plus, and Aura units.",
    intro:
      "Glowforge machines pair high upfront capital with proprietary tube service and filter cartridge expenses. Model your true hourly break-even floor here before quoting craft-fair or Etsy wood and acrylic jobs.",
    presetId: "co2",
    specs: {
      purchasePrice: 5995,
      lifespanHours: 3000,
      wattage: 500,
      electricityRate: 0.16,
      annualMaintenance: 550,
      annualHours: 650,
      overheadPerHour: 2.0,
      billedRate: 20.0,
      machineClass: "40W–45W Desktop Cloud CO₂ Laser",
      typicalPowerNote: "~500W average cutting + internal cooling fans",
      keyConsumables: "Factory CO₂ tube service (~$500+), printer head lenses, crumb trays, inline filters",
    },
    maintenanceItems: [
      {
        part: "CO₂ laser tube replacement reserve",
        interval: "~2,000–3,000 hours or 2–3 years",
        impact: "Factoring $500–$1,000 service/shipping reserves prevents a surprise repair bill.",
      },
      {
        part: "Optical windows, camera lens & exhaust fan",
        interval: "Routine alcohol wipe + deep fan clean",
        impact: "Smoke buildup on optics slows cuts and voids clean engraving edges.",
      },
      {
        part: "Glowforge Air Filter cartridges (if used)",
        interval: "Every 30–100 hours on heavy MDF/wood",
        impact: "Proprietary $250 cartridges can add $2–$6/hr—vent outside whenever possible.",
      },
    ],
    faqs: [
      {
        q: "What hourly rate should I charge on a Glowforge Pro or Plus?",
        a: "Raw machine floor (especially with tube reserves and shop overhead) typically hits $4.80–$5.50/hr, so commercial shops commonly bill $18–$28/hr ($0.30–$0.47/min).",
      },
      {
        q: "How much does using an indoor Glowforge filter add per hour?",
        a: "A $250 filter cartridge lasting ~60 heavy cutting hours adds over $4.00/hr by itself. Increase Shop Overhead/hr here if you don't vent out a window.",
      },
      {
        q: "Should I include Glowforge Premium subscription in Overhead?",
        a: "Yes—dividing ~$240–$600/yr by your annual cutting hours adds ~$0.40–$0.90/hr directly into Shop Overhead.",
      },
      {
        q: "How do settings differ for a Glowforge Aura diode?",
        a: "For Aura, lower Purchase Price to ~$1,199, Wattage to ~120W, and Annual Maintenance to ~$120—and keep in mind cut speeds are slower than CO₂.",
      },
      {
        q: "How do I translate this hourly rate into product quotes?",
        a: "Enter the suggested billed rate in Machine Rate inside our Acrylic Signs, Ornaments, or Cutting Board calculators.",
      },
    ],
    relatedSlugs: [
      "acrylic-sign-pricing-calculator",
      "engraved-ornament-pricing-calculator",
      "baltic-birch-laser-cutting-calculator",
      "xtool-p2-s1-laser-rate-calculator",
    ],
  },
  {
    slug: "omtech-co2-laser-rate-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "OMTech 60W–100W CO₂",
    name: "OMTech 60W–100W CO₂ Laser Hourly Rate Calculator",
    title: "OMTech 60W–100W CO₂ Laser Hourly Rate & Chiller Calc",
    description:
      "Calculate operating floor and shop rates for OMTech 60W, 80W, and 100W cabinet CO₂ lasers—including CW-5200 chiller draw, exhaust blowers, and tube wear.",
    intro:
      "Cabinet CO₂ gantry lasers (like OMTech 60W–100W models) draw more power with chillers and exhaust fans, yet offer huge bed efficiency and lower cost per part. Calculate exact cabinet running rates below.",
    presetId: "co2",
    specs: {
      purchasePrice: 3600,
      lifespanHours: 5000,
      wattage: 950,
      electricityRate: 0.16,
      annualMaintenance: 450,
      annualHours: 900,
      overheadPerHour: 2.0,
      billedRate: 18.0,
      machineClass: "60W–100W Gantry CO₂ + CW-5200 Chiller",
      typicalPowerNote: "~950W combined laser PSU, active chiller, air pump & blower",
      keyConsumables: "60W–100W glass tubes ($250–$500), Mo/Si mirrors, ZnSe lenses, distilled coolant",
    },
    maintenanceItems: [
      {
        part: "Glass CO₂ laser tube & high-voltage PSU",
        interval: "3,000–6,000 hrs (or ~2–4 years)",
        impact: "Aftermarket glass tubes keep replacement parts affordable ($250–$500) per swap.",
      },
      {
        part: "CW-5200 active water chiller & exhaust blower",
        interval: "Annual distilled water + radiator dust clean",
        impact: "Adds ~500W combined electrical load plus compressor wear.",
      },
      {
        part: "Three reflective mirrors + ZnSe focal lens",
        interval: "Monthly alignment & alcohol clean",
        impact: "Clean optics preserve single-pass birch and thick acrylic cut speeds.",
      },
    ],
    faqs: [
      {
        q: "How much electricity does a 60W or 80W CO₂ laser with a chiller use?",
        a: "Counting the laser power supply, CW-5200 refrigerant chiller, air compressor, and 6-inch exhaust blower, total draw averages 800–1,100W (~$0.15/hr at $0.16/kWh).",
      },
      {
        q: "What should I bill per hour for a commercial cabinet CO₂ laser?",
        a: "Operating floor lands near $3.35–$4.00/hr; shops commonly bill $15–$25/hr (or $30+/hr for large 24×36 beds) to reflect fast production throughput.",
      },
      {
        q: "Why does bed size improve per-unit profitability?",
        a: "Cutting 24 coasters or 30 ornaments on one large honeycomb bed dramatically lowers Machine Minutes per unit compared to small desktop beds.",
      },
      {
        q: "Do RF metal CO₂ tubes have different numbers?",
        a: "Yes—RF metal tubes cost far more upfront ($6,000–$18,000 machine) yet last 20,000+ hours and can be refilled. Adjust Purchase Price and Lifespan Hours accordingly.",
      },
      {
        q: "Should LightBurn renewals and compressor upgrades go in Overhead?",
        a: "Yes—divide annual software, air-dryer filters, and shop space cost by Annual Hours and add into Shop Overhead/hr.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "baltic-birch-laser-cutting-calculator",
      "cutting-board-calculator",
      "xtool-p2-s1-laser-rate-calculator",
    ],
  },
  {
    slug: "fiber-mopa-laser-rate-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Fiber / MOPA Laser",
    name: "20W–60W Fiber & MOPA Laser Hourly Rate Calculator",
    title: "Fiber & MOPA Laser Hourly Rate Calculator (20W–60W)",
    description:
      "Calculate real depreciation, 10,000+ hr source life, F-theta lens maintenance, and high-margin hourly rates for 20W–60W fiber and MOPA galvo metal lasers.",
    intro:
      "Fiber and MOPA galvo lasers last 10,000–50,000+ hours with tiny maintenance needs and blazing marking speeds. Because jobs finish in seconds, billed hourly rates and per-job minimums drive real profitability.",
    presetId: "fiber",
    specs: {
      purchasePrice: 4500,
      lifespanHours: 10000,
      wattage: 350,
      electricityRate: 0.16,
      annualMaintenance: 250,
      annualHours: 700,
      overheadPerHour: 2.0,
      billedRate: 22.0,
      machineClass: "20W–60W Galvo Fiber / MOPA Metal Laser",
      typicalPowerNote: "~350W average source + air-cooled galvo head",
      keyConsumables: "F-theta scan lenses, protective cover glass, rotary chucks, fume filters",
    },
    maintenanceItems: [
      {
        part: "Fiber laser source (10,000–50,000 hr rating)",
        interval: "Multi-year solid-state source life",
        impact: "Very low hourly wear ($0.45/hr on a conservative 10,000-hr accounting schedule).",
      },
      {
        part: "F-theta lens protective glass & fume extraction",
        interval: "Wipe before deep steel/brass passes",
        impact: "Metal spatter and brass fumes pit unprotected lenses quickly without cover glass.",
      },
      {
        part: "Laser safety enclosure & OD6+ viewing glass",
        interval: "One-time cap-ex included in purchase price",
        impact: "1064nm stray reflections require certified eye safety and smoke capture.",
      },
    ],
    faqs: [
      {
        q: "How much should I charge per hour for a fiber or MOPA laser?",
        a: "Raw floor is only ~$2.80–$3.20/hr thanks to long source life, yet shops routinely bill $22–$45+/hr because galvo heads finish 5×–20× more parts per hour than gantry lasers.",
      },
      {
        q: "Why shouldn't I drop prices just because fiber marking takes 15 seconds?",
        a: "Fast machine cycles make blank alignment, fixture building, and order handling your real cost bottleneck—keep realistic Setup Minutes and a minimum job price.",
      },
      {
        q: "How much more does a MOPA laser cost to run than standard Q-switched fiber?",
        a: "Power and wear are nearly identical; bump Purchase Price up by ~$1,000–$2,000 to cover MOPA pulse-control hardware used for black/color stainless marking.",
      },
      {
        q: "What items fit fiber laser pricing calculators best?",
        a: "Metal business cards, stainless tumblers, anodized dog tags, brass challenge coins, tools, and corporate metal swag.",
      },
      {
        q: "Do I need marking sprays like Cermark with a fiber laser?",
        a: "No—fiber lasers mark bare stainless, titanium, brass, aluminum, and coated metals directly without spray consumables.",
      },
    ],
    relatedSlugs: [
      "metal-business-card-pricing-calculator",
      "dog-tag-engraving-calculator",
      "bulk-laser-quote-calculator",
      "omtech-co2-laser-rate-calculator",
    ],
  },
  {
    slug: "diode-laser-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Diode Laser (10W–40W)",
    name: "10W–40W Desktop Diode Laser Operating Cost Calculator",
    title: "Diode Laser Hourly Cost Calculator (10W–40W Modules)",
    description:
      "Calculate hourly operating cost, diode module replacement reserves, air-assist draw, and practical shop rates for 10W, 20W, and 40W diode lasers.",
    intro:
      "Desktop diode lasers keep entry costs and electricity tiny—making them ideal for slate coasters, wood keychains, and leatherette patches. Model realistic diode module lifespan and air-assist costs here.",
    presetId: "diode",
    specs: {
      purchasePrice: 900,
      lifespanHours: 4000,
      wattage: 120,
      electricityRate: 0.16,
      annualMaintenance: 120,
      annualHours: 600,
      overheadPerHour: 1.0,
      billedRate: 8.0,
      machineClass: "10W–40W Open/Enclosed Optical Diode",
      typicalPowerNote: "~120W combined laser module, stepper motors & air-assist pump",
      keyConsumables: "Diode replacement lenses/glass, air-assist tubing, belts, replacement laser head",
    },
    maintenanceItems: [
      {
        part: "Optical diode module (~3,000–5,000 hr high-power life)",
        interval: "Module swap or power loss check after ~4,000 hrs",
        impact: "At $900 setup price over 4,000 hrs, hardware depreciation runs just $0.23/hr.",
      },
      {
        part: "Protective sapphire / glass lens window",
        interval: "Clean every 2–4 cutting hours on wood",
        impact: "Running without air assist chars protective glass fast, starving beam power.",
      },
      {
        part: "Rubber GT2 belts & POM wheels",
        interval: "Tension check monthly; swap yearly",
        impact: "Keeps circular coasters and fine text crisp without backlash distortion.",
      },
    ],
    faqs: [
      {
        q: "What is the true operating cost per hour of a 20W diode laser?",
        a: "Hardware wear, 120W power draw (~$0.02/hr), and yearly lenses put raw floor around $0.45/hr ($1.45/hr with shop overhead)—making $6–$12/hr a healthy billed shop rate.",
      },
      {
        q: "Can a diode laser compete with CO₂ on price?",
        a: "For engraving slate coasters, leather patches, and wood tags, yes—diode machines earn strong margins. For thick plywood or clear acrylic cutting, slower speeds push labor higher.",
      },
      {
        q: "Does running at 100% power shorten diode laser lifespan?",
        a: "Yes—running continuously at 95%–100% overheats laser diodes faster. Many shops drop lifespan hours from 5,000 down to 3,000 if doing heavy cutting.",
      },
      {
        q: "How do I account for a $1,800 40W enclosed diode setup?",
        a: "Update Purchase Price to 1800 and Wattage to ~200W in the calculator above to recalculate your new hourly floor instantly.",
      },
      {
        q: "Which products work best on desktop diode lasers?",
        a: "Slate coasters, anodized aluminum cards/tags, wooden ornaments, leatherette patches, and bamboo boards.",
      },
    ],
    relatedSlugs: [
      "slate-coaster-calculator",
      "engraved-keychain-pricing-calculator",
      "engraved-ornament-pricing-calculator",
      "xtool-p2-s1-laser-rate-calculator",
    ],
  },
  {
    slug: "creality-k1-k2-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Creality K1 / K2 Plus",
    name: "Creality K1, K1 Max & K2 Plus Hourly Cost Calculator",
    title: "Creality K1, K1 Max & K2 Plus Hourly Cost Calculator",
    description:
      "Calculate Creality K1, K1 Max, and K2 Plus CoreXY hourly operating cost—covering heated-bed AC power draw, Unicorn/hardened nozzles, CFS wear, and farm rates.",
    intro:
      "High-speed enclosed Creality K1 and CFS-equipped K2 Plus printers draw higher AC heater wattage during rapid heat-up and chamber runs. Model real CoreXY wear, nozzle swaps, and farm billing here.",
    presetId: "fdm",
    specs: {
      purchasePrice: 850,
      lifespanHours: 3500,
      wattage: 210,
      electricityRate: 0.16,
      annualMaintenance: 185,
      annualHours: 1200,
      overheadPerHour: 0.5,
      billedRate: 2.0,
      machineClass: "High-Speed Enclosed CoreXY FDM",
      typicalPowerNote: "~180–230W average during heated-chamber PLA/PETG/ASA",
      keyConsumables: "Unicorn quick-swap hardened nozzles, PEI plates, CoreXY belts & CFS PTFE tubes",
    },
    maintenanceItems: [
      {
        part: "Unicorn / K1 hardened steel nozzles & extruder gears",
        interval: "Every 400–800 hours (sooner with CF/GF)",
        impact: "All-in-one ceramic hotend nozzles (~$25–$35 each) cost more per swap than legacy brass tips.",
      },
      {
        part: "Motion belts, X-axis bushings & linear rods",
        interval: "Inspect & tension every 600–1,000 hours",
        impact: "600mm/s travel speeds accelerate belt wear and require periodic input-shaper recalibration.",
      },
      {
        part: "Silicone sock, textured PEI plate & HEPA carbon filter",
        interval: "Plate & filter every 6–12 months",
        impact: "Printing ASA or ABS clogs enclosed carbon filters steadily across batch production.",
      },
    ],
    faqs: [
      {
        q: "How much electricity does a Creality K1 Max or K2 Plus use per hour?",
        a: "While peak AC bed heating reaches 1,000W for the first 2 minutes, steady-state printing averages ~180–230W—roughly $0.03–$0.04/hr at $0.16/kWh.",
      },
      {
        q: "How do I adjust inputs for a multi-color Creality K2 Plus Combo?",
        a: "Raise Purchase Price to ~$1,500, increase Annual Maintenance to ~$260 for CFS hub and cutter wear, and price purge filament inside our Multi-Color AMS Calculator.",
      },
      {
        q: "Does faster CoreXY printing change hourly billing vs. an Ender 3?",
        a: "Because a K1 finishes an item in 2–3× fewer hours, charging $1.75–$2.50/hr keeps total job machine cost fair while lifting daily output per square foot.",
      },
      {
        q: "What lifespan hours are realistic for high-speed Creality printers?",
        a: "3,500 hours is a practical accounting lifespan before hotend assemblies, fans, and linear rails need major overhaul.",
      },
      {
        q: "Which commercial jobs fit K1 Max / K2 Plus best?",
        a: "Large-format Gridfinity bins, automotive ABS/ASA brackets, cosplay helmets, and multi-plate Etsy batches.",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "gridfinity-organizer-cost-calculator",
      "automotive-bracket-3d-print-calculator",
      "bambu-lab-x1c-p1s-cost-calculator",
    ],
  },
  {
    slug: "ender-3-neptune-farm-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Ender 3 / Neptune",
    name: "Creality Ender 3 & Elegoo Neptune Farm Cost Calculator",
    title: "Ender 3 & Elegoo Neptune Hourly Print Cost Calculator",
    description:
      "Model operating floor, POM wheel & brass nozzle swaps, bed power draw, and budget print-farm hourly billing for Creality Ender 3 V3 and Elegoo Neptune printers.",
    intro:
      "Entry-level bedslingers like the Ender 3 V3 and Elegoo Neptune series offer ultra-low capital cost, though slower cycle times and higher calibration/wear maintenance shape your true hourly floor.",
    presetId: "fdm",
    specs: {
      purchasePrice: 280,
      lifespanHours: 2800,
      wattage: 135,
      electricityRate: 0.16,
      annualMaintenance: 130,
      annualHours: 1000,
      overheadPerHour: 0.4,
      billedRate: 1.25,
      machineClass: "Budget Bedslinger FDM Farm Unit",
      typicalPowerNote: "~120–150W average printing standard 60°C–70°C beds",
      keyConsumables: "Brass/hardened nozzles, POM V-wheels or linear bearings, PEI sheets, thermistors",
    },
    maintenanceItems: [
      {
        part: "POM V-slot rollers & eccentric nuts (or belt tensioners)",
        interval: "Inspect monthly; replace rollers every 800–1,200 hrs",
        impact: "Flat-spotted wheels cause Z-banding and bed wobble across long overnight runs.",
      },
      {
        part: "Thermistor wires, PTFE heatbreak tubes & brass nozzles",
        interval: "Every 300–500 print hours",
        impact: "Low part cost ($5–$15) adds up through frequent downtime and quick swaps.",
      },
      {
        part: "Magnetic PEI build surface",
        interval: "Every 12–18 months of daily PETG/PLA plates",
        impact: "PETG adhesion eventually pulls PEI coatings off high-mileage sheets.",
      },
    ],
    faqs: [
      {
        q: "Is an Ender 3 cheaper per job than a Bambu P1S or Creality K1?",
        a: "Raw hourly wear is lower ($0.30–$0.70/hr floor), yet slower speeds (e.g., 6 hrs vs. 2.5 hrs) often mean total machine + shop electricity cost per part is similar.",
      },
      {
        q: "How much should I bill per hour for a budget bedslinger farm?",
        a: "Commercial sellers commonly bill $1.00–$1.50/hr to cover maintenance, occasional failed first layers, and shelf capacity.",
      },
      {
        q: "Why use 2,800 lifespan hours instead of 4,000+?",
        a: "Sub-$300 printers experience faster fan, thermistor, and PSU fatigue—so 2,500–3,000 hours creates a safer replacement reserve.",
      },
      {
        q: "Where should bed-leveling checks and glue stick prep be counted?",
        a: "Track pre-print prep inside Labor Minutes on the main 3D Print Cost Calculator rather than inflating machine electricity.",
      },
      {
        q: "How do multi-printer farms adjust Overhead Per Hour?",
        a: "Divide monthly shop electricity, shelving, filament dryers, and rent across total monthly fleet hours (often $0.25–$0.50/hr per printer).",
      },
    ],
    relatedSlugs: [
      "3d-printing-cost-calculator",
      "3d-print-batch-quote-calculator",
      "cookie-cutter-3d-print-calculator",
      "bambu-lab-a1-mini-cost-calculator",
    ],
  },
  {
    slug: "anycubic-photon-resin-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Anycubic Photon Resin",
    name: "Anycubic Photon Mono M5s & M7 Resin Hourly Calculator",
    title: "Anycubic Photon Mono M5s & M7 Resin Cost Calculator",
    description:
      "Calculate Anycubic Photon Mono M5s, M7, and Wash & Cure hourly machine rate—including 14K LCD lifespan, ACF high-speed vat films, and power usage.",
    intro:
      "High-speed Anycubic Photon Mono M5s and M7 printers accelerate layer times with ACF release films and smart leveling modules, shifting maintenance heavily toward LCD panels and fast-wear films.",
    presetId: "resin",
    specs: {
      purchasePrice: 680,
      lifespanHours: 2000,
      wattage: 115,
      electricityRate: 0.16,
      annualMaintenance: 280,
      annualHours: 700,
      overheadPerHour: 0.75,
      billedRate: 3.0,
      machineClass: "High-Speed 12K/14K MSLA Resin + Wash & Cure",
      typicalPowerNote: "~100–125W UV array + vat heater (M7 Pro) + Wash/Cure",
      keyConsumables: "14K mono LCD panels, ACF/PFA vat films, vat heater seals, activated charcoal",
    },
    maintenanceItems: [
      {
        part: "12K/14K monochrome UV LCD screen",
        interval: "Every ~1,800–2,200 exposure hours",
        impact: "LCD degradation accounts for the largest single hardware wear expense on MSLA farms.",
      },
      {
        part: "ACF high-speed release film",
        interval: "Every 25–50 full plates (higher peel wear than FEP)",
        impact: "ACF sheets cost roughly 2× standard FEP films ($12–$18 each) in exchange for faster lift speeds.",
      },
      {
        part: "Z-axis linear rail grease & IPA pump gaskets",
        interval: "Inspect quarterly",
        impact: "Resin vapor and IPA gradually dry seals inside automated wash buckets.",
      },
    ],
    faqs: [
      {
        q: "Does the Anycubic Photon M7 Pro vat heater raise electricity cost?",
        a: "Heating resin to 25°C–30°C adds ~40–60W continuously—raising power cost by under $0.01/hr while drastically reducing cold-garage print failures.",
      },
      {
        q: "Why does ACF film raise annual maintenance vs. standard FEP?",
        a: "High-speed ACF films cost more per sheet and crease slightly faster when scraping failed cured bits—budget ~$250–$300/yr for screens plus films.",
      },
      {
        q: "What should I charge per hour for commercial resin miniature plates?",
        a: "Most miniature and jewelry shops bill $2.50–$4.00/hr for machine time on top of resin milliliters, IPA/gloves extras, and support-cleanup labor.",
      },
      {
        q: "Should screen protectors be included in annual maintenance?",
        a: "Yes—tempered glass or PET screen protectors save $150 LCDs from punctured vats and belong in yearly consumables.",
      },
      {
        q: "How many prints can fit into one hourly machine cost?",
        a: "Because MSLA cures an entire plate simultaneously, packing 12 miniatures onto a 4-hour plate splits the hourly machine rate across all 12 units.",
      },
    ],
    relatedSlugs: [
      "resin-print-cost-calculator",
      "tabletop-terrain-mini-base-calculator",
      "elegoo-saturn-resin-cost-calculator",
      "cosplay-prop-3d-print-calculator",
    ],
  },
  {
    slug: "xtool-f1-ultra-galvo-rate-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "xTool F1 / F1 Ultra",
    name: "xTool F1 & F1 Ultra Dual-Laser Galvo Rate Calculator",
    title: "xTool F1 & F1 Ultra Galvo Laser Cost Calculator",
    description:
      "Calculate xTool F1 and F1 Ultra hourly operating floor—comparing 20W diode + 20W fiber/IR dual-source depreciation, conveyor batch speed, and billed rates.",
    intro:
      "Galvo dual-laser units like the xTool F1 and F1 Ultra mark dog tags, metal cards, and jewelry in seconds instead of minutes—requiring higher hourly machine billing so ultra-fast jobs still pay back the equipment.",
    presetId: "fiber",
    specs: {
      purchasePrice: 3800,
      lifespanHours: 8000,
      wattage: 220,
      electricityRate: 0.16,
      annualMaintenance: 240,
      annualHours: 650,
      overheadPerHour: 1.5,
      billedRate: 24.0,
      machineClass: "Dual-Source Galvo (Diode + IR/Fiber)",
      typicalPowerNote: "~180–260W galvo head + inline smoke purifier",
      keyConsumables: "F-theta protective lens glass, smoke purifier HEPA/carbon packs, conveyor belts",
    },
    maintenanceItems: [
      {
        part: "Inline smoke purifier HEPA + carbon cartridge",
        interval: "Every 80–150 cutting/leather hours",
        impact: "Portable enclosures rely heavily on filter cartridges ($80–$140 each) for indoor & craft-fair use.",
      },
      {
        part: "F-theta galvo field lens cleaning",
        interval: "Inspect & clean weekly during metal/slate runs",
        impact: "Vaporized brass or coating residue reduces edge focus across the 220×220mm field.",
      },
      {
        part: "Conveyor feeder mat & alignment jigs",
        interval: "Annual mat refresh if running daily batch cards",
        impact: "Maintains repeatable batch positioning on business cards and dog tags.",
      },
    ],
    faqs: [
      {
        q: "Why should a galvo laser bill $20–$35/hr instead of $8/hr?",
        a: "An F1 Ultra finishes a stainless dog tag or metal business card in 15–45 seconds. At $24/hr that's still only $0.30/unit in machine time—low billing fails to recover a $3,800+ dual-source machine.",
      },
      {
        q: "How do I switch between xTool F1 ($1,400) and F1 Ultra ($3,800)?",
        a: "For the standard portable F1 (10W diode + 2W IR), change Purchase Price to 1400, Lifespan to 5000 hrs, and Wattage to 140W.",
      },
      {
        q: "Does xTool's smoke purifier belong in wattage and maintenance?",
        a: "Yes—running the air purifier inside your shop or at live markets adds ~60–100W power draw and recurring filter pack replacements.",
      },
      {
        q: "Is hourly rate enough for 20-second craft fair live engraving?",
        a: "No—pair your hourly floor with minimum Setup Minutes (e.g., 5–8 min for typing names, framing red-dot preview, and handling payment).",
      },
      {
        q: "What blanks generate the highest return on an F1 Ultra?",
        a: "Anodized metal business cards, stainless pet tags, brass Zippo lighters, slate coasters, and batch wooden keychains.",
      },
    ],
    relatedSlugs: [
      "zippo-lighter-engraving-calculator",
      "metal-business-card-pricing-calculator",
      "dog-tag-engraving-calculator",
      "fiber-mopa-laser-rate-calculator",
    ],
  },
  {
    slug: "thunder-boss-co2-rate-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Thunder / Boss CO₂",
    name: "Thunder Laser & Boss Commercial CO₂ Cost Calculator",
    title: "Thunder & Boss Commercial CO₂ Laser Cost Calculator",
    description:
      "Calculate commercial hourly rates for Thunder Nova/Bolt and Boss CO₂ lasers—factoring glass DC vs. RF metal tube rebuilds, CW-5200 chillers, and blowers.",
    intro:
      "Commercial-cabinet CO₂ systems (Thunder Nova, Bolt RF, and Boss LS series) combine higher upfront capital, CW-5200 refrigerated chillers, and high-CFM exhaust blowers—demanding commercial shop rate floors.",
    presetId: "co2",
    specs: {
      purchasePrice: 9500,
      lifespanHours: 6500,
      wattage: 1150,
      electricityRate: 0.16,
      annualMaintenance: 850,
      annualHours: 1000,
      overheadPerHour: 3.0,
      billedRate: 35.0,
      machineClass: "Commercial Cabinet CO₂ (80W–130W / RF)",
      typicalPowerNote: "~1,000–1,350W combined laser PSU, CW-5200 chiller & exhaust fan",
      keyConsumables: "CO₂ glass/RF tube rebuild, ZnSe lenses, Mo/Si mirrors, coolant & compressor oil",
    },
    maintenanceItems: [
      {
        part: "80W–130W glass tube (or RF metal tube recharge)",
        interval: "Glass: ~4,000–6,000 hrs · RF: ~15,000–20,000 hrs",
        impact: "Commercial replacement tubes ($650–$1,400) or RF gas refills ($2,000+) dominate annual maintenance.",
      },
      {
        part: "CW-5200 chiller distilled water & glycol / cleaner",
        interval: "Flush every 4–6 months",
        impact: "Chiller compressor draws ~400W–550W continuously and protects tube longevity.",
      },
      {
        part: "ZnSe focus lenses, mirrors & air-assist filters",
        interval: "Clean daily/weekly; swap optics every 6–12 months",
        impact: "Dirty #3 mirrors crack quickly at 100W+, causing costly downtime during batch production.",
      },
    ],
    faqs: [
      {
        q: "How should RF metal tubes (like Thunder Bolt) be priced vs. glass DC tubes?",
        a: "RF tubes cost more upfront ($5,500–$15,000) yet last 15,000–25,000 hours between refills—raise Lifespan Hours to 12,000+ and lower glass tube replacement frequency.",
      },
      {
        q: "How much electricity does a commercial CO₂ with CW-5200 chiller use?",
        a: "Laser PSU + CW-5200 compressor + air pump + inline exhaust fan total ~1,000–1,400W, or roughly $0.18–$0.25/hr at $0.16/kWh.",
      },
      {
        q: "What hourly machine rate do commercial laser job shops charge?",
        a: "Small-business production shops typically bill $30–$60/hr ($0.50–$1.00/min) for cabinet CO₂ time, plus design setup and material handling.",
      },
      {
        q: "Does faster commercial cut speed hurt my revenue?",
        a: "Only if you keep hobbyist $10/hr billing! When an 80W Thunder cuts a board 3× faster than a 40W machine, commercial $30–$45/hr rates keep per-piece machine profit strong.",
      },
      {
        q: "What overhead belongs in a commercial laser bay?",
        a: "Include square-footage rent allocation, external ductwork, fire extinguisher servicing, and compressor wear inside Overhead Per Hour.",
      },
    ],
    relatedSlugs: [
      "bulk-laser-quote-calculator",
      "acrylic-sign-pricing-calculator",
      "baltic-birch-laser-cutting-calculator",
      "omtech-co2-laser-rate-calculator",
    ],
  },
  {
    slug: "snapmaker-hybrid-cost-calculator",
    pageType: "machine",
    category: "machines",
    categoryLabel: "Machine Rates",
    shortTitle: "Snapmaker Hybrid",
    name: "Snapmaker Artisan & 2.0 3-in-1 Hourly Cost Calculator",
    title: "Snapmaker Artisan & 2.0 3-in-1 Hourly Cost Calculator",
    description:
      "Calculate Snapmaker Artisan and 2.0 hourly operating cost across 3D printing, diode laser, and CNC toolheads—covering module swaps and enclosure wear.",
    intro:
      "Modular 3-in-1 machines like the Snapmaker Artisan and 2.0 spread capital cost across FDM 3D printing, laser engraving, and light CNC milling—requiring blended maintenance and changeover setup pricing.",
    presetId: "diode",
    specs: {
      purchasePrice: 2800,
      lifespanHours: 4500,
      wattage: 260,
      electricityRate: 0.16,
      annualMaintenance: 240,
      annualHours: 700,
      overheadPerHour: 1.0,
      billedRate: 9.0,
      machineClass: "Modular 3-in-1 (3D Print / Diode Laser / CNC)",
      typicalPowerNote: "~180W 3D print/laser · ~300W+ CNC spindle under load",
      keyConsumables: "Dual-extruder nozzles, laser lens glass, CNC endmills, CNC spoilboards",
    },
    maintenanceItems: [
      {
        part: "Quick-swap toolhead modules & linear actuators",
        interval: "Clean ball-screw dust every 50 CNC hours",
        impact: "Wood/acrylic CNC sawdust shortens linear rail life if spoilboards aren't vacuumed between toolhead swaps.",
      },
      {
        part: "MDF CNC spoilboard & silicone laser slats",
        interval: "Resurface/replace every 4–8 months",
        impact: "Consumable beds get scored by both endmills and laser passes.",
      },
      {
        part: "Nozzles, PEI sheets & CNC carbide endmills",
        interval: "Swap per job family",
        impact: "Broken 1/8-inch carbide bits or clogged dual nozzles add recurring shop costs.",
      },
    ],
    faqs: [
      {
        q: "Should I charge the same hourly rate for Snapmaker 3D printing and CNC?",
        a: "No—use ~$2.50–$4.00/hr for slow overnight 3D printing, $8–$12/hr for 10W/40W laser runs, and $15–$25/hr for attended CNC milling.",
      },
      {
        q: "Where do 10–15 minute toolhead and bed changeover times go?",
        a: "Add plate-swapping and Z-offset homing inside Setup Minutes on the job quote calculator rather than machine runtime.",
      },
      {
        q: "How do I account for the Snapmaker Enclosure & Air Purifier?",
        a: "Include their combined price in Purchase Price (~$2,800 Artisan or ~$1,900 A350T + enclosure) and add HEPA filter packs in Annual Maintenance.",
      },
      {
        q: "Why use 4,500 lifespan hours on modular ball-screw actuators?",
        a: "Snapmaker's metal linear modules outlast budget belt frames when kept free of CNC dust, supporting ~4,500+ productive hours.",
      },
      {
        q: "Can hybrid shops use one machine for mixed wood + 3D-printed products?",
        a: "Yes—inlay signs, custom boxes with 3D-printed latches, and CNC-pocketed plaques with laser lettering are ideal hybrid products.",
      },
    ],
    relatedSlugs: [
      "laser-engraving-pricing-calculator",
      "3d-printing-cost-calculator",
      "wood-challenge-coin-plaque-calculator",
      "diode-laser-cost-calculator",
    ],
  },
];

export function getMachinePageBySlug(slug) {
  return MACHINE_PAGES.find((m) => m.slug === slug) || null;
}

export function getAllMachineSlugs() {
  return MACHINE_PAGES.map((m) => m.slug);
}
