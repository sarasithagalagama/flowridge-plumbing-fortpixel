import React from "react";

interface FlowridgeLogoProps {
  variant?: "dark" | "white";
  compact?: boolean;
  showSubtext?: boolean;
  className?: string;
}

export function FlowridgeLogo({
  variant = "dark",
  compact = false,
  className = "",
}: FlowridgeLogoProps) {
  return (
    <span
      className={`inline-flex items-center select-none ${
        variant === "white" ? "bg-white rounded-xl px-3 py-1.5" : ""
      } ${className}`}
    >
      <img
        src="/images/brand/flowridge-logo.png"
        alt="FLOWRIDGE — Plumbing & Home Services"
        className={`object-contain ${
          compact
            ? "w-[145px] sm:w-[160px] h-auto md:w-auto md:h-10"
            : "w-[150px] sm:w-[165px] h-auto md:w-auto md:h-12"
        }`}
      />
    </span>
  );
}
