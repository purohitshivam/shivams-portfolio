"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import { TopNav } from "@/components/layout/TopNav";
import { MountainScene } from "@/components/scene/MountainScene";
import { LandingOverlay } from "@/components/landing/LandingOverlay";
import { RouteExplorerBar } from "@/components/expedition/RouteExplorerBar";
import { ExpeditionJournal } from "@/components/journal/ExpeditionJournal";
import { SummitChapter } from "@/components/summit/SummitChapter";
import { PortfolioIndex } from "@/components/index/PortfolioIndex";
import { CrosshairCursor } from "@/components/ui/CrosshairCursor";
import { useExpeditionStore } from "@/store/expeditionStore";
import {
  getMilestoneById,
  getMilestoneUrl,
  getPersonalBySlug,
  getProfessionalBySlug,
} from "@/content/milestones";
import { PROFILE } from "@/content/profile";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { PERSONAL_MILESTONES } from "@/content/personal";
import type { AnyMilestone } from "@/content/types";

interface MountainExperienceProps {
  initialMilestoneId?: string | null;
  initialMode?: "landing" | "professional" | "personal" | "basecamp" | "summit";
}

export function MountainExperience({
  initialMilestoneId = null,
  initialMode = "landing",
}: MountainExperienceProps) {
  const router = useRouter();

  const indexOpen = useExpeditionStore((s) => s.indexOpen);
  const setIndexOpen = useExpeditionStore((s) => s.setIndexOpen);
  const selectRouteStore = useExpeditionStore((s) => s.selectRoute);
  const selectMilestoneStore = useExpeditionStore((s) => s.selectMilestone);
  const closeJournalStore = useExpeditionStore((s) => s.closeJournal);
  const returnToLandscapeStore = useExpeditionStore((s) => s.returnToLandscape);

  // Sync deep-linked URL props into Zustand store on mount / navigation
  useEffect(() => {
    if (initialMilestoneId) {
      const m = getMilestoneById(initialMilestoneId);
      if (m) {
        // Direct URL access opens chapter immediately without forcing animation gate
        selectMilestoneStore(m.id, { immediate: true });
      }
      return;
    }

    if (initialMode === "summit") {
      selectRouteStore("summit");
    } else if (initialMode === "professional" || initialMode === "personal") {
      selectRouteStore(initialMode);
    } else if (initialMode === "basecamp") {
      selectRouteStore("basecamp");
    } else {
      returnToLandscapeStore();
    }
  }, [initialMilestoneId, initialMode]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keyboard Escape cleanly closes Index -> Journal -> returns to landscape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      const state = useExpeditionStore.getState();
      if (state.indexOpen) {
        setIndexOpen(false);
      } else if (state.journalOpen) {
        closeJournalStore();
      } else if (state.mode !== "landing") {
        returnToLandscapeStore();
        window.history.pushState(null, "", "/");
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [setIndexOpen, closeJournalStore, returnToLandscapeStore]);

  // Sync browser Back / Forward navigation cleanly with 3D state
  useEffect(() => {
    const onPopState = () => {
      const p = window.location.pathname;
      if (p === "/summit") {
        selectRouteStore("summit");
        return;
      }
      if (p.startsWith("/journey/professional/")) {
        const slug = p.replace("/journey/professional/", "");
        const m = getProfessionalBySlug(slug);
        if (m) {
          selectMilestoneStore(m.id, { immediate: true });
          return;
        }
      }
      if (p.startsWith("/journey/personal/")) {
        const slug = p.replace("/journey/personal/", "");
        const m = getPersonalBySlug(slug);
        if (m) {
          selectMilestoneStore(m.id, { immediate: true });
          return;
        }
      }
      returnToLandscapeStore();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [selectRouteStore, selectMilestoneStore, returnToLandscapeStore]);

  const handleSelectRoute = useCallback(
    (route: "professional" | "personal" | "basecamp" | "summit") => {
      selectRouteStore(route);
      if (route === "summit") {
        window.history.pushState(null, "", "/summit");
      } else if (route === "basecamp") {
        window.history.pushState(null, "", "/journey/professional/foundations");
      } else {
        window.history.pushState(null, "", "/");
      }
    },
    [selectRouteStore]
  );

  const handleSelectMilestone = useCallback(
    (milestone: AnyMilestone, options?: { replayFlag?: boolean }) => {
      selectMilestoneStore(milestone.id, options);
      const url = getMilestoneUrl(milestone);
      window.history.pushState(null, "", url);
    },
    [selectMilestoneStore]
  );

  const handleCloseJournal = useCallback(() => {
    closeJournalStore();
    window.history.pushState(null, "", "/");
  }, [closeJournalStore]);

  const handleReturnToLandscape = useCallback(() => {
    returnToLandscapeStore();
    if (window.location.pathname !== "/") {
      router.push("/");
    }
  }, [returnToLandscapeStore, router]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-deep-alpine">
      <TopNav variant="overlay" />

      {/* Full-viewport 3D Alpine Mountain Canvas + Photorealistic Fallback */}
      <main className="relative h-full w-full" aria-label="Still Climbing Interactive Mountain">
        <MountainScene onSelectMilestone={handleSelectMilestone} />

        <LandingOverlay onSelectRoute={handleSelectRoute} />

        <RouteExplorerBar
          onSelectMilestone={handleSelectMilestone}
          onSelectRoute={handleSelectRoute}
          onReturnToLandscape={handleReturnToLandscape}
        />

        <ExpeditionJournal
          onSelectMilestone={handleSelectMilestone}
          onSwitchRoute={handleSelectRoute}
          onClose={handleCloseJournal}
        />

        <SummitChapter onReturnToMountain={handleReturnToLandscape} />

        {indexOpen && (
          <PortfolioIndex
            mode="drawer"
            onClose={() => setIndexOpen(false)}
            onSelectMilestone={handleSelectMilestone}
          />
        )}

        <CrosshairCursor />

        {/* Crawlable Semantic HTML Outline so content is never locked solely inside WebGL */}
        <div className="sr-only">
          <h2>{PROFILE.name} — {PROFILE.siteTitle}</h2>
          <p>{PROFILE.positioningQuote}</p>
          <p>{PROFILE.summary}</p>
          <h3>Professional Route — The Builder</h3>
          <ul>
            {PROFESSIONAL_MILESTONES.map((m) => (
              <li key={m.id}>
                {m.campNumber} — {m.chapterTitle} ({m.organization}, {m.role}, {m.period}): {m.summary}
              </li>
            ))}
          </ul>
          <h3>Personal Route — The Explorer</h3>
          <ul>
            {PERSONAL_MILESTONES.map((m) => (
              <li key={m.id}>
                {m.campNumber} — {m.chapterTitle} ({m.theme}): {m.overview}
              </li>
            ))}
          </ul>
        </div>
      </main>
    </div>
  );
}
