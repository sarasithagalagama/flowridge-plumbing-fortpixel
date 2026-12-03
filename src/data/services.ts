import { ServiceRecord } from "@/types";

export const SERVICES: ServiceRecord[] = [
  {
    id: "srv-general-plumbing",
    slug: "general-plumbing",
    name: "General Plumbing",
    shortName: "General Plumbing",
    category: "Repairs",
    description:
      "Everyday plumbing repairs, valve replacements, and fixture adjustments handled with clean workmanship.",
    overview:
      "From dripping taps and worn shut-off valves to noisy supply lines, our general plumbing service addresses everyday residential and light commercial issues before they escalate into larger disruptions.",
    image: "/images/services/general-plumbing.jpg",
    imageAlt: "Plumbing technician repairing a residential copper supply valve with professional tools",
    baseMinCents: 8000,
    baseMaxCents: 15000,
    estimatedDuration: "1–2 hours",
    supportedProperties: ["apartment", "house", "office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Dripping faucets or worn tap cartridges",
      "Stiff or leaking under-sink shut-off valves",
      "Running toilet cisterns or slow fill valves",
      "Minor pipe vibration or water hammer noise",
    ],
    assessmentProcess: [
      "Visual inspection of the affected fixture and local supply line",
      "Pressure and shut-off valve function check",
      "Clear explanation of repair options and illustrative cost",
      "Clean, tested repair with workspace tidy-up",
    ],
    additionalOptions: [
      {
        id: "add-fixture",
        label: "Additional fixture check",
        description: "Inspect and service one extra tap or valve during the same visit",
        priceCents: 3500,
      },
      {
        id: "valve-upgrade",
        label: "Quarter-turn isolation valve",
        description: "Replace an older compression valve with a modern quarter-turn valve",
        priceCents: 4500,
      },
    ],
    relatedSlugs: ["leak-detection-repair", "bathroom-fixtures", "kitchen-plumbing"],
    technicianSlugs: ["james-walker", "marcus-bennett"],
    faqs: [
      {
        question: "Do I need to shut off the main water supply before a visit?",
        answer:
          "Only if there is active water escaping. Otherwise, a technician will locate and isolate the appropriate local valve during the assessment.",
      },
      {
        question: "Can multiple small repairs be handled in one appointment?",
        answer:
          "Yes. You can add additional fixtures in the cost estimator or note them in your service request so sufficient time is allocated.",
      },
    ],
    featured: true,
  },
  {
    id: "srv-leak-detection",
    slug: "leak-detection-repair",
    name: "Leak Detection & Repair",
    shortName: "Leak Repairs",
    category: "Diagnostics",
    description:
      "Targeted moisture and pressure diagnostics to locate hidden pipe leaks and restore watertight seals.",
    overview:
      "Unexplained damp patches, rising water bills, or subtle drips behind cabinetry often point to concealed leaks. We use non-invasive diagnostic checks to pinpoint the source and carry out durable repairs.",
    image: "/images/services/leak-detection.jpg",
    imageAlt: "Technician using a moisture and acoustic diagnostic meter along a tiled bathroom wall",
    baseMinCents: 9000,
    baseMaxCents: 18000,
    estimatedDuration: "1.5–3 hours",
    supportedProperties: ["apartment", "house", "office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Dampness or staining on ceilings, walls, or baseboards",
      "Unexplained increase in metered water usage",
      "Moisture pooling beneath sinks or vanities",
      "Suspected pinhole leak in accessible copper piping",
    ],
    assessmentProcess: [
      "Meter and static pressure observation",
      "Non-invasive moisture and acoustic scanning",
      "Targeted access and seal or pipe section repair",
      "Post-repair pressure verification",
    ],
    additionalOptions: [
      {
        id: "thermal-scan",
        label: "Extended thermal moisture scan",
        description: "Broader wall and floor surface check for adjacent rooms",
        priceCents: 5500,
      },
      {
        id: "pressure-test",
        label: "Full-zone pressure test",
        description: "Isolate and test hot and cold branches independently",
        priceCents: 4000,
      },
    ],
    relatedSlugs: ["general-plumbing", "pipe-installation", "preventive-maintenance"],
    technicianSlugs: ["daniel-foster", "james-walker"],
    faqs: [
      {
        question: "Will leak detection require opening walls?",
        answer:
          "Initial diagnostics rely on non-invasive moisture, thermal, and acoustic checks. Access is only recommended when a repair point is confirmed.",
      },
      {
        question: "What if I have an active burst pipe right now?",
        answer:
          "FLOWRIDGE is a portfolio concept website and cannot dispatch emergency crews. If you have an active leak, shut off your main valve if safe and contact a qualified local provider.",
      },
    ],
    featured: true,
  },
  {
    id: "srv-drain-cleaning",
    slug: "drain-cleaning",
    name: "Drain Cleaning",
    shortName: "Drain & Pipe Care",
    category: "Maintenance",
    description:
      "Thorough clearing of slow or blocked sinks, showers, and floor drains without harsh chemical damage.",
    overview:
      "Slow-draining basins, gurgling traps, and recurring kitchen or shower blockages are cleared mechanically to restore smooth flow while protecting your pipework.",
    image: "/images/services/drain-cleaning.jpg",
    imageAlt: "Plumbing technician clearing a residential sink drain trap with clean professional equipment",
    baseMinCents: 10000,
    baseMaxCents: 22000,
    estimatedDuration: "1–2.5 hours",
    supportedProperties: ["apartment", "house", "office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Slow-draining kitchen sinks or shower trays",
      "Gurgling sounds from adjacent traps",
      "Recurring hair, soap, or grease build-up",
      "Unpleasant odours from floor or utility drains",
    ],
    assessmentProcess: [
      "Trap and accessible waste pipe inspection",
      "Mechanical clearing using appropriate augers or hydro-tools",
      "Flow test across connected fixtures",
      "Practical maintenance guidance to reduce future build-up",
    ],
    additionalOptions: [
      {
        id: "extra-drain",
        label: "Additional drain line",
        description: "Clear a second slow sink, tub, or utility drain",
        priceCents: 5000,
      },
      {
        id: "trap-replace",
        label: "P-trap replacement",
        description: "Replace a worn or corroded under-sink trap assembly",
        priceCents: 4500,
      },
    ],
    relatedSlugs: ["kitchen-plumbing", "preventive-maintenance", "leak-detection-repair"],
    technicianSlugs: ["daniel-foster", "marcus-bennett"],
    faqs: [
      {
        question: "Are chemical drain cleaners recommended?",
        answer:
          "We generally avoid harsh caustic chemicals because they can degrade older seals and trap joints. Mechanical clearing is safer for pipe longevity.",
      },
    ],
    featured: true,
  },
  {
    id: "srv-bathroom-fixtures",
    slug: "bathroom-fixtures",
    name: "Bathroom Fixtures",
    shortName: "Bathroom Fixtures",
    category: "Installations",
    description:
      "Clean, level installation of modern faucets, shower mixers, vanities, and bathroom hardware.",
    overview:
      "Upgrading bathroom fixtures requires precise alignment, watertight sealing, and balanced water pressure. We install customer-supplied or specified chrome, brushed, and matte fixtures with care.",
    image: "/images/services/bathroom-fixtures.jpg",
    imageAlt: "Technician installing a modern chrome bathroom basin faucet on a white ceramic sink",
    baseMinCents: 12000,
    baseMaxCents: 25000,
    estimatedDuration: "2–4 hours",
    supportedProperties: ["apartment", "house", "office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Upgrading dated basin mixers or showerheads",
      "Replacing a cracked ceramic basin or toilet",
      "Installing new vanity waste and supply connections",
      "Resolving low or uneven shower mixer flow",
    ],
    assessmentProcess: [
      "Confirm existing supply spacing and waste alignment",
      "Isolate water and remove the outgoing fixture cleanly",
      "Install, level, and seal the new fixture",
      "Test hot/cold balance, drainage, and perimeter seals",
    ],
    additionalOptions: [
      {
        id: "silicone-reseal",
        label: "Full perimeter silicone seal",
        description: "Fresh mould-resistant sanitary silicone around basin or vanity",
        priceCents: 3500,
      },
      {
        id: "braided-hoses",
        label: "Braided supply hose upgrade",
        description: "Replace aged flexible hoses with stainless braided connectors",
        priceCents: 3000,
      },
    ],
    relatedSlugs: ["general-plumbing", "kitchen-plumbing", "pipe-installation"],
    technicianSlugs: ["marcus-bennett", "james-walker"],
    faqs: [
      {
        question: "Can I supply my own faucet or vanity?",
        answer:
          "Yes. Simply share the fixture type in your request so we can confirm standard connection compatibility.",
      },
    ],
    featured: true,
  },
  {
    id: "srv-kitchen-plumbing",
    slug: "kitchen-plumbing",
    name: "Kitchen Plumbing",
    shortName: "Kitchen Plumbing",
    category: "Installations",
    description:
      "Sink installations, pull-out mixer taps, dishwasher connections, and under-counter waste layouts.",
    overview:
      "The kitchen is the busiest water hub in any home. We handle sink and tap upgrades, appliance water feeds, and neat under-sink waste configurations that maximize cabinet space.",
    image: "/images/services/kitchen-plumbing.jpg",
    imageAlt: "Plumbing technician connecting a modern kitchen mixer tap and under-sink waste pipe",
    baseMinCents: 10000,
    baseMaxCents: 20000,
    estimatedDuration: "1.5–3 hours",
    supportedProperties: ["apartment", "house", "office"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Installing a new pull-out kitchen mixer tap",
      "Connecting a dishwasher or filtered water tap",
      "Reorganizing cluttered under-sink waste traps",
      "Fixing leaks around basket strainers or sink rims",
    ],
    assessmentProcess: [
      "Inspect under-sink supply valves and waste outlet height",
      "Check appliance tee connections and backflow protection",
      "Install and test tap, strainer, or appliance feed",
      "Verify dry cabinet floor under full flow",
    ],
    additionalOptions: [
      {
        id: "filter-tap",
        label: "Under-sink filter tap connection",
        description: "Connect a dedicated drinking water filter line",
        priceCents: 4500,
      },
      {
        id: "dishwasher-tee",
        label: "Appliance waste & feed tee",
        description: "Add or replace a dishwasher supply and drain connection",
        priceCents: 4000,
      },
    ],
    relatedSlugs: ["drain-cleaning", "bathroom-fixtures", "general-plumbing"],
    technicianSlugs: ["marcus-bennett", "james-walker"],
    faqs: [
      {
        question: "Do you handle both supply and waste connections for dishwashers?",
        answer:
          "Yes, we connect cold water isolation tees and secure high-loop waste hoses to the sink trap.",
      },
    ],
  },
  {
    id: "srv-pipe-installation",
    slug: "pipe-installation",
    name: "Pipe Installation",
    shortName: "Pipe Installation",
    category: "Installations",
    description:
      "Precision copper and modern PEX pipework for renovations, extensions, and corroded line replacements.",
    overview:
      "Whether replacing aged galvanized sections or routing new supply lines for a utility room, our pipe installation service prioritizes clean bends, secure bracketing, and long-term reliability.",
    image: "/images/services/pipe-installation.jpg",
    imageAlt: "Close-up of neatly aligned copper pipework and brass fittings installed by a technician",
    baseMinCents: 18000,
    baseMaxCents: 40000,
    estimatedDuration: "3–6 hours",
    supportedProperties: ["house", "office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Replacing corroded or pinholed copper pipe runs",
      "Routing new hot and cold feeds for a laundry or bath",
      "Adding exterior hose bibs with internal isolation",
      "Upgrading undersized supply lines for better flow",
    ],
    assessmentProcess: [
      "Measure pipe run, sizing requirements, and routing path",
      "Isolate and drain the relevant section safely",
      "Install copper or PEX with proper clips and isolation valves",
      "Pressure-test the new run before restoring full service",
    ],
    additionalOptions: [
      {
        id: "pipe-insulation",
        label: "Thermal pipe lagging",
        description: "Insulate exposed hot or cold pipework in utility areas",
        priceCents: 4500,
      },
    ],
    relatedSlugs: ["leak-detection-repair", "water-heater-inspection", "commercial-maintenance"],
    technicianSlugs: ["marcus-bennett", "daniel-foster"],
    faqs: [
      {
        question: "Do you work with both copper and PEX?",
        answer:
          "Yes. We match the material to the application, using copper for exposed utility runs and PEX where flexible routing is advantageous.",
      },
    ],
  },
  {
    id: "srv-water-heater",
    slug: "water-heater-inspection",
    name: "Water Heater Inspection",
    shortName: "Water Heater Services",
    category: "Diagnostics",
    description:
      "Comprehensive checks on hot water cylinders, temperature-pressure valves, and supply connections.",
    overview:
      "Consistent hot water depends on healthy valves, clean connections, and balanced pressure. Our inspection service checks visible safety valves, expansion vessels, and pipework.",
    image: "/images/services/water-heater.jpg",
    imageAlt: "Technician inspecting a modern residential water heater and copper manifold",
    baseMinCents: 10000,
    baseMaxCents: 18000,
    estimatedDuration: "1.5–2.5 hours",
    supportedProperties: ["apartment", "house", "office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Inconsistent water temperature or slow recovery",
      "Weeping temperature-pressure relief valve",
      "Annual check before winter months",
      "Noisy tank or visible corrosion at fittings",
    ],
    assessmentProcess: [
      "Inspect relief valve, drain pan, and supply/return fittings",
      "Check expansion vessel pressure and isolation valves",
      "Flush sediment where appropriate on standard units",
      "Provide a clear summary of findings and next steps",
    ],
    additionalOptions: [
      {
        id: "anode-check",
        label: "Anode & sediment flush",
        description: "Extended tank flush and sacrificial anode inspection",
        priceCents: 6500,
      },
    ],
    relatedSlugs: ["preventive-maintenance", "pipe-installation", "residential-inspection"],
    technicianSlugs: ["daniel-foster", "james-walker"],
    faqs: [
      {
        question: "Do you service gas-fired boilers or electrical panels?",
        answer:
          "For gas or high-voltage electrical components, we recommend a licensed gas or electrical specialist. We focus on water-side plumbing, valves, and connections.",
      },
    ],
    featured: true,
  },
  {
    id: "srv-preventive-maintenance",
    slug: "preventive-maintenance",
    name: "Preventive Maintenance",
    shortName: "Preventive Maintenance",
    category: "Maintenance",
    description:
      "Scheduled whole-home plumbing check-ups designed to catch minor wear before it becomes costly.",
    overview:
      "A proactive annual or seasonal check keeps shut-off valves operable, flexible hoses sound, and drains flowing freely—giving you everyday peace of mind.",
    image: "/images/services/preventive-maintenance.jpg",
    imageAlt: "Plumbing technician performing a scheduled preventive maintenance check in a bright home",
    baseMinCents: 8000,
    baseMaxCents: 14000,
    estimatedDuration: "1–2 hours",
    supportedProperties: ["apartment", "house", "office"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Annual home maintenance routine",
      "Preparing a property for seasonal temperature shifts",
      "Checking older braided hoses and isolation valves",
      "Peace of mind after moving into a new home",
    ],
    assessmentProcess: [
      "Test main and under-sink shut-off valves",
      "Inspect visible supply hoses, traps, and seals",
      "Check toilet cisterns and static water pressure",
      "Deliver a straightforward maintenance summary",
    ],
    additionalOptions: [
      {
        id: "hose-swap",
        label: "Preventive hose replacement (pair)",
        description: "Swap one pair of aged under-sink flexible hoses",
        priceCents: 4000,
      },
    ],
    relatedSlugs: ["residential-inspection", "water-heater-inspection", "drain-cleaning"],
    technicianSlugs: ["james-walker", "daniel-foster"],
    faqs: [
      {
        question: "How often is preventive plumbing maintenance recommended?",
        answer:
          "Once a year is a practical baseline for most residential properties, especially before winter or after extended travel.",
      },
    ],
    featured: true,
  },
  {
    id: "srv-residential-inspection",
    slug: "residential-inspection",
    name: "Residential Plumbing Inspection",
    shortName: "Residential Inspection",
    category: "Diagnostics",
    description:
      "Detailed visual and functional assessment of a home's visible plumbing, pressure, and drainage.",
    overview:
      "Ideal for homeowners planning a renovation or wanting a clear picture of their property's plumbing health. We document fixture condition, water pressure, and accessible pipework.",
    image: "/images/services/residential-inspection.jpg",
    imageAlt: "Technician reviewing a residential plumbing inspection checklist in a modern home",
    baseMinCents: 7000,
    baseMaxCents: 12000,
    estimatedDuration: "1–1.5 hours",
    supportedProperties: ["apartment", "house"],
    complexityOptions: ["basic", "standard"],
    commonReasons: [
      "Pre-renovation plumbing feasibility check",
      "Post-purchase home orientation",
      "Investigating low water pressure across floors",
    ],
    assessmentProcess: [
      "Measure static and dynamic water pressure",
      "Inspect all bathrooms, kitchen, and utility area",
      "Check visible shut-off valves and drainage flow",
      "Provide a clear written summary of observations",
    ],
    additionalOptions: [
      {
        id: "camera-check",
        label: "Accessible trap & drain check",
        description: "Closer inspection of main utility and kitchen waste lines",
        priceCents: 5000,
      },
    ],
    relatedSlugs: ["preventive-maintenance", "leak-detection-repair", "general-plumbing"],
    technicianSlugs: ["daniel-foster", "james-walker"],
    faqs: [
      {
        question: "Is this a certified real-estate home inspection?",
        answer:
          "No. It is a practical plumbing-focused assessment for homeowners, not a statutory building inspection.",
      },
    ],
  },
  {
    id: "srv-commercial-maintenance",
    slug: "commercial-maintenance",
    name: "Commercial Maintenance",
    shortName: "Commercial Maintenance",
    category: "Commercial",
    description:
      "Reliable plumbing upkeep for offices, studios, and commercial restrooms with minimal disruption.",
    overview:
      "Working spaces rely on dependable washrooms, breakroom sinks, and consistent water pressure. We schedule maintenance cleanly around your operating hours.",
    image: "/images/services/commercial-maintenance.jpg",
    imageAlt: "Technician inspecting commercial restroom fixtures in a clean modern office building",
    baseMinCents: 20000,
    baseMaxCents: 45000,
    estimatedDuration: "2–5 hours",
    supportedProperties: ["office", "commercial"],
    complexityOptions: ["basic", "standard", "complex"],
    commonReasons: [
      "Multi-stall washroom valve and flush maintenance",
      "Office kitchenette tap and filter servicing",
      "Planned quarterly plumbing checks",
      "Backflow and pressure-reducing valve observation",
    ],
    assessmentProcess: [
      "Walkthrough of washrooms, breakrooms, and utility risers",
      "Functional test of flushometers, sensor taps, and traps",
      "Targeted repairs or adjustments",
      "Summary log for facility records",
    ],
    additionalOptions: [
      {
        id: "after-hours",
        label: "Off-peak scheduling window",
        description: "Coordinate visit outside standard 9–5 office hours",
        priceCents: 7500,
      },
    ],
    relatedSlugs: ["pipe-installation", "drain-cleaning", "leak-detection-repair"],
    technicianSlugs: ["marcus-bennett", "daniel-foster"],
    faqs: [
      {
        question: "Can commercial visits be scheduled outside business hours?",
        answer:
          "Yes, you can select an off-peak preference in the estimator or service request.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceRecord | undefined {
  return SERVICES.find((s) => s.slug === slug);
}

export function getFeaturedServices(): ServiceRecord[] {
  return SERVICES.filter((s) => s.featured);
}
