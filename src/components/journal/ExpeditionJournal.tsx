"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  ExternalLink,
  FileText,
  Flag,
  Mountain,
  Play,
  RotateCw,
  X,
} from "lucide-react";
import {
  getAdjacentMilestones,
  getMilestoneById,
} from "@/content/milestones";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { PERSONAL_MILESTONES } from "@/content/personal";
import type {
  AnyMilestone,
  MediaSlotItem,
  PersonalMilestone,
  ProfessionalMilestone,
} from "@/content/types";
import { useExpeditionStore } from "@/store/expeditionStore";

interface ExpeditionJournalProps {
  onSelectMilestone: (
    milestone: AnyMilestone,
    options?: { replayFlag?: boolean }
  ) => void;
  onSwitchRoute: (route: "professional" | "personal" | "summit") => void;
  onClose: () => void;
}

/**
 * Miniature geographical mountain locator showing which face & camp is currently active.
 * Intentionally avoids arbitrary life/career completion percentages.
 */
function MiniMountainLocator({ milestone }: { milestone: AnyMilestone }) {
  const isPro = milestone.route !== "personal";
  const list = isPro ? PROFESSIONAL_MILESTONES : PERSONAL_MILESTONES;
  const idx = list.findIndex((m) => m.id === milestone.id);
  const ratio = list.length > 1 ? Math.max(0, idx) / (list.length - 1) : 0;

  const dotX =
    milestone.route === "basecamp"
      ? 48
      : isPro
      ? 46 - (1 - ratio) * 26 - ratio * 6
      : 50 + (1 - ratio) * 26 + ratio * 6;
  const dotY = milestone.route === "basecamp" ? 44 : 42 - ratio * 28;

  return (
    <div className="flex items-center gap-3 rounded-sm border border-midnight-alpine/12 bg-alpine-ivory/50 px-3 py-1.5">
      <svg
        width="96"
        height="48"
        viewBox="0 0 96 48"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M8 46 L48 8 L88 46"
          stroke="#566A75"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M48 8 L44 24 L48 46"
          stroke="#9CAFB8"
          strokeWidth="0.9"
          strokeDasharray="2 2"
        />
        {/* Summit cloud band */}
        <path
          d="M38 11 C43 8, 53 8, 58 11"
          stroke="#9CAFB8"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle
          cx={dotX}
          cy={dotY}
          r="3.8"
          fill={isPro ? "#FF7628" : "#566A75"}
          stroke="#F8F7F4"
          strokeWidth="1.5"
        />
      </svg>
      <div className="leading-tight">
        <p className="font-mono-exp text-[9px] tracking-[0.18em] text-glacier-slate uppercase">
          {milestone.elevationLabel}
        </p>
        <p className="mt-0.5 font-display text-[11px] font-bold text-midnight-alpine uppercase">
          {milestone.campNumber}
        </p>
      </div>
    </div>
  );
}

