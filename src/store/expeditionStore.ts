"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { getMilestoneById } from "@/content/milestones";

export type ExperienceMode =
  | "landing"
  | "basecamp"
  | "professional"
  | "personal"
  | "summit";

export type ClimbingAnimState =
  | "IDLE"
  | "SELECT_MILESTONE"
  | "TURN_TOWARDS_ROUTE"
  | "WALK_OR_CLIMB"
  | "APPROACH_CAMP"
  | "ARRIVE"
  | "PREPARE_FLAG"
  | "PLANT_FLAG"
  | "UNFURL_FLAG"
  | "REST"
  | "OPEN_JOURNAL";

export interface ExpeditionState {
  mode: ExperienceMode;
  hoveredFace: "professional" | "personal" | null;
  hoveredMilestoneId: string | null;
  activeMilestoneId: string | null;
  currentCampId: string; // Where the mountaineer currently stands
  targetCampId: string | null;
  animState: ClimbingAnimState;
  animGeneration: number; // Increments on every selection/cancellation to prevent stale callbacks
  skipSignal: number;
  replayFlagForId: string | null;
  plantedFlags: Record<string, boolean>;
  journalOpen: boolean;
  indexOpen: boolean;
  reducedMotion: boolean;
  forceFallback: boolean;
  webglSupported: boolean;
  sceneReady: boolean;

  // Actions
  setHoveredFace: (face: "professional" | "personal" | null) => void;
  setHoveredMilestoneId: (id: string | null) => void;
  selectRoute: (route: "professional" | "personal" | "basecamp" | "summit") => void;
  selectMilestone: (
    milestoneId: string,
    options?: { immediate?: boolean; replayFlag?: boolean }
  ) => void;
  setAnimState: (state: ClimbingAnimState) => void;
  completeClimbArrival: (milestoneId: string) => void;
  markFlagPlanted: (milestoneId: string) => void;
  finishSequenceAndOpenJournal: (milestoneId: string) => void;
  skipAnimation: () => void;
  closeJournal: () => void;
  returnToLandscape: () => void;
  setIndexOpen: (open: boolean) => void;
  setReducedMotion: (reduced: boolean) => void;
  setForceFallback: (fallback: boolean) => void;
  setWebglSupported: (supported: boolean) => void;
  setSceneReady: (ready: boolean) => void;
  resetExpeditionProgress: () => void;
}

