import {
  EstimateBreakdown,
  JobComplexity,
  PropertyType,
  ServiceRecord,
  ServiceTiming,
} from "@/types";

export const PROPERTY_TYPE_OPTIONS: {
  value: PropertyType;
  label: string;
  multiplier: number;
  note: string;
}[] = [
  { value: "apartment", label: "Apartment", multiplier: 1.0, note: "Standard residential unit" },
  { value: "house", label: "Residential House", multiplier: 1.0, note: "Single-family home" },
  { value: "office", label: "Office", multiplier: 1.2, note: "Light commercial workspace" },
  { value: "commercial", label: "Commercial Property", multiplier: 1.4, note: "Multi-fixture commercial site" },
];

export const COMPLEXITY_OPTIONS: {
  value: JobComplexity;
  label: string;
  multiplier: number;
  description: string;
}[] = [
  {
    value: "basic",
    label: "Basic Assessment",
    multiplier: 1.0,
    description: "Straightforward inspection or minor single-point adjustment",
  },
  {
    value: "standard",
    label: "Standard Repair",
    multiplier: 1.25,
    description: "Typical part replacement, clearing, or fixture installation",
  },
  {
    value: "complex",
    label: "Complex Repair / Install",
    multiplier: 1.65,
    description: "Multi-point work, concealed access, or extended pipe routing",
  },
];

export const TIMING_OPTIONS: {
  value: ServiceTiming;
  label: string;
  multiplier: number;
  description: string;
}[] = [
  {
    value: "flexible",
    label: "Flexible Scheduling",
    multiplier: 1.0,
    description: "Standard appointment window",
  },
  {
    value: "preferred",
    label: "Preferred Date",
    multiplier: 1.0,
    description: "Choose a specific morning or afternoon",
  },
  {
    value: "priority",
    label: "Priority Enquiry",
    multiplier: 1.25,
    description: "Expedited scheduling preference",
  },
];

export function calculateEstimate(params: {
  services: ServiceRecord[];
  propertyType: PropertyType;
  complexity: JobComplexity;
  timing: ServiceTiming;
  selectedOptionIds: string[];
}): EstimateBreakdown {
  const { services, propertyType, complexity, timing, selectedOptionIds } = params;

  if (services.length === 0) {
    return {
      baseMinCents: 0,
      baseMaxCents: 0,
      complexityMultiplier: 1,
      propertyMultiplier: 1,
      timingMultiplier: 1,
      additionalOptionsCents: 0,
      totalMinCents: 0,
      totalMaxCents: 0,
    };
  }

  const baseMinCents = services.reduce((acc, s) => acc + s.baseMinCents, 0);
  const baseMaxCents = services.reduce((acc, s) => acc + s.baseMaxCents, 0);

  const complexityMultiplier =
    COMPLEXITY_OPTIONS.find((c) => c.value === complexity)?.multiplier ?? 1.0;
  const propertyMultiplier =
    PROPERTY_TYPE_OPTIONS.find((p) => p.value === propertyType)?.multiplier ?? 1.0;
  const timingMultiplier =
    TIMING_OPTIONS.find((t) => t.value === timing)?.multiplier ?? 1.0;

  const availableOptions = services.flatMap((s) => s.additionalOptions);
  const additionalOptionsCents = availableOptions
    .filter((opt) => selectedOptionIds.includes(opt.id))
    .reduce((acc, opt) => acc + opt.priceCents, 0);

  const combinedMultiplier =
    complexityMultiplier * propertyMultiplier * timingMultiplier;

  const totalMinCents = Math.max(
    0,
    Math.round(baseMinCents * combinedMultiplier) + additionalOptionsCents
  );
  const totalMaxCents = Math.max(
    totalMinCents,
    Math.round(baseMaxCents * combinedMultiplier) + additionalOptionsCents
  );

  return {
    baseMinCents,
    baseMaxCents,
    complexityMultiplier,
    propertyMultiplier,
    timingMultiplier,
    additionalOptionsCents,
    totalMinCents,
    totalMaxCents,
  };
}

export function formatUSD(cents: number): string {
  const dollars = Math.round(cents / 100);
  return `$${dollars.toLocaleString("en-US")}`;
}

export function formatUSDRange(minCents: number, maxCents: number): string {
  if (minCents === 0 && maxCents === 0) return "$0";
  return `${formatUSD(minCents)}–${formatUSD(maxCents)}`;
}
