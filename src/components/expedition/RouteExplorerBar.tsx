"use client";

import { FastForward, Flag, Mountain, RotateCcw, Sparkles } from "lucide-react";
import {
  BASE_CAMP,
  getMilestoneById,
} from "@/content/milestones";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { PERSONAL_MILESTONES } from "@/content/personal";
import { useExpeditionStore } from "@/store/expeditionStore";
import type { AnyMilestone } from "@/content/types";

interface RouteExplorerBarProps {
  onSelectMilestone: (milestone: AnyMilestone) => void;
  onSelectRoute: (route: "professional" | "personal" | "summit") => void;
  onReturnToLandscape: () => void;
}

export function RouteExplorerBar({
  onSelectMilestone,
  onSelectRoute,
  onReturnToLandscape,
}: RouteExplorerBarProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const activeMilestoneId = useExpeditionStore((s) => s.activeMilestoneId);
  const animState = useExpeditionStore((s) => s.animState);
  const plantedFlags = useExpeditionStore((s) => s.plantedFlags);
  const journalOpen = useExpeditionStore((s) => s.journalOpen);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);
  const skipAnimation = useExpeditionStore((s) => s.skipAnimation);
  const resetExpeditionProgress = useExpeditionStore(
    (s) => s.resetExpeditionProgress
  );

  if (mode === "landing" || mode === "summit" || indexOpen) return null;

  const isPro = mode === "professional" || mode === "basecamp";
  const camps: AnyMilestone[] = isPro
    ? PROFESSIONAL_MILESTONES
    : [BASE_CAMP, ...PERSONAL_MILESTONES];

  const isAnimating = animState !== "IDLE" && animState !== "OPEN_JOURNAL";
  const activeMilestone = activeMilestoneId
    ? getMilestoneById(activeMilestoneId)
    : null;
  const plantedCount = Object.values(plantedFlags).filter(Boolean).length;

  const animStatusLabel = () => {
    if (!activeMilestone) return "Climbing...";
    if (
      animState === "PREPARE_FLAG" ||
      animState === "PLANT_FLAG" ||
      animState === "UNFURL_FLAG"
    ) {
      return `Planting expedition flag · ${
        activeMilestone.route === "personal"
          ? activeMilestone.chapterTitle
          : activeMilestone.organization
      }`;
    }
    return `Ascending to ${activeMilestone.campNumber} · ${activeMilestone.chapterTitle}`;
  };

  return (
    <>
      {/* Top Route Switch Tabs (Clean on Mobile, Tablet & Desktop) */}
      <div
        className={`pointer-events-none fixed inset-x-0 top-16 z-20 px-4 pt-2 sm:px-8 transition-opacity duration-300 ${
          journalOpen ? "opacity-0 md:opacity-100" : "opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-2">
          <div className="pointer-events-auto inline-flex items-center gap-1 rounded-sm border border-alpine-ivory/20 bg-deep-alpine/80 p-1 backdrop-blur-md">
            <button
              type="button"
              onClick={() => onSelectRoute("professional")}
              className={`rounded-sm px-3 py-1.5 font-display text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                isPro
                  ? "bg-summit-orange text-snow-white"
                  : "text-alpine-ivory/80 hover:text-snow-white"
              }`}
            >
              01 · Professional
            </button>
            <button
              type="button"
              onClick={() => onSelectRoute("personal")}
              className={`rounded-sm px-3 py-1.5 font-display text-[10px] font-semibold tracking-[0.16em] uppercase transition-colors ${
                mode === "personal"
                  ? "bg-frozen-blue text-deep-alpine"
                  : "text-alpine-ivory/80 hover:text-snow-white"
              }`}
            >
              02 · Personal
            </button>
            <button
              type="button"
              onClick={() => onSelectRoute("summit")}
              className="inline-flex items-center gap-1 rounded-sm px-3 py-1.5 font-display text-[10px] font-semibold tracking-[0.16em] text-sunrise-amber uppercase transition-colors hover:bg-alpine-ivory/10"
            >
              <Sparkles className="h-3 w-3" />
              Summit
            </button>
          </div>

          <div className="pointer-events-auto flex items-center gap-2">
            {plantedCount > 0 && (
              <button
                type="button"
                onClick={resetExpeditionProgress}
                title="Reset planted flags"
                className="inline-flex items-center gap-1.5 rounded-sm border border-alpine-ivory/20 bg-deep-alpine/75 px-2.5 py-1.5 font-mono-exp text-[10px] tracking-[0.14em] text-frozen-blue uppercase backdrop-blur-md transition-colors hover:border-alpine-ivory/40 hover:text-snow-white"
              >
                <RotateCcw className="h-3 w-3" />
                <span className="hidden sm:inline">Reset Flags ({plantedCount})</span>
              </button>
            )}

            <button
              type="button"
              onClick={onReturnToLandscape}
              className="inline-flex items-center gap-1.5 rounded-sm border border-alpine-ivory/20 bg-deep-alpine/75 px-3 py-1.5 font-mono-exp text-[10px] tracking-[0.14em] text-alpine-ivory uppercase backdrop-blur-md transition-colors hover:border-summit-orange hover:text-snow-white"
            >
              <Mountain className="h-3.5 w-3.5 text-summit-orange" />
              <span>Landscape</span>
            </button>
          </div>
        </div>
      </div>

      {/* Active Climb / Flag-Planting Status & Visible Skip Animation Button */}
      {isAnimating && (
        <div className="fixed bottom-24 left-1/2 z-30 flex -translate-x-1/2 items-center gap-4 rounded-sm border border-alpine-ivory/25 bg-deep-alpine/92 px-4 py-2.5 text-snow-white shadow-editorial backdrop-blur-md sm:bottom-28">
          <div className="flex items-center gap-2.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-summit-orange" />
            <span className="font-mono-exp text-[11px] tracking-[0.12em] uppercase">
              {animStatusLabel()}
            </span>
          </div>
          <button
            type="button"
            onClick={skipAnimation}
            className="inline-flex items-center gap-1.5 rounded-sm border border-summit-orange/70 bg-summit-orange/15 px-3 py-1 font-display text-[10px] font-semibold tracking-[0.16em] text-sunrise-amber uppercase transition-colors hover:bg-summit-orange hover:text-snow-white"
          >
            <FastForward className="h-3 w-3" />
            Skip Animation
          </button>
        </div>
      )}

      {/* Bottom Camp Selector Rail (Accessible direct selection on Desktop & Mobile without forcing sequential unlock) */}
      {!journalOpen && (
        <div className="pointer-events-none fixed inset-x-0 bottom-4 z-20 px-4 sm:bottom-6 sm:px-8">
          <div className="pointer-events-auto mx-auto flex max-w-[1280px] items-center gap-2 overflow-x-auto rounded-sm border border-alpine-ivory/15 bg-deep-alpine/82 p-2 backdrop-blur-md">
            {camps.map((camp) => {
              const isSelected = activeMilestoneId === camp.id;
              const isPlanted = Boolean(plantedFlags[camp.id]);
              return (
                <button
                  key={camp.id}
                  type="button"
                  onClick={() => onSelectMilestone(camp)}
                  className={`flex shrink-0 items-center gap-2 rounded-sm border px-3 py-2 text-left transition-all ${
                    isSelected
                      ? isPro
                        ? "border-summit-orange bg-summit-orange text-snow-white"
                        : "border-frozen-blue bg-frozen-blue text-deep-alpine"
                      : "border-alpine-ivory/10 bg-midnight-alpine/60 text-alpine-ivory hover:border-alpine-ivory/35 hover:bg-midnight-alpine"
                  }`}
                >
                  <span className="font-mono-exp text-[10px] opacity-80">
                    {camp.campNumber
                      .replace("BASE CAMP ", "00")
                      .replace("CAMP ", "")
                      .replace("EXPLORER ", "P")}
                  </span>
                  <span className="font-display text-[11px] font-semibold tracking-[0.1em] uppercase">
                    {camp.route === "personal"
                      ? camp.chapterTitle
                      : camp.organization}
                  </span>
                  {isPlanted && (
                    <Flag
                      className={`h-3 w-3 ${
                        isSelected ? "text-current" : "text-sunrise-amber"
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </>
  );
}