export const useExpeditionStore = create<ExpeditionState>()(
  persist(
    (set, get) => ({
      mode: "landing",
      hoveredFace: null,
      hoveredMilestoneId: null,
      activeMilestoneId: null,
      currentCampId: "foundations",
      targetCampId: null,
      animState: "IDLE",
      animGeneration: 0,
      skipSignal: 0,
      replayFlagForId: null,
      plantedFlags: {},
      journalOpen: false,
      indexOpen: false,
      reducedMotion: false,
      forceFallback: false,
      webglSupported: true,
      sceneReady: false,

      setHoveredFace: (face) => set({ hoveredFace: face }),
      setHoveredMilestoneId: (id) => set({ hoveredMilestoneId: id }),

      selectRoute: (route) => {
        const nextGen = get().animGeneration + 1;
        if (route === "basecamp") {
          set({
            mode: "basecamp",
            activeMilestoneId: "foundations",
            targetCampId: null,
            currentCampId: "foundations",
            animState: "IDLE",
            animGeneration: nextGen,
            journalOpen: true,
            hoveredFace: null,
          });
          return;
        }
        if (route === "summit") {
          set({
            mode: "summit",
            activeMilestoneId: null,
            targetCampId: null,
            animState: "IDLE",
            animGeneration: nextGen,
            journalOpen: false,
            hoveredFace: null,
          });
          return;
        }
        set({
          mode: route,
          activeMilestoneId: null,
          targetCampId: null,
          animState: "IDLE",
          animGeneration: nextGen,
          journalOpen: false,
          hoveredFace: null,
        });
      },

      selectMilestone: (milestoneId, options) => {
        const milestone = getMilestoneById(milestoneId);
        if (!milestone) return;

        const state = get();
        const nextGen = state.animGeneration + 1;
        const targetMode: ExperienceMode =
          milestone.route === "basecamp" ? "basecamp" : milestone.route;
        const alreadyPlanted = Boolean(state.plantedFlags[milestoneId]);
        const shouldReplay = Boolean(options?.replayFlag);
        const immediate =
          Boolean(options?.immediate) ||
          state.reducedMotion ||
          state.forceFallback ||
          !state.webglSupported;

        // If already visited and not replaying, or immediate/reduced-motion mode: open immediately
        if (immediate || (alreadyPlanted && !shouldReplay && state.currentCampId === milestoneId)) {
          set({
            mode: targetMode,
            activeMilestoneId: milestoneId,
            currentCampId: milestoneId,
            targetCampId: null,
            animState: "IDLE",
            animGeneration: nextGen,
            replayFlagForId: null,
            plantedFlags: { ...state.plantedFlags, [milestoneId]: true },
            journalOpen: true,
            hoveredFace: null,
          });
          return;
        }

        // Revisiting a previously planted camp from another camp: open journal immediately while moving character smoothly
        if (alreadyPlanted && !shouldReplay) {
          set({
            mode: targetMode,
            activeMilestoneId: milestoneId,
            targetCampId: milestoneId,
            animState: "WALK_OR_CLIMB",
            animGeneration: nextGen,
            replayFlagForId: null,
            journalOpen: true,
            hoveredFace: null,
          });
          return;
        }

        // First-time visit or explicit replay: run full climb + flag-planting ceremony
        set({
          mode: targetMode,
          activeMilestoneId: milestoneId,
          targetCampId: milestoneId,
          animState: "SELECT_MILESTONE",
          animGeneration: nextGen,
          replayFlagForId: shouldReplay ? milestoneId : null,
          journalOpen: false,
          hoveredFace: null,
        });
      },

      setAnimState: (animState) => set({ animState }),

      completeClimbArrival: (milestoneId) => {
        set({
          currentCampId: milestoneId,
          animState: "ARRIVE",
        });
      },

      markFlagPlanted: (milestoneId) => {
        set((state) => ({
          plantedFlags: { ...state.plantedFlags, [milestoneId]: true },
        }));
      },

      finishSequenceAndOpenJournal: (milestoneId) => {
        set((state) => ({
          currentCampId: milestoneId,
          activeMilestoneId: milestoneId,
          targetCampId: null,
          animState: "IDLE",
          replayFlagForId: null,
          plantedFlags: { ...state.plantedFlags, [milestoneId]: true },
          journalOpen: true,
        }));
      },

      skipAnimation: () => {
        const state = get();
        const target = state.targetCampId || state.activeMilestoneId;
        if (!target) return;
        set({
          currentCampId: target,
          activeMilestoneId: target,
          targetCampId: null,
          animState: "IDLE",
          animGeneration: state.animGeneration + 1,
          skipSignal: state.skipSignal + 1,
          replayFlagForId: null,
          plantedFlags: { ...state.plantedFlags, [target]: true },
          journalOpen: true,
        });
      },

      closeJournal: () => {
        const state = get();
        const nextMode =
          state.mode === "basecamp" ? "landing" : state.mode;
        set({
          journalOpen: false,
          activeMilestoneId: null,
          targetCampId: null,
          animState: "IDLE",
          mode: nextMode,
        });
      },

      returnToLandscape: () => {
        set((state) => ({
          mode: "landing",
          activeMilestoneId: null,
          targetCampId: null,
          hoveredFace: null,
          hoveredMilestoneId: null,
          animState: "IDLE",
          animGeneration: state.animGeneration + 1,
          journalOpen: false,
          indexOpen: false,
        }));
      },

      setIndexOpen: (indexOpen) => set({ indexOpen }),
      setReducedMotion: (reducedMotion) => set({ reducedMotion }),
      setForceFallback: (forceFallback) => set({ forceFallback }),
      setWebglSupported: (webglSupported) => set({ webglSupported }),
      setSceneReady: (sceneReady) => set({ sceneReady }),

      resetExpeditionProgress: () => {
        set((state) => ({
          plantedFlags: {},
          currentCampId: "foundations",
          activeMilestoneId: null,
          targetCampId: null,
          animState: "IDLE",
          animGeneration: state.animGeneration + 1,
          journalOpen: false,
          mode: "landing",
        }));
      },
    }),
    {
      name: "still-climbing-expedition-v1",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        plantedFlags: state.plantedFlags,
      }),
    }
  )
);
