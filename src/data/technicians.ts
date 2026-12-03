import { TechnicianProfile } from "@/types";

export const TECHNICIANS: TechnicianProfile[] = [
  {
    id: "tech-james-walker",
    slug: "james-walker",
    name: "James Walker",
    focus: "Residential Plumbing",
    bio: "James focuses on everyday residential plumbing repairs, fixture troubleshooting, and preventive home check-ups. Known for tidy workspaces and clear, jargon-free explanations.",
    approach:
      "Takes time to walk homeowners through what is happening behind the wall or under the sink before starting work.",
    portraitImage: "/images/technicians/james-walker-portrait.jpg",
    actionImage: "/images/technicians/james-walker-action.jpg",
    portraitAlt: "Portrait of James Walker, residential plumbing technician in navy workwear",
    actionAlt: "James Walker inspecting under-sink supply valves in a bright residential kitchen",
    serviceSlugs: [
      "general-plumbing",
      "leak-detection-repair",
      "preventive-maintenance",
      "residential-inspection",
    ],
  },
  {
    id: "tech-marcus-bennett",
    slug: "marcus-bennett",
    name: "Marcus Bennett",
    focus: "Installation & Maintenance",
    bio: "Marcus specializes in bathroom and kitchen fixture installations, copper and PEX pipework, and planned commercial restroom maintenance.",
    approach:
      "Prioritizes level alignment, neat pipe bracketing, and durable sealing so new installations look as clean as they perform.",
    portraitImage: "/images/technicians/marcus-bennett-portrait.jpg",
    actionImage: "/images/technicians/marcus-bennett-action.jpg",
    portraitAlt: "Portrait of Marcus Bennett, installation and maintenance technician in navy workwear",
    actionAlt: "Marcus Bennett installing a modern chrome bathroom mixer tap",
    serviceSlugs: [
      "bathroom-fixtures",
      "kitchen-plumbing",
      "pipe-installation",
      "commercial-maintenance",
    ],
  },
  {
    id: "tech-daniel-foster",
    slug: "daniel-foster",
    name: "Daniel Foster",
    focus: "Plumbing Diagnostics",
    bio: "Daniel handles leak detection, water heater inspections, pressure diagnostics, and recurring drain flow issues across residential and office properties.",
    approach:
      "Uses methodical, non-invasive testing to narrow down root causes before recommending targeted repairs.",
    portraitImage: "/images/technicians/daniel-foster-portrait.jpg",
    actionImage: "/images/technicians/daniel-foster-action.jpg",
    portraitAlt: "Portrait of Daniel Foster, plumbing diagnostics technician in navy workwear",
    actionAlt: "Daniel Foster checking water pressure and moisture readings in a utility room",
    serviceSlugs: [
      "leak-detection-repair",
      "water-heater-inspection",
      "drain-cleaning",
      "residential-inspection",
    ],
  },
];

export function getTechnicianBySlug(slug: string): TechnicianProfile | undefined {
  return TECHNICIANS.find((t) => t.slug === slug);
}
