export const company = {
  name: "Xtreme Machines",
  legacy: "Kneader House",
  since: 1982,
  tagline: "Rubber & Plastic Processing Machinery",
  email: "info@xtrememachines.in",
  phones: [
    { label: "+91 98103 22070", tel: "+919810322070" },
    { label: "+91 98733 00087", tel: "+919873300087" },
  ],
  whatsapp: "919810322070",
  address: [
    "Plot No. 72/6, Khasra No. 72/9/2/1",
    "Metro Pillar #485, Swarn Park, Mundka",
    "Rohtak Road, New Delhi 110 041, India",
  ],
  mapQuery: "Swarn Park, Mundka, Rohtak Road, New Delhi 110041",
  facebook: "https://www.facebook.com/people/Xtreme-Machines/61561599418906/",
  youtube: "https://www.youtube.com/@xtrememachines134",
  gst: "07AVCPS8642K1Z1",
};

export const waLink = (text = "Hello, I am interested in your Filler Masterbatch Machine.") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const stats = [
  { value: 40, suffix: "+", label: "Years of kneader & compounding experience (since 1982)" },
  { value: 10, suffix: "", label: "Filler masterbatch line models, 25 to 1,200 kg/hr" },
  { value: 11, suffix: "+", label: "Export countries across Asia, Africa, Europe & Latin America" },
  { value: 55, suffix: "+", label: "Industrial clients running Xtreme equipment" },
];

export const exportMarkets = [
  "Spain", "Dubai (UAE)", "Saudi Arabia", "Venezuela", "Iraq", "Jordan",
  "South Africa", "Kenya", "Nigeria", "Nepal", "Bangladesh",
];

export const categories = [
  { id: "masterbatch", name: "Filler & Masterbatch Lines" },
  { id: "kneader", name: "Dispersion Kneaders" },
  { id: "recycling", name: "Shredders & Recycling" },
  { id: "pelletizing", name: "Pelletizing Equipment" },
];

const fillerSpecs = {
  columns: ["Model", "Kneader Capacity", "Screw Dia.", "L/D Ratio", "Main Motor", "Taper Twin Screw Motor", "Die Face Cutter", "Temperature Control", "Total HP", "Space Required (m)", "Production (kg/hr)"],
  rows: [
    ["XMPL-25", "5 L", "45 mm", "20/1", "5 HP", "3 HP AC Variable", "Air Cutter", "4 Point PID", "20 HP", "1.5 × 3.0", "25–50"],
    ["XMPL-70", "15 L", "60 mm", "20/1", "10 HP", "5 HP AC Variable", "Air Cutter", "4 Point PID", "50 HP", "2 × 4.5", "60–100"],
    ["XMPL-100", "25 L", "75 mm", "20/1", "20 HP", "7.5 HP AC Variable", "Under Water", "4 Point PID", "75 HP", "2.5 × 7", "80–150"],
    ["XMPL-150", "35 L", "90 mm", "20/1", "25 HP", "7.5 HP AC Variable", "Under Water", "4 Point PID", "100 HP", "3 × 9", "120–200"],
    ["XMPL-300", "55 L", "100 mm", "20/1", "30 HP", "10 HP AC Variable", "Under Water", "4 Point PID", "140 HP", "4 × 10", "170–300"],
    ["XMPL-350", "75 L", "110 mm", "20/1", "30 HP", "15 HP AC Variable", "Under Water", "4 Point PID", "160 HP", "4 × 10", "225–350"],
    ["XMPL-450", "100 L", "120 mm", "20/1", "40 HP", "20 HP AC Variable", "Under Water", "4 Point PID", "200 HP", "4.5 × 12", "300–500"],
    ["XMPL-700", "125 L", "140 mm", "20/1", "50 HP", "25 HP AC Variable", "Under Water", "4 Point PID", "260 HP", "4.5 × 15", "350–750"],
    ["XMPL-900", "150 L", "150 mm", "20/1", "60 HP", "30 HP AC Variable", "Under Water", "6 Point PID", "300 HP", "5.5 × 16", "600–900"],
    ["XMPL-1200", "200 L", "170 mm", "20/1", "75 HP", "40 HP AC Variable", "Under Water", "6 Point PID", "360 HP", "5.5 × 25", "700–1200"],
  ],
};

