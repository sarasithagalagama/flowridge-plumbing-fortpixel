import React from "react";

interface FlowridgeLogoProps {
  variant?: "dark" | "white";
  compact?: boolean;
  showSubtext?: boolean;
  className?: string;
}

export function FlowridgeMonogram({
  variant = "dark",
  className = "w-8 h-8",
}: {
  variant?: "dark" | "white";
  className?: string;
}) {
  const primary = variant === "white" ? "#FFFFFF" : "#142238";
  const accent = "#F47750";
  const secondary = variant === "white" ? "#EAF2F9" : "#104D91";

  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="9" fill={variant === "white" ? "rgba(255,255,255,0.12)" : "#EAF2F9"} />
      {/* Geometric pipe/flow F */}
      <path
        d="M11 26V13C11 10.7909 12.7909 9 15 9H25"
        stroke={primary}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M11 18H21.5"
        stroke={secondary}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="25" cy="9" r="2.6" fill={accent} />
      <circle cx="21.5" cy="18" r="2.2" fill={accent} />
    </svg>
  );
}

export function FlowridgeLogo({
  variant = "dark",
  compact = false,
  showSubtext = false,
  className = "",
}: FlowridgeLogoProps) {
  const textColor = variant === "white" ? "text-white" : "text-[#142238]";
  const subColor = variant === "white" ? "text-[#EAF2F9]/80" : "text-[#5C6672]";

  return (
    <span className={`inline-flex items-center gap-2.5 select-none ${className}`}>
      <FlowridgeMonogram variant={variant} className={compact ? "w-8 h-8" : "w-9 h-9"} />
      <span className="flex flex-col leading-none">
        <span
          className={`font-extrabold tracking-[0.06em] ${
            compact ? "text-base" : "text-lg"
          } ${textColor}`}
        >
          FLOWRIDGE
        </span>
        {showSubtext && (
          <span className={`text-[10px] font-semibold tracking-[0.14em] uppercase mt-0.5 ${subColor}`}>
            Plumbing &amp; Home Services
          </span>
        )}
      </span>
    </span>
  );
}
