import { importedCaseStudies } from "./importedCaseStudies.js?v=20260428a";
export const navItems = [["Home", "/"], ["Solutions", "/solutions"], ["Industries & Case Studies", "/case-studies"], ["Technology Blog", "/technology-blog"], ["Products", "/products"], ["About", "/about"], ["Contact", "/contact"]];
export const valueCards = [{
  title: "Multi-Year Filter Life",
  text: "Many Jingyuan membrane systems are designed for 2-4 years of service life depending on operating conditions, instead of frequent disposable filter replacement cycles."
}, {
  title: "Regenerable Membrane Technology",
  text: "Washable and backflushable membrane configurations help recover flow, extend filter life, and reduce consumable dependency."
}, {
  title: "Lower Maintenance Burden",
  text: "Fewer consumable changes mean less labor, fewer shutdowns, and a lower-risk maintenance routine for critical fluid systems."
}, {
  title: "Built for Real Industrial Fluids",
  text: "Systems are configured for water, particles, sludge, oxidation byproducts, gum, resin, high-viscosity oils, and harsh field environments."
}];
export const solutions = [{
  title: "Mobile & Field Filtration Systems",
  slug: "mobile-field-filtration",
  problem: "Unstable field fuel quality and contaminated service fluids can stop equipment far from maintenance infrastructure.",
  useCases: ["Construction and mining sites", "Service trucks and fleet fueling", "Remote operations"],
  products: ["JY-219A", "JY-M50", "JY-M50H", "JY-E50", "JY-DM50", "JY-H130"],
  technologies: ["Regenerable Membrane Filtration"],
  industries: ["Mining, Construction & Field Service", "Data Centers"],
  detail: {
    problem: "Mobile fleets and remote assets often run with fuel and oil exposed to dust, water, tank debris, and inconsistent supply chains.",
    traditional: "Disposable filter elements clog quickly in dirty field environments, requiring frequent replacement and creating uncertainty around fuel cleanliness at the point of use.",
    approach: "Jingyuan mobile systems combine staged filtration, cleanable membrane elements, water separation, metering, and portable power options for field fueling and service-clean work.",
    families: ["Mobile filtration units", "Industrial oil purification", "Compact diesel filtration"],
    cases: []
  }
}, {
  title: "In-Plant Oil & Fluid Purification",
  slug: "in-plant-oil-fluid-purification",
  problem: "Oil cleanliness directly affects filling quality, hydraulic reliability, equipment wear, and batch rework.",
  useCases: ["Lubricant blending and filling", "Hydraulic and gear oil service", "Turbine, transformer, and manufacturing fluids"],
  products: ["JY-DX40", "JY-G100", "JY-H130", "JY-H330", "JY-A10", "JY-A20", "JY-A30"],
  technologies: ["Regenerable Membrane Filtration", "Centrifugal Separation"],
  industries: ["Lubricant Manufacturing & Blending", "Manufacturing & Industrial Plants", "Power Generation"],
  detail: {
    problem: "Fine particles, water, emulsified contamination, and oxidation byproducts can cause failed cleanliness targets, nozzle wear, downtime, and rework.",
    traditional: "Filter bags and cartridges can become a recurring consumable expense and may require repeated passes to reach strict oil cleanliness targets.",
    approach: "Jingyuan systems are configured for fill-clean and service-clean applications using staged separation, membrane polishing, magnetic capture where relevant, and skid or mobile formats.",
    families: ["Industrial oil purification", "Skid-mounted membrane systems"],
    cases: ["Texas Lubricant Manufacturer Improves Oil Cleanliness and Reduces Rework with JY-DX40"]
  }
}, {
  title: "Fuel Storage & Bulk Fuel Polishing",
  slug: "fuel-storage-bulk-polishing",
  problem: "Stored diesel can accumulate water, particles, sludge, gum, and microbial byproducts during long storage cycles.",
  useCases: ["Generator day tanks", "Fuel farms and backup power", "Tank recirculation and transfer loops"],
  products: ["JY-T32", "JY-T32A", "JY-T100", "JY-DX5", "JY-DX40"],
  technologies: ["Regenerable Membrane Filtration"],
  industries: ["Data Centers", "Power Generation", "Fuel Terminals & Depots"],
  detail: {
    problem: "Backup fuel is often stored for long periods, but generator reliability depends on clean fuel at the moment power is needed.",
    traditional: "Basic water separators and cartridge filters may not control fine particles, emulsified water, and storage-related contamination with predictable maintenance intervals.",
    approach: "Jingyuan fuel polishing systems remove water and particles from diesel storage and transfer loops with cleanable membrane filtration and scalable flow configurations.",
    families: ["Compact diesel filtration", "Skid-mounted membrane systems"],
    cases: []
  }
}, {
  title: "High-Flow Transfer & Terminal Filtration",
  slug: "high-flow-terminal-filtration",
  problem: "Large-volume fuel transfer requires high throughput without compromising delivery cleanliness or tank protection.",
  useCases: ["Fuel terminals and depots", "Port and terminal operations", "Large oil storage and delivery loops"],
  products: ["JY-DL60", "JY-DX40", "JY-A20", "JY-A30", "JY-Q325"],
  technologies: ["Regenerable Membrane Filtration"],
  industries: ["Fuel Terminals & Depots", "Power Generation"],
  detail: {
    problem: "High-flow operations need to control contamination across tanks, loading, unloading, and delivery without slowing the supply chain.",
    traditional: "Disposable filtration at terminal scale can create high consumable usage, labor burden, and inconsistent service intervals under variable fuel quality.",
    approach: "Jingyuan high-flow skids and containerized stations support bulk transfer, storage loops, and deployment-ready terminal polishing with membrane or modular cluster configurations.",
    families: ["High-flow depot/terminal systems", "Skid-mounted membrane systems"],
    cases: []
  }
}, {
  title: "Difficult Fluids & Specialty Filtration",
  slug: "difficult-fluids-specialty-filtration",
  problem: "High-viscosity, high-solids, corrosive, or resinous fluids can blind conventional filters and disrupt production.",
  useCases: ["Waste oil re-refining", "Biodiesel gum removal", "Cutting fluids, emulsions, and high-solids fluids"],
  products: ["JY-DX5-W", "JY-G100-W", "JY-DMF5", "JY-N95", "JY-DX40-W"],
  technologies: ["Wedge Wire Filtration", "Dynamic Membrane Filtration", "Centrifugal Separation"],
  industries: ["Waste Oil / Re-refining", "Manufacturing & Industrial Plants"],
  detail: {
    problem: "Difficult fluids often contain suspended solids, gum, resin, high viscosity, or corrosive chemistry that quickly defeats ordinary media.",
    traditional: "Paper, bag, and cartridge filters can blind rapidly, demand frequent changeout, and introduce downtime in dirty front-end processes.",
    approach: "Jingyuan uses washable wedge wire, shear-enhanced dynamic membrane, and media-free centrifugal separation depending on the fluid and contaminant profile.",
    families: ["Wedge wire and difficult-fluid systems", "Centrifugal and dynamic membrane systems"],
    cases: []
  }
}];
export const industries = [{
  title: "Data Centers",
  slug: "data-centers",
  image: "/images/industries/data-center.jpg",
  pain: "Backup generator fuel reliability, long diesel storage cycles, contamination risk, and uptime requirements.",
  solutions: ["Fuel Storage & Bulk Fuel Polishing", "Mobile & Field Filtration Systems"],
  products: ["JY-T32", "JY-T100", "JY-DX5", "JY-DX40"],
  technologies: ["Regenerable Membrane Filtration"],
  cases: []
}, {
  title: "Power Generation",
  slug: "power-generation",
  image: "/images/industries/power-generation.jpg",
  pain: "Diesel generator reliability, fuel water and particle contamination, and turbine or lube oil cleanliness.",
  solutions: ["Fuel Storage & Bulk Fuel Polishing", "In-Plant Oil & Fluid Purification"],
  products: ["JY-DX5", "JY-DX40", "JY-H330", "JY-A20"],
  technologies: ["Regenerable Membrane Filtration", "Centrifugal Separation"],
  cases: []
}, {
  title: "Lubricant Manufacturing & Blending",
  slug: "lubricant-manufacturing",
  image: "/images/industries/lubricant-manufacturing.jpg",
  pain: "Final product cleanliness, OEM quality requirements, batch rework, and filling nozzle wear.",
  solutions: ["In-Plant Oil & Fluid Purification"],
  products: ["JY-DX40", "JY-G100", "JY-A10", "JY-A20"],
  technologies: ["Regenerable Membrane Filtration"],
  cases: ["Texas EGF lubricant blending case"]
}, {
  title: "Fuel Terminals & Depots",
  slug: "fuel-terminals-depots",
  image: "/images/industries/fuel-terminals-depots.jpg",
  pain: "Large-volume diesel transfer, tank contamination, and polishing before delivery.",
  solutions: ["High-Flow Transfer & Terminal Filtration", "Fuel Storage & Bulk Fuel Polishing"],
  products: ["JY-DL60", "JY-Q325", "JY-DX40", "JY-A30"],
  technologies: ["Regenerable Membrane Filtration"],
  cases: []
}, {
  title: "Mining, Construction & Field Service",
  slug: "mining-construction",
  image: "/images/industries/mining-construction.jpg",
  pain: "Dusty environments, unstable fuel quality, and mobile equipment downtime.",
  solutions: ["Mobile & Field Filtration Systems"],
  products: ["JY-219A", "JY-M50", "JY-E50", "JY-DM50", "JY-H130"],
  technologies: ["Regenerable Membrane Filtration"],
  cases: []
}, {
  title: "Manufacturing & Industrial Plants",
  slug: "manufacturing-industrial-plants",
  image: "/images/industries/manufacturing-industrial-plants.jpg",
  pain: "Hydraulic oil, gear oil, cutting fluid, and process fluid contamination.",
  solutions: ["In-Plant Oil & Fluid Purification", "Difficult Fluids & Specialty Filtration"],
  products: ["JY-G100", "JY-H130", "JY-H330", "JY-DMF5"],
  technologies: ["Regenerable Membrane Filtration", "Dynamic Membrane Filtration"],
  cases: []
}, {
  title: "Wind Energy",
  slug: "wind-energy",
  image: "/images/industries/wind-energy.jpg",
  pain: "Gearbox oil change at height, safety exposure, downtime, and high-viscosity gear oil.",
  solutions: ["Mobile & Field Filtration Systems", "In-Plant Oil & Fluid Purification"],
  products: ["JY-F35", "JY-H130", "JY-G100-W"],
  technologies: ["Wedge Wire Filtration", "Regenerable Membrane Filtration"],
  cases: []
}, {
  title: "Waste Oil / Re-refining",
  slug: "waste-oil-rerefining",
  image: "/images/industries/waste-oil-rerefining.jpg",
  pain: "Dirty waste oil, catalyst protection, variable viscosity, and front-end process protection.",
  solutions: ["Difficult Fluids & Specialty Filtration"],
  products: ["JY-DX40-W", "JY-DX5-W", "JY-N95"],
  technologies: ["Wedge Wire Filtration", "Centrifugal Separation"],
  cases: []
}];
export const technologies = [{
  title: "Regenerable Membrane Filtration",
  slug: "regenerable-membrane-filtration",
  image: "/images/technology/membrane-filtration.jpg",
  summary: "Long-life high-polymer composite membrane filtration for diesel, lubricating oil, water separation, and particle removal.",
  points: ["Jingyuan high-polymer composite membrane with oleophilic-hydrophobic behavior.", "Micro-pore screening, particle interception, and water separation for oil and fuel.", "Nitrogen or compressed-air backflush, with chemical or manual cleaning where applicable.", "Long service life, often 2-4 years depending on product, application, and operating conditions.", "Low-pressure operation around 0.2-0.35 MPa for many systems.", "Lower consumable cost than disposable paper or filter bag systems."]
}, {
  title: "Wedge Wire Filtration",
  slug: "wedge-wire-filtration",
  image: "/images/technology/wedge-wire-filtration.jpg",
  summary: "Washable stainless steel V-wire surface filtration for high-viscosity, high-solids, hot, corrosive, or dirty fluids.",
  points: ["Stainless steel wedge wire / V-wire structure with surface filtration.", "Outside-narrow-inside-wide slot geometry supports physical cleaning.", "Handles high viscosity, high solids, high temperature, and corrosive media.", "Washable, physically cleanable, long-life metallic element concept.", "Suitable for JY-DX5-W, JY-G100-W, and JY-DX40-W."]
}, {
  title: "Dynamic Membrane Filtration",
  slug: "dynamic-membrane-filtration",
  image: "/images/technology/dynamic-membrane-filtration.jpg",
  summary: "Shear-enhanced rotating membrane filtration for high-viscosity and high-suspended-solids streams.",
  points: ["Rotating membrane disk creates shear-enhanced filtration.", "300-1000 rpm adjustable speed.", "Low pressure operation around 0.2-0.3 MPa.", "Designed for high-viscosity and high-suspended-solids fluids.", "Used in biodiesel gum removal, fermentation liquid, difficult wastewater, and nano-powder washing."]
}, {
  title: "Centrifugal Separation",
  slug: "centrifugal-separation",
  image: "/images/technology/centrifugal-separation.png",
  summary: "Automatic centrifugal particle separation for continuous industrial liquid purification with no filter media consumables.",
  points: ["JY-N95 automatic centrifuge platform.", "2200G centrifugal force.", "1-5 um particle separation.", "PLC automatic operation.", "No filter media consumables for continuous industrial liquid purification."]
}, {
  title: "Selection Guide",
  slug: "selection-guide",
  summary: "A practical guide for choosing membrane, wedge wire, dynamic membrane, centrifugal, mobile, or high-flow systems.",
  points: ["Choose membrane systems for diesel, lubricating oil, water and particle removal, and long-life filtration.", "Choose wedge wire for high viscosity, high solids, high temperature, corrosive, or dirty fluids.", "Choose dynamic membrane for high-concentration, high-viscosity, high-suspended-solids difficult fluids.", "Choose centrifugal separation for continuous fine particle removal with no filter media.", "Choose mobile systems for field service, fleets, construction, mining, and remote use.", "Choose high-flow skid or container systems for depots, terminals, large tanks, and high-volume transfer."]
}];
export const productFamilies = ["All", "Mobile & field diesel filtration", "Compact diesel and generator protection", "Industrial oil purification", "Skid-mounted and high-flow systems", "Difficult-fluid and specialty filtration"];
export const products = [["JY-219A", "Mobile & field diesel filtration", "20-40 L/min", "Diesel / aviation kerosene", "Portable diesel purification and fueling unit with 2/5/10/15/20 um cleanable membrane options."], ["JY-M50", "Mobile & field diesel filtration", "30-40 L/min", "Diesel", "Electric mobile diesel purifier with two-stage filtration and 2-3 year membrane life depending on use."], ["JY-E50", "Mobile & field diesel filtration", "40 L/min", "Diesel", "Honda GX160 powered mobile diesel purifier for no-power field sites, with 2-3 year membrane life depending on use."], ["JY-DM50", "Mobile & field diesel filtration", "20-40 L/min", "Diesel", "Mobile diesel metering filtration fueling machine with dual-stage filtration, flow meter, and fueling gun."], ["JY-T32", "Compact diesel and generator protection", "40 L/min", "Diesel", "Compact diesel purifier with no external power, dual-stage filtration, and 2/5/10/15/20 um options."], ["JY-T32A", "Compact diesel and generator protection", "40 L/min", "Diesel", "Industrial diesel filtration system with modular vertical or horizontal installation and backflushable membrane."], ["JY-T100", "Compact diesel and generator protection", "60 L/min", "Diesel", "Diesel filtration and water separator with three-stage filtration and oil-water separation."], ["JY-210", "Compact diesel and generator protection", "0-10 L/min", "Diesel", "Vehicle-grade stainless steel diesel fine filter with 17 membrane elements and 5/10/20 um options."], ["JY-G100", "Industrial oil purification", "10-60 L/min", "Diesel / kerosene / cutting fluid / light hydraulic oil", "Oil filtration system combining magnetic separation, coarse filtration, and membrane polishing."], ["JY-H130", "Industrial oil purification", "10-40 L/min", "Hydraulic / gear / engine oil", "Small mobile lube oil purifier for fill-clean and service-clean applications."], ["JY-H330", "Industrial oil purification", "10-40 L/min", "Hydraulic / gear / turbine / transformer oil", "Industrial lube oil fine purification with emulsified water removal >=95% and water down to <=50 ppm."], ["JY-M50H", "Industrial oil purification", "16-40 L/min", "Diesel / hydraulic / gear / engine oil", "Universal mobile oil purification unit for mixed maintenance teams."], ["JY-DX5", "Skid-mounted and high-flow systems", "5 t/h", "Diesel / aviation kerosene / hydraulic / lube / turbine oil", "Membrane separation fine filtration with >=99% water removal and 3+ year membrane life depending on use."], ["JY-DX40", "Skid-mounted and high-flow systems", "40 m3/h", "Diesel supply chain / lubricating oil applications", "Skid-mounted membrane separation system with 2/5/10/15/25 um options and >=3 year membrane life depending on use."], ["JY-DL60", "Skid-mounted and high-flow systems", "40-60 t/h", "Diesel supply chain", "Large-flow full-flow or dead-end filtration system targeting ISO 4406 14/12/9 in single pass under configured conditions."], ["JY-Q325", "Skid-mounted and high-flow systems", "40 m3/h", "Diesel / aviation kerosene / gasoline-compatible by configuration", "Containerized diesel and multi-media filtration station for fast deployment."], ["JY-A10", "Skid-mounted and high-flow systems", "Up to 12 m3/h", "Diesel / lube / hydraulic / mineral oils", "Modular skid filtration for medium-scale industrial transfer and polishing."], ["JY-A20", "Skid-mounted and high-flow systems", "25 m3/h single unit; 50-150 m3/h cluster", "Diesel / lube / hydraulic / mineral oils", "Modular high-flow cluster for scalable terminal and industrial operation."], ["JY-A30", "Skid-mounted and high-flow systems", "Up to 35 m3/h", "Industrial oils and fuel", "Heavy-duty skid-mounted modular system for high-throughput filtration."], ["JY-DX5-W", "Difficult-fluid and specialty filtration", "5-8 t/h", "High-viscosity / high-solids fluids", "Heavy-duty wedge wire filtration with 50-200 um slots for 10-800 cSt fluids."], ["JY-G100-W", "Difficult-fluid and specialty filtration", "Configured by application", "High-temperature / corrosive / high-viscosity fluids", "Stainless steel wedge wire oil purification with reusable metallic filter elements."], ["JY-DX40-W", "Difficult-fluid and specialty filtration", "Configured by application", "Raw waste oil / acid-washed oil / solvent extracted oil", "Waste oil re-refining front-end protection with wedge wire elements for hydro-finishing protection."], ["JY-DMF5", "Difficult-fluid and specialty filtration", "300 L/h", "High-viscosity / high-SS fluids", "Dynamic membrane filtration with 2-15 um separation for difficult fluid streams."], ["JY-N95", "Difficult-fluid and specialty filtration", "Configured by application", "Industrial liquids", "Automatic centrifugal filtration at 1-5 um with 2200G force and no filter media."], ["JY-F35", "Difficult-fluid and specialty filtration", ">100 m conveying height", "Wind turbine gearbox oil", "Wind turbine gearbox oil change system completing oil change in under 3 hours per turbine with <3% residual oil."]].map(([model, category, flow, media, advantage]) => ({
  model,
  category,
  flow,
  media,
  advantage,
  image: `/images/products/${model.toLowerCase()}.png`,
  applicationLine: {
    "JY-DX40": "Skid-mounted membrane system for high-flow diesel and oil polishing.",
    "JY-DX5": "Compact membrane skid for fuel and oil water-particle removal.",
    "JY-DL60": "Large-flow diesel filtration for depots and supply chains.",
    "JY-Q325": "Containerized filtration station for fast deployment.",
    "JY-H130": "Mobile lube oil purifier for maintenance and fill-clean work.",
    "JY-G100": "Industrial oil filtration with staged separation and membrane polishing.",
    "JY-N95": "Automatic centrifugal filtration with no filter media consumables."
  }[model] || advantage
}));
export const caseStudies = [{
  title: "Texas Lubricant Manufacturer Improves Oil Cleanliness and Reduces Rework with JY-DX40",
  slug: "texas-lubricant-manufacturer-jy-dx40",
  industry: "Lubricant Manufacturing & Blending",
  application: "Lubricant blending and terminal filling line filtration",
  fluid: "Hydraulic oil, gear oil, transmission oil, drilling fluid",
  system: "4 x JY-DX40 high-precision filtration systems",
  image: "/images/cases/egf-texas.jpg",
  background: "Texas-based lubricant manufacturer providing lubricant blending and packaging services.",
  challenge: "The customer needed improved final oil cleanliness, lower batch rework, longer filling nozzle life, and less unplanned downtime between blending tank outlet and automatic filling line.",
  metrics: [["ISO cleanliness", "ISO 21/19/16", "ISO 15/13/10"], ["Batch rework rate", "About 5%", "Below 0.2%"], ["Filling nozzle life", "6 months", "12+ months"], ["Annual maintenance cost per machine", "$12,500", "$8,750"], ["Unplanned downtime", "12 hours/month", "2 hours/month"], ["Tank cleaning frequency", "Quarterly", "Annual"]],
  impact: "The customer initially bought 1 unit, then expanded to 4 units after seeing immediate results."
}, ...importedCaseStudies];
export const resources = ["How to Choose an Industrial Filtration System", "Traditional Filters vs Regenerable Membrane Systems", "Diesel Contamination: Water, Particles, Gum, and Storage Risk", "How to Maintain Fuel Quality for Backup Generators", "What ISO 4406 Cleanliness Means for Industrial Oil", "When to Use Wedge Wire Filtration", "How Dynamic Membrane Filtration Works", "Filtration System Selection Guide"];