function ProfessionalChapterBody({
  milestone,
}: {
  milestone: ProfessionalMilestone;
}) {
  return (
    <div className="space-y-8">
      {/* Header Metadata */}
      <header className="border-b border-midnight-alpine/12 pb-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-summit-orange uppercase">
            {milestone.campNumber}
          </span>
          <span className="text-glacier-slate/50">·</span>
          <span className="font-mono-exp text-[11px] tracking-[0.16em] text-glacier-slate uppercase">
            {milestone.period}
          </span>
          {milestone.isCurrentChapter && (
            <span className="ml-auto rounded-sm bg-summit-orange/15 px-2.5 py-0.5 font-mono-exp text-[10px] font-medium tracking-[0.18em] text-summit-orange uppercase">
              CURRENT CHAPTER
            </span>
          )}
        </div>

        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[0.02em] text-midnight-alpine uppercase sm:text-3xl">
          {milestone.chapterTitle}
        </h2>

        <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-sm font-bold text-midnight-alpine">
            {milestone.organization}
            {milestone.businessUnit ? ` · ${milestone.businessUnit}` : ""}
          </span>
          <span className="font-sans text-sm text-glacier-slate">
            {milestone.role} — {milestone.location}
          </span>
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {milestone.focusAreas.map((tag) => (
            <span
              key={tag}
              className="rounded-sm border border-midnight-alpine/12 bg-alpine-ivory/60 px-2.5 py-1 font-mono-exp text-[10px] tracking-[0.08em] text-midnight-alpine"
            >
              {tag}
            </span>
          ))}
        </div>
      </header>

      {/* 01 — The Context */}
      <section>
        <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
          01 — The Context
        </h3>
        <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-midnight-alpine/90">
          {milestone.context}
        </p>
      </section>

      {/* 02 — The Challenge */}
      <section>
        <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
          02 — The Challenge
        </h3>
        <p className="mt-2.5 font-sans text-[15px] leading-relaxed text-midnight-alpine/90">
          {milestone.challenge}
        </p>
      </section>

      {/* 03 — My Approach */}
      <section>
        <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
          03 — My Approach
        </h3>
        <ul className="mt-3 space-y-2.5">
          {milestone.approach.map((item, idx) => (
            <li
              key={idx}
              className="flex gap-3 font-sans text-[14.5px] leading-relaxed text-midnight-alpine/90"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-summit-orange" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 04 — My Contribution */}
      <section className="rounded-sm border border-midnight-alpine/10 bg-alpine-ivory/45 p-5">
        <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-midnight-alpine uppercase">
          04 — My Contribution
        </h3>
        <ul className="mt-3 space-y-2">
          {milestone.contribution.map((item, idx) => (
            <li
              key={idx}
              className="flex gap-3 font-sans text-[14.5px] leading-relaxed text-midnight-alpine/90"
            >
              <span className="font-mono-exp text-xs text-summit-orange">→</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* 05 — The Impact (Truthful Metrics + Before/After Infographics) */}
      <section>
        <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
          05 — The Impact
        </h3>

        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {milestone.metrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-midnight-alpine/12 bg-white p-4 shadow-card"
            >
              <p className="font-sans text-2xl font-extrabold tracking-tight text-midnight-alpine sm:text-3xl">
                {m.value}
              </p>
              <p className="mt-1 font-display text-xs font-bold tracking-[0.06em] text-midnight-alpine uppercase">
                {m.label}
              </p>
              {m.detail && (
                <p className="mt-1 font-sans text-xs leading-relaxed text-glacier-slate">
                  {m.detail}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Verified Before-and-After Infographics (zero fabricated intermediate data points) */}
        {milestone.comparisons && milestone.comparisons.length > 0 && (
          <div className="mt-5 space-y-4 rounded-sm border border-midnight-alpine/12 bg-white p-5">
            <p className="font-mono-exp text-[10px] tracking-[0.18em] text-glacier-slate uppercase">
              Verified Before & After Outcomes
            </p>
            {milestone.comparisons.map((comp, idx) => {
              const maxVal = Math.max(comp.beforeValue, comp.afterValue, 1);
              const beforePct = Math.max(8, (comp.beforeValue / maxVal) * 100);
              const afterPct = Math.max(8, (comp.afterValue / maxVal) * 100);
              const fmt = (v: number) =>
                comp.unit === "₹"
                  ? `₹${v.toLocaleString("en-IN")}`
                  : comp.unit === "%"
                  ? `${v}%`
                  : `${v.toLocaleString("en-IN")} ${comp.unit || ""}`.trim();

              return (
                <div key={idx} className="space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-display text-xs font-bold text-midnight-alpine uppercase">
                      {comp.label}
                    </span>
                    <span className="font-mono-exp text-[11px] font-medium text-summit-orange">
                      {comp.deltaText}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-3">
                      <span className="w-24 shrink-0 font-mono-exp text-[10px] text-glacier-slate">
                        {comp.beforeLabel}
                      </span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-sm bg-alpine-ivory">
                        <div
                          className="h-full bg-glacier-slate/65"
                          style={{ width: `${beforePct}%` }}
                        />
                      </div>
                      <span className="w-20 shrink-0 text-right font-mono-exp text-[11px] text-glacier-slate">
                        {fmt(comp.beforeValue)}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="w-24 shrink-0 font-mono-exp text-[10px] font-medium text-midnight-alpine">
                        {comp.afterLabel}
                      </span>
                      <div className="h-2.5 flex-1 overflow-hidden rounded-sm bg-alpine-ivory">
                        <div
                          className="h-full bg-summit-orange"
                          style={{ width: `${afterPct}%` }}
                        />
                      </div>
                      <span className="w-20 shrink-0 text-right font-mono-exp text-[11px] font-semibold text-midnight-alpine">
                        {fmt(comp.afterValue)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Structured Future Spaces for Current Chapter (Masters' Union) */}
      {milestone.editableSpaces && milestone.editableSpaces.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            In-Progress Chapter Log
          </h3>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            {milestone.editableSpaces.map((slot, idx) => (
              <div
                key={idx}
                className="rounded-sm border border-dashed border-glacier-slate/35 bg-alpine-ivory/35 p-4"
              >
                <p className="font-display text-xs font-bold text-midnight-alpine uppercase">
                  {slot.title}
                </p>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-glacier-slate">
                  {slot.description}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 06 — Field Notes */}
      <section className="border-l-2 border-summit-orange bg-white py-3.5 pl-4 pr-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            06 — Field Notes
          </h3>
          {milestone.fieldNote.isDraft && (
            <span className="rounded-sm bg-alpine-ivory px-2 py-0.5 font-mono-exp text-[9px] tracking-[0.14em] text-glacier-slate uppercase">
              Editable Draft
            </span>
          )}
        </div>
        <p className="mt-2 font-sans text-[14.5px] italic leading-relaxed text-midnight-alpine/90">
          “{milestone.fieldNote.text}”
        </p>
      </section>
    </div>
  );
}

function PersonalChapterBody({
  milestone,
  onOpenLightbox,
}: {
  milestone: PersonalMilestone;
  onOpenLightbox: (photo: MediaSlotItem) => void;
}) {
  return (
    <div className="space-y-8">
      <header className="border-b border-midnight-alpine/12 pb-6">
        <div className="flex items-center gap-2">
          <span className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            {milestone.campNumber}
          </span>
          <span className="text-glacier-slate/50">·</span>
          <span className="font-mono-exp text-[11px] tracking-[0.16em] text-glacier-slate uppercase">
            {milestone.theme}
          </span>
        </div>

        <h2 className="mt-2 font-display text-2xl font-extrabold tracking-[0.02em] text-midnight-alpine uppercase sm:text-3xl">
          {milestone.chapterTitle}
        </h2>

        <p className="mt-2 font-sans text-sm font-medium text-glacier-slate">
          {milestone.tagline}
        </p>
      </header>

      <section>
        <p className="font-sans text-[15px] leading-relaxed text-midnight-alpine/90">
          {milestone.overview}
        </p>
      </section>

      {/* Verified Highlights */}
      {milestone.verifiedHighlights.length > 0 && (
        <section className="rounded-sm border border-midnight-alpine/10 bg-alpine-ivory/50 p-5">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-midnight-alpine uppercase">
            Verified Highlights
          </h3>
          <ul className="mt-3 space-y-2.5">
            {milestone.verifiedHighlights.map((item, idx) => (
              <li
                key={idx}
                className="flex gap-3 font-sans text-[14.5px] leading-relaxed text-midnight-alpine/90"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-glacier-slate" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Entrepreneurial Projects Showcase (The Experimenter: Floopee, SpaceSync, Float) */}
      {milestone.projects && milestone.projects.length > 0 && (
        <section className="space-y-4">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Ventures & Product Experiments
          </h3>
          {milestone.projects.map((proj) => (
            <article
              key={proj.id}
              className="rounded-sm border border-midnight-alpine/12 bg-white p-5 shadow-card"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="font-display text-lg font-extrabold text-midnight-alpine uppercase">
                  {proj.name}
                </h4>
                <span className="rounded-sm border border-glacier-slate/30 bg-alpine-ivory/70 px-2.5 py-0.5 font-mono-exp text-[10px] tracking-[0.16em] text-midnight-alpine uppercase">
                  {proj.status}
                </span>
              </div>
              <p className="mt-1 font-sans text-sm font-medium text-glacier-slate">
                {proj.tagline}
              </p>

              <dl className="mt-4 space-y-3 border-t border-midnight-alpine/8 pt-4 text-sm">
                <div>
                  <dt className="font-mono-exp text-[10px] tracking-[0.18em] text-glacier-slate uppercase">
                    The Problem
                  </dt>
                  <dd className="mt-1 text-midnight-alpine/90">{proj.problem}</dd>
                </div>
                <div>
                  <dt className="font-mono-exp text-[10px] tracking-[0.18em] text-glacier-slate uppercase">
                    The Idea
                  </dt>
                  <dd className="mt-1 text-midnight-alpine/90">{proj.idea}</dd>
                </div>
                <div>
                  <dt className="font-mono-exp text-[10px] tracking-[0.18em] text-glacier-slate uppercase">
                    What Was Explored · Role
                  </dt>
                  <dd className="mt-1 text-midnight-alpine/90">
                    {proj.explored}{" "}
                    <span className="text-glacier-slate">({proj.role})</span>
                  </dd>
                </div>
                <div className="rounded-sm bg-alpine-ivory/40 p-3">
                  <dt className="flex items-center justify-between font-mono-exp text-[10px] tracking-[0.16em] text-glacier-slate uppercase">
                    <span>Key Learning</span>
                    {proj.learning.isDraft && (
                      <span className="text-[9px] opacity-80">Editable Draft</span>
                    )}
                  </dt>
                  <dd className="mt-1 text-xs italic text-midnight-alpine/85">
                    {proj.learning.text}
                  </dd>
                </div>
              </dl>

              {proj.projectUrl && (
                <a
                  href={proj.projectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 font-display text-xs font-semibold tracking-[0.14em] text-summit-orange uppercase hover:underline"
                >
                  Explore project <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </article>
          ))}
        </section>
      )}

      {/* Owned Audio Tracks Deck (Non-autoplaying; renders only when owner supplies real audio) */}
      {milestone.audioTracks && milestone.audioTracks.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Listening Deck
          </h3>
          {milestone.audioTracks.map((track) => (
            <div
              key={track.id}
              className="rounded-sm border border-midnight-alpine/12 bg-white p-4"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-midnight-alpine text-snow-white">
                  <Play className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-midnight-alpine">
                    {track.title}
                  </p>
                  <p className="font-sans text-xs text-glacier-slate">
                    {track.description}
                  </p>
                </div>
              </div>
              <audio
                controls
                preload="none"
                src={track.src}
                className="mt-3 w-full"
              />
              <p className="mt-2 font-sans text-xs text-glacier-slate">
                {track.context}
              </p>
            </div>
          ))}
        </section>
      )}

      {/* Exhibition Photography Gallery (Renders only when actual owner photographs are populated) */}
      {milestone.photos && milestone.photos.length > 0 && (
        <section className="space-y-3">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Photography Exhibition
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {milestone.photos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => onOpenLightbox(photo)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-midnight-alpine/10 bg-deep-alpine text-left"
              >
                <Image
                  src={photo.src}
                  alt={photo.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-deep-alpine/85 to-transparent p-2.5">
                  <p className="font-display text-[11px] font-semibold text-snow-white">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Field Note */}
      <section className="border-l-2 border-glacier-slate bg-white py-3.5 pl-4 pr-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Field Note
          </h3>
          {milestone.fieldNote.isDraft && (
            <span className="rounded-sm bg-alpine-ivory px-2 py-0.5 font-mono-exp text-[9px] tracking-[0.14em] text-glacier-slate uppercase">
              Editable Draft
            </span>
          )}
        </div>
        <p className="mt-2 font-sans text-[14.5px] italic leading-relaxed text-midnight-alpine/90">
          “{milestone.fieldNote.text}”
        </p>
      </section>
    </div>
  );
}

export function ExpeditionJournal({
  onSelectMilestone,
  onSwitchRoute,
  onClose,
}: ExpeditionJournalProps) {
  const activeMilestoneId = useExpeditionStore((s) => s.activeMilestoneId);
  const journalOpen = useExpeditionStore((s) => s.journalOpen);
  const plantedFlags = useExpeditionStore((s) => s.plantedFlags);

  const [lightboxPhoto, setLightboxPhoto] = useState<MediaSlotItem | null>(null);

  if (!journalOpen || !activeMilestoneId) return null;

  const milestone = getMilestoneById(activeMilestoneId);
  if (!milestone) return null;

  const { prev, next } = getAdjacentMilestones(milestone);
  const isPro = milestone.route !== "personal";
  const isPlanted = Boolean(plantedFlags[milestone.id]);

  // Desktop side-by-side placement: keep the active mountain face unobstructed!
  // West face (left) -> journal slides in on the RIGHT; East face (right) -> journal slides in on the LEFT.
  const panelPositionClass = isPro
    ? "md:right-0 md:left-auto md:border-l"
    : "md:left-0 md:right-auto md:border-r";

  return (
    <>
      <aside
        data-editorial-panel
        aria-label={`Expedition Journal: ${milestone.chapterTitle}`}
        className={`fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col border-midnight-alpine/12 bg-snow-white text-midnight-alpine shadow-editorial md:top-16 md:w-[45%] md:max-w-[640px] ${panelPositionClass}`}
      >
        {/* Sticky Journal Top Bar */}
        <div className="flex items-center justify-between gap-3 border-b border-midnight-alpine/10 bg-snow-white/95 px-5 py-3 backdrop-blur-sm sm:px-7">
          <MiniMountainLocator milestone={milestone} />

          <div className="flex items-center gap-2">
            {isPlanted && (
              <button
                type="button"
                onClick={() => onSelectMilestone(milestone, { replayFlag: true })}
                title="Replay flag-planting sequence"
                className="inline-flex items-center gap-1.5 rounded-sm border border-midnight-alpine/15 px-2.5 py-1.5 font-mono-exp text-[10px] tracking-[0.12em] text-glacier-slate uppercase transition-colors hover:border-summit-orange hover:text-midnight-alpine"
              >
                <RotateCw className="h-3 w-3" />
                <span className="hidden sm:inline">Replay Flag</span>
              </button>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close journal and return to mountain"
              className="flex h-8 w-8 items-center justify-center rounded-sm border border-midnight-alpine/15 text-midnight-alpine transition-colors hover:border-midnight-alpine hover:bg-midnight-alpine hover:text-snow-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Editorial Body */}
        <div className="journal-scroll flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
          {milestone.route === "personal" ? (
            <PersonalChapterBody
              milestone={milestone}
              onOpenLightbox={setLightboxPhoto}
            />
          ) : (
            <ProfessionalChapterBody milestone={milestone} />
          )}

          {/* Contextual Cross-Route Connections */}
          {milestone.connections.length > 0 && (
            <section className="mt-9 border-t border-midnight-alpine/12 pt-6">
              <div className="flex items-center gap-2">
                <Compass className="h-3.5 w-3.5 text-summit-orange" />
                <h3 className="font-mono-exp text-[10px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
                  Across The Same Mountain
                </h3>
              </div>

              <div className="mt-3 space-y-2.5">
                {milestone.connections.map((conn, idx) => {
                  const target = getMilestoneById(conn.targetSlug);
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => target && onSelectMilestone(target)}
                      className="group flex w-full items-start justify-between gap-4 rounded-sm border border-midnight-alpine/12 bg-alpine-ivory/45 p-3.5 text-left transition-colors hover:border-summit-orange/60 hover:bg-white"
                    >
                      <div>
                        <p className="font-display text-xs font-bold text-midnight-alpine uppercase group-hover:text-summit-orange">
                          {conn.targetTitle}
                        </p>
                        <p className="mt-1 font-sans text-xs leading-relaxed text-glacier-slate">
                          {conn.bridgeNote}
                        </p>
                      </div>
                      <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-glacier-slate transition-transform group-hover:translate-x-1 group-hover:text-summit-orange" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {/* Sticky Footer Navigation */}
        <footer className="border-t border-midnight-alpine/10 bg-snow-white px-5 py-3.5 sm:px-7">
          <div className="flex items-center justify-between gap-2">
            {prev ? (
              <button
                type="button"
                onClick={() => onSelectMilestone(prev)}
                className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold tracking-[0.12em] text-midnight-alpine uppercase transition-colors hover:text-summit-orange"
              >
                <ChevronLeft className="h-4 w-4" />
                <span className="max-w-[120px] truncate sm:max-w-[170px]">
                  {prev.route === "personal" ? prev.chapterTitle : prev.organization}
                </span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold tracking-[0.12em] text-glacier-slate uppercase hover:text-midnight-alpine"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Mountain
              </button>
            )}

            <div className="hidden items-center gap-3 sm:flex">
              <button
                type="button"
                onClick={() =>
                  onSwitchRoute(isPro ? "personal" : "professional")
                }
                className="font-mono-exp text-[10px] tracking-[0.14em] text-glacier-slate uppercase hover:text-midnight-alpine"
              >
                Switch Route
              </button>
              <span className="text-midnight-alpine/20">|</span>
              <Link
                href="/resume"
                className="inline-flex items-center gap-1 font-mono-exp text-[10px] tracking-[0.14em] text-glacier-slate uppercase hover:text-summit-orange"
              >
                <FileText className="h-3 w-3" />
                Resume
              </Link>
            </div>

            {next ? (
              <button
                type="button"
                onClick={() => onSelectMilestone(next)}
                className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold tracking-[0.12em] text-summit-orange uppercase transition-colors hover:text-midnight-alpine"
              >
                <span className="max-w-[120px] truncate sm:max-w-[170px]">
                  {next.route === "personal" ? next.chapterTitle : next.organization}
                </span>
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onSwitchRoute("summit")}
                className="inline-flex items-center gap-1.5 font-display text-[11px] font-semibold tracking-[0.12em] text-summit-orange uppercase hover:text-midnight-alpine"
              >
                <Mountain className="h-3.5 w-3.5" />
                The Summit
              </button>
            )}
          </div>
        </footer>
      </aside>

      {/* Full-Screen Photography Lightbox */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxPhoto.title}
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-deep-alpine/95 p-6 backdrop-blur-md"
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close photo view"
            className="absolute right-6 top-6 flex h-10 w-10 items-center justify-center rounded-sm border border-alpine-ivory/25 text-snow-white hover:border-summit-orange"
          >
            <X className="h-5 w-5" />
          </button>
          <div
            className="relative max-h-[85vh] max-w-4xl"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              width={1200}
              height={800}
              className="max-h-[75vh] w-auto rounded-sm object-contain"
            />
            <div className="mt-3 text-center text-snow-white">
              <p className="font-display text-sm font-bold uppercase">
                {lightboxPhoto.title}
              </p>
              {lightboxPhoto.caption && (
                <p className="mt-1 font-sans text-xs text-frozen-blue">
                  {lightboxPhoto.caption}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
