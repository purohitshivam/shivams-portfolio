"use client";

import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  FileText,
  Mail,
  Mountain,
  X,
} from "lucide-react";
import { PROFILE } from "@/content/profile";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { PERSONAL_MILESTONES } from "@/content/personal";
import { getMilestoneUrl } from "@/content/milestones";
import type { AnyMilestone } from "@/content/types";

interface PortfolioIndexProps {
  mode?: "drawer" | "page";
  onClose?: () => void;
  onSelectMilestone?: (milestone: AnyMilestone) => void;
}

export function PortfolioIndex({
  mode = "page",
  onClose,
  onSelectMilestone,
}: PortfolioIndexProps) {
  const experimenter = PERSONAL_MILESTONES.find((m) => m.id === "experimenter");
  const isDrawer = mode === "drawer";

  const content = (
    <div className="mx-auto max-w-5xl px-5 py-10 sm:px-10 sm:py-14">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-midnight-alpine/12 pb-8">
        <div>
          <p className="font-mono-exp text-[11px] tracking-[0.24em] text-summit-orange uppercase">
            Quick Portfolio Index · 30-Second Overview
          </p>
          <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[0.04em] text-midnight-alpine uppercase sm:text-4xl">
            {PROFILE.name}
            <span className="text-summit-orange">.</span>
          </h1>
          <p className="mt-2 max-w-2xl font-sans text-sm leading-relaxed text-glacier-slate sm:text-base">
            {PROFILE.summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <a
            href={PROFILE.resumePath}
            download="Shivam-Purohit-Resume.pdf"
            className="inline-flex items-center gap-2 rounded-sm bg-midnight-alpine px-4 py-2.5 font-display text-[11px] font-semibold tracking-[0.14em] text-snow-white uppercase transition-colors hover:bg-summit-orange"
          >
            <Download className="h-3.5 w-3.5" />
            Resume PDF
          </a>
          <Link
            href="/contact"
            onClick={() => onClose?.()}
            className="inline-flex items-center gap-2 rounded-sm border border-midnight-alpine/20 px-4 py-2.5 font-display text-[11px] font-semibold tracking-[0.14em] text-midnight-alpine uppercase transition-colors hover:border-summit-orange hover:text-summit-orange"
          >
            <Mail className="h-3.5 w-3.5" />
            Contact
          </Link>
          {isDrawer && onClose && (
            <button
              type="button"
              onClick={onClose}
              aria-label="Close quick portfolio index"
              className="flex h-10 w-10 items-center justify-center rounded-sm border border-midnight-alpine/15 text-midnight-alpine hover:bg-midnight-alpine hover:text-snow-white"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Headline Verified Achievements */}
      <section className="mt-8">
        <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
          Key Verified Achievements
        </h2>
        <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {PROFILE.headlineMetrics.map((m, idx) => (
            <div
              key={idx}
              className="rounded-sm border border-midnight-alpine/12 bg-white p-4"
            >
              <p className="font-sans text-2xl font-extrabold text-midnight-alpine">
                {m.value}
              </p>
              <p className="mt-1 font-display text-[11px] font-bold text-midnight-alpine uppercase">
                {m.label}
              </p>
              <p className="mt-1 font-sans text-[11px] leading-snug text-glacier-slate">
                {m.context}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Professional Route — Work Experience & Foundations */}
      <section className="mt-10">
        <div className="flex items-baseline justify-between gap-2">
          <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            01 / Professional Journey — The Builder
          </h2>
          <span className="font-mono-exp text-[10px] text-glacier-slate">
            Click any chapter to inspect on the mountain
          </span>
        </div>

        <div className="mt-4 divide-y divide-midnight-alpine/10 rounded-sm border border-midnight-alpine/12 bg-white">
          {PROFESSIONAL_MILESTONES.map((camp) => {
            const url = getMilestoneUrl(camp);
            return (
              <div
                key={camp.id}
                className="flex flex-col justify-between gap-3 p-5 transition-colors hover:bg-alpine-ivory/35 sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-exp text-[10px] tracking-[0.18em] text-summit-orange uppercase">
                      {camp.campNumber}
                    </span>
                    <span className="font-display text-sm font-extrabold text-midnight-alpine uppercase">
                      {camp.organization}
                      {camp.businessUnit ? ` (${camp.businessUnit})` : ""}
                    </span>
                    {camp.isCurrentChapter && (
                      <span className="rounded-sm bg-summit-orange/15 px-2 py-0.5 font-mono-exp text-[9px] text-summit-orange uppercase">
                        Current
                      </span>
                    )}
                  </div>
                  <p className="font-sans text-sm font-medium text-midnight-alpine/90">
                    {camp.role} —{" "}
                    <span className="text-glacier-slate">{camp.chapterTitle}</span>
                  </p>
                  <p className="font-mono-exp text-[11px] text-glacier-slate">
                    {camp.period} · {camp.location}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  {onSelectMilestone ? (
                    <button
                      type="button"
                      onClick={() => {
                        onClose?.();
                        onSelectMilestone(camp);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-midnight-alpine/15 px-3.5 py-2 font-display text-[10px] font-semibold tracking-[0.14em] text-midnight-alpine uppercase transition-colors hover:border-summit-orange hover:bg-summit-orange hover:text-snow-white"
                    >
                      Open Chapter
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  ) : (
                    <Link
                      href={url}
                      className="inline-flex items-center gap-1.5 rounded-sm border border-midnight-alpine/15 px-3.5 py-2 font-display text-[10px] font-semibold tracking-[0.14em] text-midnight-alpine uppercase transition-colors hover:border-summit-orange hover:bg-summit-orange hover:text-snow-white"
                    >
                      Open Chapter
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Education & Capabilities */}
      <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
        <section>
          <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Education
          </h2>
          <div className="mt-3.5 space-y-3">
            {PROFILE.education.map((edu, idx) => (
              <div
                key={idx}
                className="rounded-sm border border-midnight-alpine/12 bg-white p-4"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <p className="font-display text-xs font-extrabold text-midnight-alpine uppercase">
                    {edu.institution}
                  </p>
                  <span className="font-mono-exp text-[10px] text-glacier-slate">
                    {edu.period}
                  </span>
                </div>
                <p className="mt-1 font-sans text-xs font-medium text-midnight-alpine/90">
                  {edu.degree}
                </p>
                <p className="mt-0.5 font-mono-exp text-[10px] text-glacier-slate">
                  {edu.location}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Core Capabilities & Tools
          </h2>
          <div className="mt-3.5 space-y-4 rounded-sm border border-midnight-alpine/12 bg-white p-5">
            <div>
              <p className="font-display text-[11px] font-bold text-midnight-alpine uppercase">
                Business & Growth
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PROFILE.skills.business.map((s) => (
                  <span
                    key={s}
                    className="rounded-sm bg-alpine-ivory/70 px-2.5 py-1 font-mono-exp text-[10px] text-midnight-alpine"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="font-display text-[11px] font-bold text-midnight-alpine uppercase">
                Analytics & Tooling
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {PROFILE.skills.technical.map((s) => (
                  <span
                    key={s}
                    className="rounded-sm border border-midnight-alpine/12 px-2.5 py-1 font-mono-exp text-[10px] text-glacier-slate"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Entrepreneurial Experiments */}
      {experimenter?.projects && (
        <section className="mt-10">
          <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
            Entrepreneurial Projects & Concepts
          </h2>
          <div className="mt-3.5 grid grid-cols-1 gap-3 md:grid-cols-3">
            {experimenter.projects.map((p) => (
              <div
                key={p.id}
                className="rounded-sm border border-midnight-alpine/12 bg-white p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-extrabold text-midnight-alpine uppercase">
                    {p.name}
                  </p>
                  <span className="rounded-sm bg-alpine-ivory px-2 py-0.5 font-mono-exp text-[9px] text-glacier-slate uppercase">
                    {p.status}
                  </span>
                </div>
                <p className="mt-1.5 font-sans text-xs leading-relaxed text-glacier-slate">
                  {p.tagline}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Personal Route — The Explorer */}
      <section className="mt-10">
        <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
          02 / Personal Route — The Explorer
        </h2>
        <div className="mt-3.5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {PERSONAL_MILESTONES.map((camp) =>
            onSelectMilestone ? (
              <button
                key={camp.id}
                type="button"
                onClick={() => {
                  onClose?.();
                  onSelectMilestone(camp);
                }}
                className="group rounded-sm border border-midnight-alpine/12 bg-white p-4 text-left transition-colors hover:border-glacier-slate hover:bg-alpine-ivory/40"
              >
                <p className="font-mono-exp text-[9px] tracking-[0.16em] text-glacier-slate uppercase">
                  {camp.campNumber}
                </p>
                <p className="mt-1 font-display text-xs font-bold text-midnight-alpine uppercase group-hover:text-summit-orange">
                  {camp.chapterTitle}
                </p>
                <p className="mt-1 font-sans text-[11px] text-glacier-slate">
                  {camp.theme}
                </p>
              </button>
            ) : (
              <Link
                key={camp.id}
                href={getMilestoneUrl(camp)}
                className="group rounded-sm border border-midnight-alpine/12 bg-white p-4 text-left transition-colors hover:border-glacier-slate hover:bg-alpine-ivory/40"
              >
                <p className="font-mono-exp text-[9px] tracking-[0.16em] text-glacier-slate uppercase">
                  {camp.campNumber}
                </p>
                <p className="mt-1 font-display text-xs font-bold text-midnight-alpine uppercase group-hover:text-summit-orange">
                  {camp.chapterTitle}
                </p>
                <p className="mt-1 font-sans text-[11px] text-glacier-slate">
                  {camp.theme}
                </p>
              </Link>
            )
          )}
        </div>
      </section>

      {/* Contact & Return Strip */}
      <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-midnight-alpine/12 pt-6">
        <div className="flex flex-wrap items-center gap-4 text-xs">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 font-mono-exp text-midnight-alpine hover:text-summit-orange"
          >
            <Mail className="h-3.5 w-3.5" />
            {PROFILE.email}
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono-exp text-midnight-alpine hover:text-summit-orange"
          >
            LinkedIn
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/resume"
            className="inline-flex items-center gap-1 font-mono-exp text-midnight-alpine hover:text-summit-orange"
          >
            <FileText className="h-3.5 w-3.5" />
            View Resume
          </Link>
        </div>

        {isDrawer && onClose ? (
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[0.14em] text-summit-orange uppercase hover:text-midnight-alpine"
          >
            <Mountain className="h-4 w-4" />
            Return to 3D Mountain
          </button>
        ) : (
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[0.14em] text-summit-orange uppercase hover:text-midnight-alpine"
          >
            <Mountain className="h-4 w-4" />
            Explore Interactive Mountain
          </Link>
        )}
      </footer>
    </div>
  );

  if (isDrawer) {
    return (
      <div
        data-editorial-panel
        role="dialog"
        aria-modal="true"
        aria-label="Quick Portfolio Index"
        className="journal-scroll fixed inset-0 top-16 z-40 overflow-y-auto bg-snow-white text-midnight-alpine"
      >
        {content}
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-snow-white pt-16 text-midnight-alpine">
      {content}
    </main>
  );
}
