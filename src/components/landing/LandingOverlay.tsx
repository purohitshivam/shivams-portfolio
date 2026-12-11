"use client";

import { ArrowRight, Compass, List } from "lucide-react";
import { PROFILE } from "@/content/profile";
import { useExpeditionStore } from "@/store/expeditionStore";

interface LandingOverlayProps {
  onSelectRoute: (route: "professional" | "personal" | "basecamp") => void;
}

export function LandingOverlay({ onSelectRoute }: LandingOverlayProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const hoveredFace = useExpeditionStore((s) => s.hoveredFace);
  const setHoveredFace = useExpeditionStore((s) => s.setHoveredFace);
  const setIndexOpen = useExpeditionStore((s) => s.setIndexOpen);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);

  if (mode !== "landing" || indexOpen) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-20 flex flex-col justify-between px-4 pb-6 pt-20 sm:px-8 sm:pb-10 sm:pt-24">
      {/* Upper Hero Title — Centered editorial framing with clear view of the mountain */}
      <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
        <p className="font-mono-exp text-[11px] font-medium tracking-[0.34em] text-alpine-ivory/90 uppercase">
          {PROFILE.name}
        </p>

        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-[0.06em] text-snow-white uppercase sm:text-6xl lg:text-[68px] lg:leading-[1.02]">
          STILL CLIMBING<span className="text-summit-orange">.</span>
        </h1>

        <p className="mt-3 font-display text-xs font-semibold tracking-[0.28em] text-alpine-ivory uppercase sm:text-sm">
          {PROFILE.primaryTagline}
        </p>

        <p className="mt-1.5 font-sans text-sm text-frozen-blue sm:text-base">
          {PROFILE.secondaryTagline}
        </p>
      </div>

      {/* Bottom Route Choices — Left (Professional) & Right (Personal) + Subtle Base Camp */}
      <div className="mx-auto w-full max-w-[1380px]">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-8">
          {/* 01 / PROFESSIONAL — LEFT FACE */}
          <button
            type="button"
            onClick={() => onSelectRoute("professional")}
            onMouseEnter={() => setHoveredFace("professional")}
            onMouseLeave={() => setHoveredFace(null)}
            className={`pointer-events-auto group flex flex-col items-start border-l-2 bg-deep-alpine/65 px-5 py-4 text-left backdrop-blur-sm transition-all duration-300 md:max-w-sm ${
              hoveredFace === "professional"
                ? "border-summit-orange bg-deep-alpine/85"
                : hoveredFace === "personal"
                ? "border-alpine-ivory/20 opacity-65"
                : "border-summit-orange/75 hover:border-summit-orange hover:bg-deep-alpine/82"
            }`}
          >
            <span className="font-mono-exp text-[10px] tracking-[0.24em] text-sunrise-amber uppercase">
              01 / PROFESSIONAL
            </span>
            <span className="mt-1 font-display text-xl font-bold tracking-[0.08em] text-snow-white uppercase sm:text-2xl">
              THE BUILDER
            </span>
            <span className="mt-1 font-sans text-xs text-alpine-ivory/80 sm:text-sm">
              Growth. Strategy. Execution.
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.16em] text-summit-orange uppercase transition-transform duration-300 group-hover:translate-x-1">
              Explore the professional route
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>

          {/* 02 / PERSONAL — RIGHT FACE */}
          <button
            type="button"
            onClick={() => onSelectRoute("personal")}
            onMouseEnter={() => setHoveredFace("personal")}
            onMouseLeave={() => setHoveredFace(null)}
            className={`pointer-events-auto group flex flex-col items-start border-l-2 bg-deep-alpine/65 px-5 py-4 text-left backdrop-blur-sm transition-all duration-300 md:ml-auto md:max-w-sm md:items-end md:border-l-0 md:border-r-2 md:text-right ${
              hoveredFace === "personal"
                ? "border-frozen-blue bg-deep-alpine/85"
                : hoveredFace === "professional"
                ? "border-alpine-ivory/20 opacity-65"
                : "border-frozen-blue/75 hover:border-frozen-blue hover:bg-deep-alpine/82"
            }`}
          >
            <span className="font-mono-exp text-[10px] tracking-[0.24em] text-frozen-blue uppercase">
              02 / PERSONAL
            </span>
            <span className="mt-1 font-display text-xl font-bold tracking-[0.08em] text-snow-white uppercase sm:text-2xl">
              THE EXPLORER
            </span>
            <span className="mt-1 font-sans text-xs text-alpine-ivory/80 sm:text-sm">
              Curiosity. Creativity. Life.
            </span>
            <span className="mt-3 inline-flex items-center gap-2 font-display text-[11px] font-semibold tracking-[0.16em] text-alpine-ivory uppercase transition-transform duration-300 group-hover:translate-x-1 md:group-hover:-translate-x-1">
              Explore the personal route
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
          </button>
        </div>

        {/* Shared Base Camp & Quick Index Footer Strip */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
          <button
            type="button"
            onClick={() => onSelectRoute("basecamp")}
            className="pointer-events-auto inline-flex items-center gap-2 font-mono-exp text-[11px] tracking-[0.18em] text-alpine-ivory/85 uppercase transition-colors hover:text-sunrise-amber"
          >
            <Compass className="h-3.5 w-3.5 text-summit-orange" />
            Shared Base Camp · Foundations
          </button>

          <span className="hidden h-3 w-px bg-alpine-ivory/25 sm:inline-block" aria-hidden="true" />

          <button
            type="button"
            onClick={() => setIndexOpen(true)}
            className="pointer-events-auto inline-flex items-center gap-2 font-mono-exp text-[11px] tracking-[0.18em] text-frozen-blue uppercase transition-colors hover:text-snow-white"
          >
            <List className="h-3.5 w-3.5" />
            30-Second Recruiter Index
          </button>
        </div>
      </div>
    </div>
  );
}
