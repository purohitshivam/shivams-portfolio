"use client";

import Image from "next/image";
import { Flag } from "lucide-react";
import { ALL_MILESTONES } from "@/content/milestones";
import { useExpeditionStore } from "@/store/expeditionStore";
import type { AnyMilestone } from "@/content/types";

interface MountainFallbackProps {
  onSelectMilestone: (milestone: AnyMilestone) => void;
  reason?: "webgl-unavailable" | "lite-mode";
}

// Hand-aligned 2D percentage coordinates over /images/mountain-fallback.jpg
const FALLBACK_COORDS: Record<string, { left: string; top: string }> = {
  foundations: { left: "50%", top: "79%" },
  frontrow: { left: "34%", top: "68%" },
  "furlenco-category": { left: "26%", top: "57%" },
  "furlenco-growth": { left: "32%", top: "46%" },
  yocket: { left: "37%", top: "36%" },
  rapido: { left: "41%", top: "28%" },
  "masters-union": { left: "45%", top: "21%" },
  athlete: { left: "66%", top: "69%" },
  fan: { left: "73%", top: "59%" },
  storyteller: { left: "67%", top: "49%" },
  creator: { left: "72%", top: "40%" },
  observer: { left: "62%", top: "35%" },
  adventurer: { left: "64%", top: "27%" },
  experimenter: { left: "56%", top: "22%" },
};

/**
 * High-resolution photorealistic fallback experience when WebGL is unavailable or Lite Mode is toggled.
 * Preserves full route selection, milestone discovery, planted flags, and journal access.
 */
export function MountainFallback({
  onSelectMilestone,
  reason = "webgl-unavailable",
}: MountainFallbackProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const activeMilestoneId = useExpeditionStore((s) => s.activeMilestoneId);
  const plantedFlags = useExpeditionStore((s) => s.plantedFlags);
  const selectRoute = useExpeditionStore((s) => s.selectRoute);
  const setForceFallback = useExpeditionStore((s) => s.setForceFallback);
  const webglSupported = useExpeditionStore((s) => s.webglSupported);

  return (
    <div className="relative h-full w-full overflow-hidden bg-deep-alpine">
      <Image
        src="/images/mountain-fallback.jpg"
        alt="Monumental alpine peak at sunrise — Still Climbing by Shivam Purohit"
        fill
        priority
        className={`object-cover object-center transition-transform duration-700 ${
          mode === "professional"
            ? "scale-110 -translate-x-[4%]"
            : mode === "personal"
            ? "scale-110 translate-x-[4%]"
            : mode === "summit"
            ? "scale-125 translate-y-[8%]"
            : "scale-100"
        }`}
      />

      {/* Atmospheric cinematic vignette */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(16,26,34,0.52) 0%, rgba(16,26,34,0.14) 42%, rgba(16,26,34,0.72) 100%)",
        }}
      />

      {/* Interactive milestone pins when exploring a route */}
      {mode !== "landing" && mode !== "summit" && (
        <div className="absolute inset-0 z-10">
          {ALL_MILESTONES.map((m) => {
            const isBase = m.route === "basecamp";
            const show =
              isBase ||
              (mode === "professional" && m.route === "professional") ||
              (mode === "personal" && m.route === "personal") ||
              (mode === "basecamp" && isBase);
            if (!show) return null;

            const coords = FALLBACK_COORDS[m.id] ?? { left: "50%", top: "50%" };
            const isActive = activeMilestoneId === m.id;
            const isPlanted = Boolean(plantedFlags[m.id]);

            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMilestone(m)}
                style={{ left: coords.left, top: coords.top }}
                aria-label={`${m.campNumber}: ${m.chapterTitle}`}
                className="group absolute -translate-x-1/2 -translate-y-1/2 flex items-center gap-2 focus-visible:outline-none"
              >
                <span
                  className={`flex h-8 w-8 items-center justify-center rounded-full border font-mono-exp text-[10px] transition-all ${
                    isActive
                      ? "scale-110 border-summit-orange bg-summit-orange text-snow-white"
                      : isPlanted
                      ? "border-sunrise-amber bg-deep-alpine/90 text-sunrise-amber"
                      : "border-alpine-ivory/80 bg-deep-alpine/75 text-alpine-ivory group-hover:border-summit-orange"
                  }`}
                >
                  {isPlanted ? <Flag className="h-3.5 w-3.5" /> : m.campNumber.slice(-2)}
                </span>
                <span className="hidden sm:inline-block rounded-sm border border-alpine-ivory/20 bg-deep-alpine/85 px-2 py-0.5 font-display text-[10px] font-semibold uppercase tracking-[0.12em] text-snow-white">
                  {m.route === "personal" ? m.chapterTitle : m.organization}
                </span>
              </button>
            );
          })}

          {/* Unexplored Summit hotspot */}
          <button
            type="button"
            onClick={() => selectRoute("summit")}
            style={{ left: "50%", top: "13%" }}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-sm border border-alpine-ivory/30 bg-deep-alpine/85 px-3 py-1 font-mono-exp text-[10px] tracking-[0.2em] text-sunrise-amber uppercase hover:border-sunrise-amber"
          >
            THE NEXT FRONTIER
          </button>
        </div>
      )}

      {/* Subtle status pill if running in fallback mode */}
      <div className="absolute bottom-4 left-4 z-20 flex items-center gap-2 rounded-sm border border-alpine-ivory/20 bg-deep-alpine/80 px-3 py-1.5 font-mono-exp text-[10px] uppercase tracking-[0.14em] text-frozen-blue backdrop-blur-sm">
        <span>
          {reason === "webgl-unavailable"
            ? "Visual Mode · Photorealistic Alpine Fallback"
            : "Lite Mode Active"}
        </span>
        {webglSupported && (
          <button
            type="button"
            onClick={() => setForceFallback(false)}
            className="ml-1 text-sunrise-amber underline underline-offset-2 hover:text-snow-white"
          >
            Enable 3D
          </button>
        )}
      </div>
    </div>
  );
}