const kneaderSpecs = {
  columns: ["Model", "Mixing Capacity", "Power Required", "Tilting Type / Cylinder", "Tilting Angle", "Hyd. Power Pack", "Temperature Control", "Space Required (m)"],
  rows: [
    ["XMDK-5", "5 L", "10 HP", "Hydraulic", "120°–140°", "2 HP", "Automatic", "0.75 × 1.25"],
    ["XMDK-15", "15 L", "20 HP", "Hydraulic", "120°–140°", "2 HP", "Automatic", "1.25 × 2"],
    ["XMDK-25", "25 L", "40 HP", "Hydraulic", "120°–140°", "3 HP", "Automatic", "1.2 × 2"],
    ["XMDK-35", "35 L", "60 HP", "Hydraulic", "120°–140°", "5 HP", "Automatic", "1.2 × 2"],
    ["XMDK-55", "55 L", "75 HP", "Hydraulic", "120°–140°", "5 HP", "Automatic", "1.5 × 2.5"],
    ["XMDK-75", "75 L", "100 HP", "Hydraulic", "120°–140°", "5 HP", "Automatic", "1.8 × 2.8"],
    ["XMDK-100", "100 L", "125 HP", "Hydraulic", "120°–140°", "7.5 HP", "Automatic", "2 × 3"],
    ["XMDK-125", "125 L", "150 HP", "Hydraulic", "120°–140°", "10 HP", "Automatic", "2 × 3.3"],
    ["XMDK-150", "150 L", "180 HP", "Hydraulic", "120°–140°", "12.5 HP", "Automatic", "2.3 × 3.3"],
    ["XMDK-200", "200 L", "270 HP", "Hydraulic", "120°–140°", "15 HP", "Automatic", "3 × 3.5"],
  ],
};

const shredderSpecs = {
  columns: ["Type", "XSSS600", "XSSS850", "XSSS1200", "XSSS1500", "XSSS1800"],
  rows: [
    ["Feed Opening (mm)", "600 × 700", "850 × 1500", "1200 × 1600", "1500 × 1600", "1800 × 1700"],
    ["Rotor Diameter (mm)", "310", "390", "456", "456", "490"],
    ["Rotor Speed (rpm)", "74–100", "74–100", "74–100", "74–100", "74–100"],
    ["Drive Capacity (kW)", "15", "37", "55", "75", "110"],
    ["Screen Size (mm)", "25–50", "20–100", "40–100", "40–100", "40–100"],
    ["Ram Feed Drive (kW)", "1.5", "3.5", "5.5", "5.5", "7.5"],
    ["Space Required (mm)", "1500 × 1500", "1800 × 2000", "2000 × 2500", "2000 × 3000", "2000 × 3500"],
    ["Weight (kg)", "3000", "4500", "6500", "8000", "11000"],
    ["Electrical Panel", "Independent", "Independent", "Independent", "Independent", "Independent"],
    ["Motors (Make)", "ABB / CG / Siemens", "ABB / CG / Siemens", "ABB / CG / Siemens", "ABB / CG / Siemens", "ABB / CG / Siemens"],
  ],
};

export const fillerProcess = [
  { step: "Dispersion Kneader", text: "Polymer carrier, mineral filler and additives are mixed under high shear in a hydraulic tilting kneader until the batch is fully fluxed and homogeneous." },
  { step: "Tilting Conveyor", text: "The kneader tilts and discharges the hot dough onto a lifting conveyor that feeds the extruder hopper continuously." },
  { step: "Taper Twin-Screw Feeder", text: "A conical twin-screw force feeder, on an AC variable drive, pushes the dough into the extruder at a steady rate." },
  { step: "Single-Screw Extruder", text: "A 20:1 L/D extruder with PID-controlled heating zones melts, degasses and pumps the compound to the die." },
  { step: "Die Face Cutter", text: "Hot-face pelletizing with an air-cooled cutter on small lines or an under-water cutter on larger lines gives uniform granules." },
  { step: "Cyclone Cooling & Silo", text: "Granules are air-conveyed through stainless-steel cyclones for cooling and collected in silos ready for bagging." },
];

