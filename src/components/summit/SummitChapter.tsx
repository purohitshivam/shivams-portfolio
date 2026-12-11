"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Mountain } from "lucide-react";
import { SUMMIT_CONTENT } from "@/content/summit";
import { PROFILE } from "@/content/profile";
import { useExpeditionStore } from "@/store/expeditionStore";

interface SummitChapterProps {
  onReturnToMountain: () => void;
  standalone?: boolean;
}

export function SummitChapter({
  onReturnToMountain,
  standalone = false,
}: SummitChapterProps) {
  const mode = useExpeditionStore((s) => s.mode);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);

  if (!standalone && (mode !== "summit" || indexOpen)) return null;

  return (
    <section
      data-editorial-panel
      aria-label="The Next Frontier — Shared Summit"
      className={`${
        standalone
          ? "relative min-h-screen bg-deep-alpine pt-24 pb-20"
          : "fixed inset-0 z-30 flex items-center justify-center bg-deep-alpine/65 px-4 py-20 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto w-full max-w-2xl rounded-sm border border-alpine-ivory/20 bg-deep-alpine/92 p-7 text-center text-snow-white shadow-editorial sm:p-12">
        <p className="font-mono-exp text-[11px] tracking-[0.28em] text-sunrise-amber uppercase">
          {SUMMIT_CONTENT.eyebrow}
        </p>

        <h1 className="mt-3 font-display text-3xl font-extrabold tracking-[0.06em] uppercase sm:text-5xl">
          THE NEXT FRONTIER<span className="text-summit-orange">.</span>
        </h1>

        <p className="mt-3 font-display text-sm font-semibold tracking-[0.18em] text-frozen-blue uppercase">
          {SUMMIT_CONTENT.subheadline}
        </p>

        <blockquote className="mx-auto mt-8 max-w-xl border-y border-alpine-ivory/15 py-7 font-sans text-base leading-relaxed text-alpine-ivory/95 whitespace-pre-line sm:text-lg">
          “{SUMMIT_CONTENT.quote}”
        </blockquote>

        <p className="mt-8 font-display text-xs font-bold tracking-[0.24em] text-sunrise-amber uppercase sm:text-sm">
          {SUMMIT_CONTENT.closingStatement}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-sm bg-summit-orange px-5 py-3 font-display text-xs font-bold tracking-[0.16em] text-snow-white uppercase transition-colors hover:bg-sunrise-amber hover:text-deep-alpine"
          >
            Connect on LinkedIn
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-2 rounded-sm border border-alpine-ivory/30 px-5 py-3 font-display text-xs font-semibold tracking-[0.16em] text-snow-white uppercase transition-colors hover:border-sunrise-amber hover:text-sunrise-amber"
          >
            <Mail className="h-3.5 w-3.5" />
            Email Shivam
          </a>

          <Link
            href="/resume"
            className="inline-flex items-center gap-2 rounded-sm border border-alpine-ivory/25 px-4 py-3 font-display text-xs font-semibold tracking-[0.16em] text-alpine-ivory uppercase transition-colors hover:border-alpine-ivory hover:text-snow-white"
          >
            <FileText className="h-3.5 w-3.5" />
            View Resume
          </Link>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onReturnToMountain}
            className="inline-flex items-center gap-2 font-mono-exp text-[11px] tracking-[0.18em] text-frozen-blue uppercase transition-colors hover:text-snow-white"
          >
            <Mountain className="h-3.5 w-3.5 text-summit-orange" />
            Return to the Mountain
          </button>
        </div>
      </div>
    </section>
  );
}
