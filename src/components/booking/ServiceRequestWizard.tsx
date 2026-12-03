"use client";

import React, { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Info,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import {
  PROPERTY_TYPE_OPTIONS,
  calculateEstimate,
  formatUSDRange,
} from "@/data/estimator";
import { useFlowridgeStore } from "@/store/useFlowridgeStore";
import { PhotoFrame } from "@/components/ui/PhotoFrame";

const SERVICE_AREAS = [
  "Metro Central",
  "Northside Residential",
  "Westwood & Suburbs",
  "Eastgate Business District",
  "Southbank Commercial",
];

const REQUIREMENT_OPTIONS = [
  "Inspection & assessment",
  "Repair or part replacement",
  "New fixture installation",
  "Drain clearing",
  "Preventive check-up",
];

const STEPS = [
  "Service",
  "Property",
  "Requirements",
  "Schedule",
  "Contact",
  "Review",
];

export function ServiceRequestWizard() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  // Optional demonstration-only local contact state (never persisted)
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [notes, setNotes] = useState("");

  // Calendar state
  const today = useMemo(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    return d;
  }, []);
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [viewYear, setViewYear] = useState(today.getFullYear());

  const {
    selectedServiceSlugs,
    propertyType,
    complexity,
    timing,
    selectedOptionIds,
    serviceArea,
    affectedFixtures,
    requirements,
    preferredDate,
    preferredTimeSlot,
    toggleServiceSlug,
    setPropertyType,
    setServiceArea,
    setAffectedFixtures,
    toggleRequirement,
    setPreferredDate,
    setPreferredTimeSlot,
    setLastSummary,
  } = useFlowridgeStore();

  const selectedServices = SERVICES.filter((s) =>
    selectedServiceSlugs.includes(s.slug)
  );

  const breakdown = calculateEstimate({
    services: selectedServices,
    propertyType,
    complexity,
    timing,
    selectedOptionIds,
  });

  const estimatedRangeLabel = formatUSDRange(
    breakdown.totalMinCents,
    breakdown.totalMaxCents
  );

  // Calendar helpers
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();
  const monthLabel = new Date(viewYear, viewMonth, 1).toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleUseSampleDetails = () => {
    setContactName("Alex Morgan");
    setContactPhone("(555) 014-8920");
    setContactEmail("alex.morgan@example.com");
  };

  const handleSubmitPreview = () => {
    const refId = `FLW-${Math.floor(100000 + Math.random() * 900000)}`;
    setLastSummary({
      referenceId: refId,
      serviceSlugs: selectedServiceSlugs,
      propertyType,
      serviceArea,
      affectedFixtures,
      requirements,
      notes,
      preferredDate: preferredDate || "Flexible / Next available",
      preferredTimeSlot,
      estimatedRangeLabel,
      createdAt: new Date().toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      }),
    });
    router.push("/request-summary");
  };

  return (
    <div className="space-y-8">
      {/* Stepper */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200/90 overflow-x-auto">
        <div className="flex items-center justify-between min-w-[520px] gap-2">
          {STEPS.map((label, idx) => {
            const active = idx === step;
            const completed = idx < step;
            return (
              <button
                key={label}
                type="button"
                onClick={() => setStep(idx)}
                className={`flex items-center gap-2 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                  active
                    ? "bg-[#142238] text-white"
                    : completed
                    ? "bg-[#EAF2F9] text-[#104D91]"
                    : "text-[#5C6672] hover:bg-[#F5F6F8]"
                }`}
              >
                <span
                  className={`w-5 h-5 rounded-full text-[11px] flex items-center justify-center font-bold ${
                    active
                      ? "bg-[#F47750] text-[#142238]"
                      : completed
                      ? "bg-[#104D91] text-white"
                      : "bg-slate-200 text-[#142238]"
                  }`}
                >
                  {completed ? <Check className="w-3 h-3" /> : idx + 1}
                </span>
                <span>{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Content */}
      <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200/90">
        {step === 0 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#142238]">
                Step 1 — Select plumbing service
              </h2>
              <p className="text-sm text-[#5C6672] mt-1">
                Selections from the Cost Estimator are preserved automatically.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICES.map((srv) => {
                const active = selectedServiceSlugs.includes(srv.slug);
                return (
                  <button
                    key={srv.id}
                    type="button"
                    onClick={() => toggleServiceSlug(srv.slug)}
                    className={`text-left rounded-2xl overflow-hidden border transition-all ${
                      active
                        ? "border-[#104D91] ring-2 ring-[#104D91]/20 bg-[#EAF2F9]/40"
                        : "border-slate-200 hover:border-slate-300 bg-white"
                    }`}
                  >
                    <div className="aspect-[16/10] w-full">
                      <PhotoFrame
                        src={srv.image}
                        alt={srv.imageAlt}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="p-4 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-bold text-sm text-[#142238]">
                          {srv.name}
                        </div>
                        <div className="text-xs text-[#5C6672] mt-0.5">
                          {srv.category}
                        </div>
                      </div>
                      <span
                        className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                          active
                            ? "bg-[#104D91] text-white"
                            : "border border-slate-300 bg-white"
                        }`}
                      >
                        {active && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-2xl font-bold text-[#142238]">
                Step 2 — Property information
              </h2>
              <p className="text-sm text-[#5C6672] mt-1">
                No real street address is required for this demonstration.
              </p>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2">
                Property Category
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {PROPERTY_TYPE_OPTIONS.map((p) => (
                  <button
                    key={p.value}
                    type="button"
                    onClick={() => setPropertyType(p.value)}
                    className={`p-4 rounded-xl border text-left transition-colors ${
                      propertyType === p.value
                        ? "bg-[#142238] text-white border-[#142238]"
                        : "bg-[#F5F6F8] text-[#172332] border-transparent"
                    }`}
                  >
                    <div className="font-bold text-sm">{p.label}</div>
                    <div
                      className={`text-xs mt-0.5 ${
                        propertyType === p.value ? "text-[#EAF2F9]/80" : "text-[#5C6672]"
                      }`}
                    >
                      {p.note}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label
                  htmlFor="req-area"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2"
                >
                  General Service Area
                </label>
                <select
                  id="req-area"
                  value={serviceArea}
                  onChange={(e) => setServiceArea(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#142238]"
                >
                  {SERVICE_AREAS.map((area) => (
                    <option key={area} value={area}>
                      {area}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="req-fixtures"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2"
                >
                  Affected Fixtures
                </label>
                <input
                  id="req-fixtures"
                  type="number"
                  min={1}
                  max={20}
                  value={affectedFixtures}
                  onChange={(e) => setAffectedFixtures(Number(e.target.value))}
                  className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#142238]"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-2xl font-bold text-[#142238]">
                Step 3 — Service requirements
              </h2>
              <p className="text-sm text-[#5C6672] mt-1">
                Select the options that best describe what you need.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {REQUIREMENT_OPTIONS.map((req) => {
                const active = requirements.includes(req);
                return (
                  <button
                    key={req}
                    type="button"
                    onClick={() => toggleRequirement(req)}
                    className={`px-4 py-2.5 rounded-full text-sm font-semibold border transition-colors ${
                      active
                        ? "bg-[#142238] text-white border-[#142238]"
                        : "bg-[#F5F6F8] text-[#172332] border-transparent hover:border-slate-300"
                    }`}
                  >
                    {req}
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="req-notes"
                className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2"
              >
                Additional Notes (Optional)
              </label>
              <textarea
                id="req-notes"
                rows={4}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Describe any helpful context (avoid confidential details)..."
                className="w-full rounded-xl border border-slate-300 p-3.5 text-sm text-[#142238] placeholder:text-[#5C6672]"
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 max-w-2xl">
            <div>
              <h2 className="text-2xl font-bold text-[#142238]">
                Step 4 — Preferred scheduling
              </h2>
              <p className="text-sm text-[#5C6672] mt-1">
                Choose an illustrative preferred date and time window. This does not reflect
                live technician dispatch availability.
              </p>
            </div>

            {/* Calendar */}
            <div className="bg-[#F5F6F8] rounded-2xl p-5">
              <div className="flex items-center justify-between mb-4">
                <span className="font-bold text-[#142238] inline-flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#104D91]" />
                  {monthLabel}
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={handlePrevMonth}
                    aria-label="Previous month"
                    className="p-2 rounded-lg hover:bg-white text-[#142238]"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextMonth}
                    aria-label="Next month"
                    className="p-2 rounded-lg hover:bg-white text-[#142238]"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center text-xs font-semibold text-[#5C6672] mb-2">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
                  <div key={d} className="py-1">
                    {d}
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: firstDayOfWeek }).map((_, i) => (
                  <div key={`empty-${i}`} />
                ))}
                {Array.from({ length: daysInMonth }).map((_, idx) => {
                  const day = idx + 1;
                  const cellDate = new Date(viewYear, viewMonth, day);
                  const isPast = cellDate < today;
                  const iso = `${viewYear}-${String(viewMonth + 1).padStart(
                    2,
                    "0"
                  )}-${String(day).padStart(2, "0")}`;
                  const isSelected = preferredDate === iso;

                  return (
                    <button
                      key={iso}
                      type="button"
                      disabled={isPast}
                      onClick={() => setPreferredDate(iso)}
                      className={`py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                        isPast
                          ? "text-slate-300 cursor-not-allowed"
                          : isSelected
                          ? "bg-[#F47750] text-[#142238] font-bold"
                          : "bg-white text-[#142238] hover:bg-[#EAF2F9]"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Time Slot */}
            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-2">
                Preferred Time Window
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    "Morning (8:00 AM – 12:00 PM)",
                    "Afternoon (1:00 PM – 5:00 PM)",
                  ] as const
                ).map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredTimeSlot(slot)}
                    className={`p-3.5 rounded-xl border text-sm font-semibold text-left transition-colors ${
                      preferredTimeSlot === slot
                        ? "bg-[#142238] text-white border-[#142238]"
                        : "bg-[#F5F6F8] text-[#172332] border-transparent"
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-6 max-w-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="text-2xl font-bold text-[#142238]">
                  Step 5 — Contact information
                </h2>
                <p className="text-sm text-[#5C6672] mt-1">
                  Optional demonstration fields. Nothing is transmitted or stored.
                </p>
              </div>
              <button
                type="button"
                onClick={handleUseSampleDetails}
                className="px-4 py-2 rounded-full bg-[#EAF2F9] hover:bg-[#dce8f3] text-[#104D91] text-xs font-bold shrink-0"
              >
                Use Sample Details
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-1.5"
                >
                  Name (Optional)
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="e.g. Alex Morgan"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#142238]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-phone"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-1.5"
                >
                  Phone (Optional)
                </label>
                <input
                  id="contact-phone"
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="e.g. (555) 014-8920"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#142238]"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#5C6672] mb-1.5"
                >
                  Email (Optional)
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="e.g. alex.morgan@example.com"
                  className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm text-[#142238]"
                />
              </div>
            </div>
          </div>
        )}

        {step === 5 && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-[#142238]">
                Step 6 — Review your request
              </h2>
              <p className="text-sm text-[#5C6672] mt-1">
                Confirm your selections before generating your local service request summary.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="p-5 rounded-2xl bg-[#F5F6F8] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
                    Selected Services
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(0)}
                    className="text-xs font-semibold text-[#104D91] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <ul className="space-y-1 text-sm font-bold text-[#142238]">
                  {selectedServices.map((s) => (
                    <li key={s.id}>• {s.name}</li>
                  ))}
                </ul>
                <div className="pt-2 border-t border-slate-200 flex justify-between text-sm">
                  <span className="text-[#5C6672]">Illustrative Estimate:</span>
                  <span className="font-extrabold text-[#142238]">
                    {estimatedRangeLabel}
                  </span>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#F5F6F8] space-y-2.5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5C6672]">
                    Property &amp; Schedule
                  </span>
                  <button
                    type="button"
                    onClick={() => setStep(3)}
                    className="text-xs font-semibold text-[#104D91] hover:underline"
                  >
                    Edit
                  </button>
                </div>
                <div>
                  <span className="text-[#5C6672]">Property:</span>{" "}
                  <strong className="text-[#142238] capitalize">{propertyType}</strong>
                </div>
                <div>
                  <span className="text-[#5C6672]">Area:</span>{" "}
                  <strong className="text-[#142238]">{serviceArea}</strong>
                </div>
                <div>
                  <span className="text-[#5C6672]">Preferred Date:</span>{" "}
                  <strong className="text-[#142238]">
                    {preferredDate || "Flexible"}
                  </strong>
                </div>
                <div>
                  <span className="text-[#5C6672]">Time Window:</span>{" "}
                  <strong className="text-[#142238]">{preferredTimeSlot}</strong>
                </div>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-[#EAF2F9] flex items-start gap-3">
              <Info className="w-5 h-5 text-[#104D91] shrink-0 mt-0.5" />
              <p className="text-xs text-[#172332] leading-relaxed">
                This is a portfolio demonstration. Clicking &ldquo;Preview Service
                Request&rdquo; creates a local summary only—no request is transmitted and no
                technician is dispatched.
              </p>
            </div>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="mt-8 pt-6 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            disabled={step === 0}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-slate-300 text-sm font-semibold text-[#142238] disabled:opacity-40"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </button>

          {step < STEPS.length - 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => Math.min(STEPS.length - 1, s + 1))}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#142238] hover:bg-[#104D91] text-white text-sm font-semibold transition-colors"
            >
              <span>Continue</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmitPreview}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#F47750] hover:bg-[#e5633a] text-[#142238] text-sm font-bold transition-colors"
            >
              <span>Preview Service Request</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
