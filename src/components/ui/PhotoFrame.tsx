"use client";

import React, { useState } from "react";
import { Camera } from "lucide-react";

interface PhotoFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  darkFallback?: boolean;
}

export function PhotoFrame({
  src,
  alt,
  className = "",
  imgClassName = "",
  priority = false,
  darkFallback = false,
}: PhotoFrameProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${
        darkFallback ? "bg-[#142238]" : "bg-[#EAF2F9]"
      } ${className}`}
    >
      {!hasError ? (
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding={priority ? "sync" : "async"}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover ${imgClassName}`}
        />
      ) : (
        <div
          className={`w-full h-full flex flex-col items-center justify-center p-6 text-center ${
            darkFallback
              ? "bg-gradient-to-br from-[#142238] via-[#1a2d4a] to-[#104D91] text-white/80"
              : "bg-gradient-to-br from-[#EAF2F9] to-[#dce8f3] text-[#142238]/70"
          }`}
          role="img"
          aria-label={alt}
        >
          <Camera className="w-6 h-6 mb-2 opacity-60" aria-hidden="true" />
          <span className="text-xs font-medium max-w-[240px] leading-relaxed opacity-80">
            {alt}
          </span>
        </div>
      )}
    </div>
  );
}
