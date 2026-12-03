"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { JobComplexity, PropertyType, ServiceTiming } from "@/types";

export interface RequestSummaryData {
  referenceId: string;
  serviceSlugs: string[];
  propertyType: PropertyType;
  serviceArea: string;
  affectedFixtures: number;
  requirements: string[];
  notes: string;
  preferredDate: string;
  preferredTimeSlot: "Morning (8:00 AM – 12:00 PM)" | "Afternoon (1:00 PM – 5:00 PM)";
  estimatedRangeLabel: string;
  createdAt: string;
}

interface FlowridgeState {
  selectedServiceSlugs: string[];
  propertyType: PropertyType;
  complexity: JobComplexity;
  timing: ServiceTiming;
  selectedOptionIds: string[];
  serviceArea: string;
  affectedFixtures: number;
  requirements: string[];
  preferredDate: string;
  preferredTimeSlot: "Morning (8:00 AM – 12:00 PM)" | "Afternoon (1:00 PM – 5:00 PM)";
  lastSummary: RequestSummaryData | null;

  toggleServiceSlug: (slug: string) => void;
  setSingleServiceSlug: (slug: string) => void;
  setPropertyType: (type: PropertyType) => void;
  setComplexity: (complexity: JobComplexity) => void;
  setTiming: (timing: ServiceTiming) => void;
  toggleOptionId: (id: string) => void;
  setServiceArea: (area: string) => void;
  setAffectedFixtures: (count: number) => void;
  toggleRequirement: (req: string) => void;
  setPreferredDate: (date: string) => void;
  setPreferredTimeSlot: (
    slot: "Morning (8:00 AM – 12:00 PM)" | "Afternoon (1:00 PM – 5:00 PM)"
  ) => void;
  setLastSummary: (summary: RequestSummaryData) => void;
  resetEstimator: () => void;
}

const DEFAULT_STATE = {
  selectedServiceSlugs: ["general-plumbing"],
  propertyType: "house" as PropertyType,
  complexity: "standard" as JobComplexity,
  timing: "flexible" as ServiceTiming,
  selectedOptionIds: [] as string[],
  serviceArea: "Metro Central",
  affectedFixtures: 1,
  requirements: ["Inspection & assessment"] as string[],
  preferredDate: "",
  preferredTimeSlot: "Morning (8:00 AM – 12:00 PM)" as const,
  lastSummary: null as RequestSummaryData | null,
};

export const useFlowridgeStore = create<FlowridgeState>()(
  persist(
    (set) => ({
      ...DEFAULT_STATE,

      toggleServiceSlug: (slug) =>
        set((state) => {
          const exists = state.selectedServiceSlugs.includes(slug);
          if (exists) {
            return {
              selectedServiceSlugs: state.selectedServiceSlugs.filter((s) => s !== slug),
            };
          }
          return {
            selectedServiceSlugs: [...state.selectedServiceSlugs, slug],
          };
        }),

      setSingleServiceSlug: (slug) =>
        set({
          selectedServiceSlugs: [slug],
          selectedOptionIds: [],
        }),

      setPropertyType: (propertyType) => set({ propertyType }),
      setComplexity: (complexity) => set({ complexity }),
      setTiming: (timing) => set({ timing }),

      toggleOptionId: (id) =>
        set((state) => ({
          selectedOptionIds: state.selectedOptionIds.includes(id)
            ? state.selectedOptionIds.filter((item) => item !== id)
            : [...state.selectedOptionIds, id],
        })),

      setServiceArea: (serviceArea) => set({ serviceArea }),
      setAffectedFixtures: (affectedFixtures) =>
        set({ affectedFixtures: Math.max(1, Math.min(20, affectedFixtures)) }),

      toggleRequirement: (req) =>
        set((state) => ({
          requirements: state.requirements.includes(req)
            ? state.requirements.filter((r) => r !== req)
            : [...state.requirements, req],
        })),

      setPreferredDate: (preferredDate) => set({ preferredDate }),
      setPreferredTimeSlot: (preferredTimeSlot) => set({ preferredTimeSlot }),
      setLastSummary: (lastSummary) => set({ lastSummary }),
      resetEstimator: () =>
        set({
          selectedServiceSlugs: ["general-plumbing"],
          propertyType: "house",
          complexity: "standard",
          timing: "flexible",
          selectedOptionIds: [],
        }),
    }),
    {
      name: "flowridge-estimator-storage",
      partialize: (state) => ({
        selectedServiceSlugs: state.selectedServiceSlugs,
        propertyType: state.propertyType,
        complexity: state.complexity,
        timing: state.timing,
        selectedOptionIds: state.selectedOptionIds,
        serviceArea: state.serviceArea,
        affectedFixtures: state.affectedFixtures,
        requirements: state.requirements,
        preferredDate: state.preferredDate,
        preferredTimeSlot: state.preferredTimeSlot,
        lastSummary: state.lastSummary,
      }),
    }
  )
);
