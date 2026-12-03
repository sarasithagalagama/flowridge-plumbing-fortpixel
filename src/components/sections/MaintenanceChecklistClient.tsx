"use client";

import React, { useState } from "react";
import { Check, Printer, RotateCcw } from "lucide-react";

const CHECKLIST_ITEMS = [
  {
    id: "chk-valves",
    category: "Routine Fixture Inspection",
    label: "Check under-sink shut-off valves turn smoothly without weeping",
  },
  {
    id: "chk-hoses",
    category: "Water System Inspection",
    label: "Visually inspect braided supply hoses behind basins and toilets for wear",
  },
  {
    id: "chk-drains",
    category: "Drain Maintenance",
    label: "Note any slow-draining sinks or gurgling traps for mechanical clearing",
  },
  {
    id: "chk-toilets",
    category: "General Plumbing Assessment",
    label: "Listen for continuously running toilet cisterns after flushing",
  },
  {
    id: "chk-heater",
    category: "Water System Inspection",
    label: "Check around the water heater base and drain pan for visible moisture",
  },
  {
    id: "chk-seasonal",
    category: "Seasonal Considerations",
    label: "Disconnect exterior garden hoses and check outdoor tap isolation before frost",
  },
];

export function MaintenanceChecklistClient() {
  const [checked, setChecked] = useState<string[]>([]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-8 border border-slate-200 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#142238]">
            Interactive Home Maintenance Checklist
          </h2>
          <p className="text-sm text-[#5C6672] mt-1">
            Select items to track your visual walkthrough. This checklist is general
            guidance and does not replace a professional inspection.
          </p>
        </div>
        <div className="flex items-center gap-2 no-print">
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#142238] text-white text-xs font-semibold"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print</span>
          </button>
          <button
            type="button"
            onClick={() => setChecked([])}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 text-[#142238] text-xs font-semibold"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {CHECKLIST_ITEMS.map((item) => {
          const isChecked = checked.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggle(item.id)}
              className={`w-full flex items-start gap-4 p-4 rounded-2xl border text-left transition-colors ${
                isChecked
                  ? "bg-[#EAF2F9] border-[#104D91]"
                  : "bg-[#F5F6F8] border-transparent hover:border-slate-300"
              }`}
            >
              <span
                className={`w-5 h-5 rounded-md flex items-center justify-center shrink-0 mt-0.5 ${
                  isChecked
                    ? "bg-[#104D91] text-white"
                    : "bg-white border border-slate-300"
                }`}
              >
                {isChecked && <Check className="w-3.5 h-3.5" />}
              </span>
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#104D91]">
                  {item.category}
                </div>
                <div className="text-sm font-semibold text-[#142238] mt-0.5">
                  {item.label}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
