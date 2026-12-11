"use client";

import { useMemo } from "react";
import { Html } from "@react-three/drei";
import { ALL_MILESTONES } from "@/content/milestones";
import { getMountainHeight } from "./terrainMath";
import { useExpeditionStore } from "@/store/expeditionStore";
import type { AnyMilestone } from "@/content/types";

interface MilestoneHotspotsProps {
  onSelectMilestone: (milestone: AnyMilestone) => void;
}

export function MilestoneHotspots({ onSelectMilestone }: MilestoneHotspotsProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const activeMilestoneId = useExpeditionStore((s) => s.activeMilestoneId);
  const plantedFlags = useExpeditionStore((s) => s.plantedFlags);
  const setHoveredMilestoneId = useExpeditionStore((s) => s.setHoveredMilestoneId);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);
  const animState = useExpeditionStore((s) => s.animState);

  const positioned = useMemo(
    () =>
      ALL_MILESTONES.map((m) => ({
        milestone: m,
        pos: [
          m.coords.x,
          getMountainHeight(m.coords.x, m.coords.z) + 0.45,
          m.coords.z,
        ] as [number, number, number],
      })),
    []
  );

  // Per brief: landing page remains clean and uncluttered — reveal hotspots once exploring a route
  if (mode === "landing" || mode === "summit" || indexOpen) return null;

  const isClimbing =
    animState !== "IDLE" && animState !== "OPEN_JOURNAL";

  return (
    <group>
      {positioned.map(({ milestone, pos }) => {
        const isBase = milestone.route === "basecamp";
        const matchesRoute =
          isBase ||
          (mode === "professional" && milestone.route === "professional") ||
          (mode === "personal" && milestone.route === "personal") ||
          (mode === "basecamp" && isBase);

        if (!matchesRoute) return null;

        const isActive = activeMilestoneId === milestone.id;
        const isPlanted = Boolean(plantedFlags[milestone.id]);
        const isPro = milestone.route !== "personal";
        const shortNum = milestone.campNumber
          .replace("BASE CAMP ", "00")
          .replace("CAMP ", "")
          .replace("EXPLORER ", "P");

        return (
          <group key={milestone.id} position={pos}>
            <Html center distanceFactor={20} zIndexRange={[15, 0]}>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectMilestone(milestone);
                }}
                onMouseEnter={() => setHoveredMilestoneId(milestone.id)}
                onMouseLeave={() => setHoveredMilestoneId(null)}
                aria-label={`${milestone.campNumber}: ${milestone.chapterTitle}`}
                className={`group flex items-center gap-2 transition-opacity duration-300 focus-visible:outline-none ${
                  isClimbing && !isActive ? "opacity-55 hover:opacity-100" : "opacity-100"
                }`}
              >
                {/* Minimal numbered cartographic circle */}
                <span
                  className={`flex h-7 w-7 items-center justify-center rounded-full border font-mono-exp text-[10px] font-medium transition-all duration-300 ${
                    isActive
                      ? isPro
                        ? "scale-110 border-summit-orange bg-summit-orange text-snow-white shadow-lg"
                        : "scale-110 border-frozen-blue bg-frozen-blue text-deep-alpine shadow-lg"
                      : isPlanted
                      ? isPro
                        ? "border-sunrise-amber/80 bg-deep-alpine/90 text-sunrise-amber group-hover:border-summit-orange group-hover:bg-summit-orange group-hover:text-snow-white"
                        : "border-frozen-blue/80 bg-deep-alpine/90 text-alpine-ivory group-hover:bg-frozen-blue group-hover:text-deep-alpine"
                      : "border-alpine-ivory/75 bg-deep-alpine/75 text-alpine-ivory backdrop-blur-sm group-hover:scale-110 group-hover:border-summit-orange"
                  }`}
                >
                  {shortNum}
                </span>

                {/* Compact editorial label */}
                <span
                  className={`hidden sm:flex flex-col items-start whitespace-nowrap rounded-sm border px-2 py-0.5 text-left backdrop-blur-sm transition-all duration-200 ${
                    isActive
                      ? "border-alpine-ivory/40 bg-deep-alpine/95 text-snow-white"
                      : "border-alpine-ivory/15 bg-deep-alpine/75 text-alpine-ivory/90 group-hover:border-alpine-ivory/40 group-hover:bg-deep-alpine/92"
                  }`}
                >
                  <span className="font-display text-[10px] font-semibold uppercase tracking-[0.12em]">
                    {milestone.route === "personal"
                      ? milestone.chapterTitle
                      : milestone.organization}
                  </span>
                  <span className="font-mono-exp text-[9px] text-frozen-blue">
                    {milestone.route === "personal"
                      ? milestone.theme
                      : milestone.chapterTitle}
                  </span>
                </span>
              </button>
            </Html>
          </group>
        );
      })}
    </group>
  );
}