export const fillerMaterials = ["Calcium Carbonate (CaCO₃)", "Talc", "Sodium Sulphate", "PP", "PE / LLDPE / LDPE / HDPE", "PVC", "EVA", "TPR", "PBAT / PLA / PBS", "Corn Starch"];

export const fillerApplications = [
  "Non-woven bags", "Carry bags", "Woven sack bags", "Garbage bags", "Tarpaulins",
  "Bio-polymer products", "Engineering plastics", "PVC cable compounding",
  "PVC footwear & soles", "Pipe industries", "Tank industries", "Injection moulding",
];

export const products = [
  {
    slug: "filler-masterbatch-machine",
    category: "masterbatch",
    flagship: true,
    name: "Filler Masterbatch Machine",
    short: "Kneader-based compounding and pelletizing line for calcium, talc and sodium filler masterbatch.",
    tagline: "Kneader + Extruder + Die Face Cutter · 25 to 1,200 kg/hr",
    image: "/filler1.webp",
    gallery: ["/filler1.webp", "/filler10.webp", "/filler6.webp", "/filler5.webp", "/filler3.webp", "/filler7.webp", "/filler12.webp", "/img/gallery/mission1.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "The Xtreme Filler Masterbatch Machine is a complete kneader-based pelletizing line. It is built to compound polymers with high loadings of calcium carbonate, talc and sodium-based fillers into consistent, free-flowing granules. Lines run on PP, PE, LLDPE, PVC, TPR, EVA and bio-polymers such as PBAT, PLA and PBS. Each one is configured for your carrier resin, filler loading and target output.",
    highlights: [
      "Complete line: dispersion kneader, tilting conveyor, taper twin-screw feeder, extruder, die face cutter and cyclone silo",
      "10 standard models from 25 kg/hr (XMPL-25) to 1,200 kg/hr (XMPL-1200)",
      "Hydraulic tilting kneader for thorough dispersion of high filler loadings",
      "20:1 L/D extruder with 4 or 6 point PID temperature control",
      "Air-cooled or under-water die face cutter, chosen to suit the line size",
      "Handles CaCO₃, talc and sodium fillers in PP, PE, LLDPE, PVC, TPR, EVA, PBAT, PLA and PBS",
      "Can also be configured for colour masterbatch and corn-starch bio-compounds",
      "Installation, commissioning and operator training from our New Delhi works",
    ],
    advantages: [
      { title: "Superior Dispersion", text: "Batch kneading before extrusion breaks down filler agglomerates far better than direct-feed extrusion alone." },
      { title: "High Filler Loading", text: "The kneader handles heavy mineral loadings that are difficult to process on a plain single-screw line." },
      { title: "Uniform Granules", text: "Hot-face cutting gives even granule size for smooth dosing in film, raffia and moulding machines." },
      { title: "Low Running Cost", text: "Efficient motors, AC variable drives and optimised heating keep energy use per kilo down." },
      { title: "Scalable Range", text: "The same proven design runs from pilot-scale 25 kg/hr up to 1,200 kg/hr production." },
      { title: "Rugged Build", text: "Heavy-duty gearboxes, hardened rotors and screws, and fabrication built for 24×7 duty." },
    ],
    specs: fillerSpecs,
    applications: fillerApplications,
  },
  {
    slug: "pvc-compounding-line",
    category: "masterbatch",
    name: "PVC Compounding Line",
    short: "High-torque kneader compounding for PVC cable, pipe and profile compounds.",
    tagline: "Cables · Pipes · Profiles",
    image: "/filler6.webp",
    gallery: ["/filler6.webp", "/filler3.webp", "/filler9.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "A kneader-based line for PVC compounds used in cables, pipes and profiles. High-torque mixing and automatic temperature control give a fully fused, homogeneous compound without degrading heat-sensitive PVC.",
    highlights: [
      "High-torque dispersion kneader for rigid and flexible PVC",
      "Automatic temperature control to protect heat-sensitive formulations",
      "Suitable for cable insulation and sheathing, pipe and profile compounds",
      "Hot-face cutting for uniform PVC granules",
    ],
    specs: fillerSpecs,
    applications: ["PVC cable compounding", "Pipe industries", "Profiles", "PVC footwear & soles", "PVC artificial leather"],
  },
  {
    slug: "bio-polymer-filler-compounding-machine",
    category: "masterbatch",
    name: "Bio-Polymer Filler Compounding Machine",
    short: "Compounding line for PBAT, PLA, PBS and corn-starch based compostable compounds.",
    tagline: "PBAT · PLA · PBS · Corn Starch",
    image: "/filler7.webp",
    gallery: ["/filler7.webp", "/filler12.webp", "/filler6.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "Built for compostable and bio-based plastics. The line compounds PBAT, PLA and PBS with fillers and corn starch into granules for compostable carry bags, films and moulded products, under gentle and precise temperature control.",
    highlights: [
      "Designed for PBAT, PLA, PBS and corn-starch blends",
      "Controlled shear and temperature to protect bio-polymers",
      "Produces granules for compostable carry bags and films",
      "Same proven kneader, extruder and cutter architecture as our filler lines",
    ],
    specs: fillerSpecs,
    applications: ["Compostable carry bags", "Bio-polymer films", "Garbage bags", "Injection moulded bio-products"],
  },
  {
    slug: "eva-filler-compounding-line",
    category: "masterbatch",
    name: "EVA Filler Compounding Line",
    short: "Kneader compounding for EVA used in shoe soles, foams and adhesives.",
    tagline: "Shoe Soles · Foam · Adhesives",
    image: "/filler3.webp",
    gallery: ["/filler3.webp", "/filler9.webp", "/filler10.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "Compounds EVA with fillers, blowing agents and additives for footwear soles, foam sheets and hot-melt adhesives. The kneader gives the uniform dispersion that foamed EVA products depend on.",
    highlights: [
      "Uniform dispersion of fillers and additives in EVA",
      "Suitable for foam and sole compounds",
      "Hydraulic tilting kneader for easy discharge",
      "Air or under-water die face cutting",
    ],
    specs: fillerSpecs,
    applications: ["EVA shoe soles", "Foam sheets", "Hot-melt adhesives", "Sandals & slippers"],
  },
  {
    slug: "tpr-filler-compounding-line",
    category: "masterbatch",
    name: "TPR Filler Compounding Line",
    short: "Compounding of thermoplastic rubber for footwear, automotive parts and flexible tubing.",
    tagline: "Footwear · Automotive · Tubing",
    image: "/filler8.webp",
    gallery: ["/filler8.webp", "/filler5.webp", "/filler1.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "Compounds TPR with oils, fillers and additives into consistent granules for footwear, automotive components and flexible tubing. Kneader mixing absorbs oil fully and gives a smooth, homogeneous compound.",
    highlights: [
      "Excellent oil absorption and filler dispersion in TPR",
      "Consistent hardness and flow batch after batch",
      "For footwear, automotive and tubing grades",
      "Fully integrated pelletizing and cooling",
    ],
    specs: fillerSpecs,
    applications: ["TPR footwear soles", "Automotive components", "Flexible tubing", "Grips & seals"],
  },
  {
    slug: "pe-filler-compounding-line",
    category: "masterbatch",
    name: "PE Filler Compounding Line",
    short: "PE, LLDPE and HDPE filler masterbatch for packaging, construction and consumer goods.",
    tagline: "Packaging · Construction · Consumer Goods",
    image: "/filler12.webp",
    gallery: ["/filler12.webp", "/filler7.webp", "/filler10.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "Produces polyethylene-based filler masterbatch for blown film, carry bags, garbage bags, tarpaulins and moulded goods. It lowers the cost of the end product while keeping good processing behaviour.",
    highlights: [
      "Optimised for LDPE, LLDPE and HDPE carriers",
      "High CaCO₃ loading for cost reduction in films and bags",
      "Uniform granule size for smooth dosing",
      "From small trial lines to high-volume production",
    ],
    specs: fillerSpecs,
    applications: ["Carry bags", "Garbage bags", "Blown film", "Tarpaulins", "Moulded goods"],
  },
  {
    slug: "zhfr-cable-filler-machine",
    category: "masterbatch",
    name: "ZHFR Cable Filler Machine",
    short: "Compounding line for zero-halogen flame-retardant cable compounds.",
    tagline: "Zero Halogen · Flame Retardant · Cable",
    image: "/filler5.webp",
    gallery: ["/filler5.webp", "/filler1.webp", "/filler6.webp"],
    capacity: "25 – 1,200 kg/hr",
    intro: "Compounds zero-halogen flame-retardant (ZHFR / LSZH) cable materials with high mineral flame-retardant loading. Controlled kneading disperses ATH/MDH-type fillers fully for consistent fire and mechanical performance.",
    highlights: [
      "Built for high-loading mineral flame-retardant compounds",
      "Low-temperature, high-shear mixing protects the compound",
      "For cable sheathing, bedding and filler compounds",
      "Consistent granules for cable extrusion lines",
    ],
    specs: fillerSpecs,
    applications: ["Cable sheathing", "Cable filler & bedding", "LSZH compounds", "Wire & cable industry"],
  },
  {
    slug: "dispersion-kneader",
    category: "kneader",
    name: "Dispersion Kneader (Hydraulic / Pneumatic)",
    short: "Counter-rotating rotor kneader for rubber, EVA, PVC and engineering plastics, 5 to 200 litres.",
    tagline: "5 – 200 Litres · Hydraulic Tilting",
    image: "/img/products/disperdion-kneader_image.webp",
    gallery: ["/img/products/disperdion-kneader_image.webp", "/img/gallery/kneader3.webp", "/img/gallery/kneader1.webp", "/img/gallery/kneader2.webp", "/img/gallery/kneader4.webp", "/img/gallery/kneader5.webp"],
    capacity: "5 – 200 L batch",
    intro: "Our Dispersion Kneader uses two counter-rotating rotors to mix and disperse fillers, carbon black, oils and additives into rubber and plastics. It is built for high torque and continuous duty. Options include temperature control, adjustable rotor speed and capacities customised to your process.",
    highlights: [
      "Two counter-rotating rotors for intensive mixing and dispersion",
      "Hydraulic tilting discharge, 120°–140° tilting angle",
      "Automatic temperature control",
      "10 standard models from 5 L (XMDK-5) to 200 L (XMDK-200)",
      "Handles reclaim, natural and synthetic rubber, EVA and engineering plastics",
      "Pneumatic or hydraulic ram options",
    ],
    specs: kneaderSpecs,
    applications: [
      "Rubber soles, heels & pads", "Tyres & tubes", "Automobile rubber accessories", "V-belts & conveyor belts",
      "O-rings & oil seals", "Marine fenders", "EVA / PVC / TPR foam & sandals", "PVC artificial leather",
      "PVC floor tiles & sheets", "HIPS / ABS compounding", "Battery & plastic blends", "Reclaim rubber & plastic",
    ],
  },
  {
    slug: "single-shaft-shredder",
    category: "recycling",
    name: "Single Shaft Shredder",
    short: "Heavy-duty lump and rigid-plastic shredder with D2 alloy-steel blades, 100 to 2,000 kg/hr.",
    tagline: "100 – 2,000 kg/hr · D2 Alloy-Steel Blades",
    image: "/img/products/single_shift_img.webp",
    gallery: ["/img/products/single_shift_img.webp", "/img/gallery/shredder1.webp", "/img/gallery/shredder2.webp", "/img/gallery/shredder3.webp", "/img/gallery/shredder4.webp", "/img/gallery/shredder5.webp"],
    capacity: "100 – 2,000 kg/hr",
    intro: "The Xtreme Single Shaft Shredder reduces purging lumps and rigid plastics such as PP, PC, HDPE, nylon, LLDPE and PET into uniform pieces ready for regrinding or re-processing. It has a hydraulic ram feed, a slow-speed high-torque rotor and blades of high-grade D2 alloy steel.",
    highlights: [
      "Capacities from 100 kg/hr to 2,000 kg/hr",
      "D2 alloy-steel blades, rated for 600–800 tons per blade set",
      "Hydraulic ram feed for consistent throughput",
      "Slow-speed rotor (74–100 rpm) for low noise and dust",
      "Independent electrical panel; ABB / CG / Siemens motors",
      "Interchangeable screens from 20 to 100 mm",
    ],
    specs: shredderSpecs,
    applications: ["Plastic purging lumps", "Rigid plastic recycling", "Waste management", "Scrap processing", "Wood & paper"],
  },
  {
    slug: "die-face-cutter",
    category: "pelletizing",
    name: "Die Face Cutter (Air / Water)",
    short: "Hot-face pelletizer, air-cooled or under-water, supplied with lines or as a stand-alone unit.",
    tagline: "Air-Cooled · Under-Water",
    image: "/filler10.webp",
    gallery: ["/filler10.webp", "/filler7.webp", "/img/gallery/mission1.webp"],
    capacity: "Matched to extruder output",
    intro: "Our Die Face Cutter cuts the melt at the die face into uniform granules. Smaller lines use an air-cooled cutter and larger lines an under-water cutter. It is available as part of a complete line or as a stand-alone upgrade for an existing extruder.",
    highlights: [
      "Air-cooled or under-water versions on demand",
      "Uniform granule size and shape",
      "Variable-speed cutter drive",
      "Retrofits to existing extruders",
    ],
    applications: ["Filler masterbatch", "Colour masterbatch", "PVC compounds", "Recycled granules"],
  },
];

export const getProduct = (slug) => products.find((p) => p.slug === slug);
export const flagship = products[0];

export const applicationGroups = [
  {
    title: "Filler & Masterbatch",
    image: "/filler10.webp",
    items: fillerApplications,
  },
  {
    title: "Plastics Processing",
    image: "/filler6.webp",
    items: [
      "PP / EVA / PVC / TPR foam & sandals", "PVC artificial leather", "PVC floor tiles", "PVC sheets",
      "Automobile PVC accessories", "PE for cable industries", "HIPS / ABS", "PVC / EVA toys",
      "LDPE / LLDPE / HDPE", "Battery & plastic blends", "Reclaim plastic", "Pencil industry",
    ],
  },
  {
    title: "Rubber Processing",
    image: "/img/gallery/kneader3.webp",
    items: [
      "Rubber soles, heels & pads", "Rubber sponge & sandals", "Tyres & tubes", "Rain boots & rain coats",
      "Automobile rubber accessories", "Marine fenders", "V-belts & conveyor belts", "Sports balls & balloons",
      "Printer & rice rollers", "O-rings & oil seals", "Rubber toys", "Reclaim rubber",
    ],
  },
  {
    title: "Recycling & Size Reduction",
    image: "/img/products/single_shift_img.webp",
    items: ["Plastic purging lumps", "PP / PC / HDPE / nylon / PET rigids", "Waste management", "Scrap processing", "Wood & paper"],
  },
];

export const usps = [
  { title: "Experienced R&D Department", text: "A dedicated team tracks the market and refines our machines to suit new materials and applications." },
  { title: "Customised Solutions", text: "Every line is configured to your formulation, output, floor space and automation requirements." },
  { title: "Large Product Line", text: "Kneaders, complete compounding lines, die face cutters and shredders, all from one manufacturer." },
  { title: "Large Production Capacity", text: "In-house fabrication, machining and assembly at our Mundka, New Delhi works." },
  { title: "Total Quality Management", text: "Quality checks at every stage, from raw material and supplier QA to final trial runs." },
  { title: "Sound Financial Position", text: "A stable, long-running business: a reliable partner for your project and for spares." },
];

export const factsheet = [
  ["Nature of Business", "Manufacturer & Exporter"],
  ["Established", "1982 as Kneader House · today Xtreme Machines"],
  ["Proprietor", "Kulwant Singh (Monty Singh)"],
  ["Employees", "30 – 34"],
  ["Annual Turnover", "₹10 – 12 Crore"],
  ["Export Share", "25%"],
  ["Certification", "ISO 9001:2000"],
  ["GST No.", "07AVCPS8642K1Z1"],
  ["Bankers", "Punjab National Bank, Kotak Mahindra Bank"],
  ["Payment Modes", "Cheque, DD, Online, Bank Transfer, RTGS, Credit Card"],
  ["Shipment", "Air, Road, Sea & Cargo, with custom export packaging"],
];

export const clientLogos = Array.from({ length: 24 }, (_, i) => `/img/clients/client${i + 1}.webp`);
export const certificates = Array.from({ length: 9 }, (_, i) => `/img/gallery/award${i + 1}.webp`);
