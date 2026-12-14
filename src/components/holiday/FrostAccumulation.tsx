"use client";

import React, { useId } from "react";
import { cn } from "@/lib/utils";
import { useHolidaySeason } from "./useHolidaySeason";

interface LogoFrostOverlayProps {
  /** "compact" pour le logo de la barre de navigation, "banner" pour le grand logo central. */
  variant?: "compact" | "banner";
  className?: string;
}

/**
 * Accumulation de neige et de petits glaçons sur le haut du logo principal.
 * S'affiche uniquement pendant la période des fêtes (jusqu'au 15 janvier 2027).
 */
export function LogoFrostOverlay({
  variant = "compact",
  className,
}: LogoFrostOverlayProps) {
  const { isActive } = useHolidaySeason();
  const uid = useId().replace(/:/g, "");

  if (!isActive) return null;

  const snowGradId = `snow-cap-${uid}`;
  const iceGradId = `ice-drop-${uid}`;

  if (variant === "compact") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute -top-2 left-0 right-0 z-10 flex justify-center",
          className
        )}
      >
        <svg
          viewBox="0 0 140 20"
          className="w-full h-4 overflow-visible drop-shadow-[0_2px_4px_rgba(56,189,248,0.35)]"
          fill="none"
        >
          <defs>
            <linearGradient id={snowGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="70%" stopColor="#e0f2fe" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id={iceGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#7dd3fc" stopOpacity="0.7" />
            </linearGradient>
          </defs>
          {/* Banc de neige ondulé sur le haut du logo */}
          <path
            d="M4 9 C14 3, 28 3, 40 7 C52 10, 62 2, 78 4 C94 6, 104 2, 118 5 C127 7, 134 5, 136 9 C133 12, 122 11, 112 12 C98 13, 88 10, 74 12 C58 14, 46 10, 32 12 C20 13, 10 12, 4 9 Z"
            fill={`url(#${snowGradId})`}
            stroke="#7dd3fc"
            strokeOpacity="0.55"
            strokeWidth="0.6"
          />
          {/* Petits glaçons cristallins */}
          <path d="M24 11 L26 17 L28 11 Z" fill={`url(#${iceGradId})`} />
          <path d="M68 11 L70.5 18.5 L73 11 Z" fill={`url(#${iceGradId})`} />
          <path d="M110 11 L112 16.5 L114 11 Z" fill={`url(#${iceGradId})`} />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none absolute -top-3.5 md:-top-4 left-2 right-2 z-10",
        className
      )}
    >
      <svg
        viewBox="0 0 380 42"
        className="w-full h-8 md:h-10 overflow-visible drop-shadow-[0_4px_10px_rgba(56,189,248,0.35)]"
        fill="none"
      >
        <defs>
          <linearGradient id={snowGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#f0f9ff" />
            <stop offset="100%" stopColor="#bae6fd" />
          </linearGradient>
          <linearGradient id={iceGradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.65" />
          </linearGradient>
        </defs>

        {/* Accumulation de neige épaisse sur le grand logo */}
        <path
          d="M12 18 C32 5, 62 4, 92 12 C118 18, 144 3, 182 6 C214 9, 236 2, 272 8 C302 13, 336 4, 368 16 C362 22, 342 20, 322 22 C294 25, 274 18, 242 22 C210 26, 184 18, 150 22 C118 25, 92 19, 60 22 C38 24, 20 22, 12 18 Z"
          fill={`url(#${snowGradId})`}
          stroke="#7dd3fc"
          strokeOpacity="0.6"
          strokeWidth="1"
        />

        {/* Glaçons suspendus */}
        <path d="M52 21 L55.5 34 L59 21 Z" fill={`url(#${iceGradId})`} />
        <path d="M126 21 L129 31 L132 21 Z" fill={`url(#${iceGradId})`} />
        <path d="M196 20 L200.5 38 L205 20 Z" fill={`url(#${iceGradId})`} />
        <path d="M268 20 L271 32 L274 20 Z" fill={`url(#${iceGradId})`} />
        <path d="M328 21 L331 33 L334 21 Z" fill={`url(#${iceGradId})`} />

        {/* Éclats de givre */}
        <circle cx="88" cy="11" r="1.8" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="222" cy="9" r="2" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="304" cy="12" r="1.5" fill="#ffffff" fillOpacity="0.85" />
      </svg>
    </span>
  );
}

interface FrostedHeadingProps {
  children: React.ReactNode;
  /** Alignement du banc de neige au-dessus du titre. */
  align?: "left" | "center";
  /** Largeur visuelle du capuchon de glace ("hero" pour le H1 principal, "section" pour les H2). */
  size?: "hero" | "section";
  className?: string;
}

/**
 * Enveloppe un grand titre de la landing page pour y déposer une fine accumulation
 * de neige et de glace sur sa bordure supérieure sans jamais nuire à la lisibilité.
 */
export function FrostedHeading({
  children,
  align = "center",
  size = "section",
  className,
}: FrostedHeadingProps) {
  const { isActive } = useHolidaySeason();
  const uid = useId().replace(/:/g, "");

  if (!isActive) {
    return <>{children}</>;
  }

  const snowGradId = `heading-snow-${uid}`;
  const iceGradId = `heading-ice-${uid}`;

  return (
    <div className={cn("relative", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none select-none absolute z-10 block",
          size === "hero"
            ? "-top-3.5 sm:-top-4 w-56 sm:w-72"
            : "-top-3 w-44 sm:w-56",
          align === "center" ? "left-1/2 -translate-x-1/2" : "left-1 sm:left-2"
        )}
      >
        <svg
          viewBox="0 0 240 26"
          className="w-full h-5 sm:h-6 overflow-visible drop-shadow-[0_3px_8px_rgba(56,189,248,0.3)]"
          fill="none"
        >
          <defs>
            <linearGradient id={snowGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="65%" stopColor="#f0f9ff" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id={iceGradId} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" stopOpacity="0.92" />
              <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          <path
            d="M6 12 C22 4, 44 3, 66 8 C86 12, 108 2, 132 5 C154 8, 176 2, 198 6 C214 9, 226 6, 234 11 C228 15, 214 14, 198 15 C176 17, 156 12, 134 15 C110 18, 88 12, 66 15 C42 17, 22 15, 6 12 Z"
            fill={`url(#${snowGradId})`}
            stroke="#7dd3fc"
            strokeOpacity="0.55"
            strokeWidth="0.8"
          />
          <path d="M36 14 L38.5 22 L41 14 Z" fill={`url(#${iceGradId})`} />
          <path d="M108 14 L111 24 L114 14 Z" fill={`url(#${iceGradId})`} />
          <path d="M184 14 L186.5 21.5 L189 14 Z" fill={`url(#${iceGradId})`} />
        </svg>
      </span>
      {children}
    </div>
  );
}
