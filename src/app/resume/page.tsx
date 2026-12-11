import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Download, ExternalLink, Mountain } from "lucide-react";
import { TopNav } from "@/components/layout/TopNav";
import { PROFILE } from "@/content/profile";
import { PROFESSIONAL_ROUTE_CAMPS } from "@/content/milestones";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "View or download Shivam Purohit's professional resume — Growth, Strategy, Category Management & Operations.",
};

export default function ResumePage() {
  return (
    <>
      <TopNav variant="solid" />
      <main className="min-h-screen bg-alpine-ivory/50 pt-16 text-midnight-alpine">
        <div className="mx-auto max-w-5xl px-5 py-10 sm:px-10 sm:py-14">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-midnight-alpine/12 pb-6">
            <div>
              <p className="font-mono-exp text-[11px] tracking-[0.24em] text-summit-orange uppercase">
                Official Document
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[0.04em] uppercase sm:text-4xl">
                Resume<span className="text-summit-orange">.</span>
              </h1>
              <p className="mt-1 font-sans text-sm text-glacier-slate">
                {PROFILE.name} — {PROFILE.currentRole}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.resumePath}
                download="Shivam-Purohit-Resume.pdf"
                className="inline-flex items-center gap-2 rounded-sm bg-summit-orange px-5 py-2.5 font-display text-xs font-bold tracking-[0.16em] text-snow-white uppercase transition-colors hover:bg-midnight-alpine"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </a>
              <a
                href={PROFILE.resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-sm border border-midnight-alpine/20 bg-snow-white px-4 py-2.5 font-display text-xs font-semibold tracking-[0.14em] text-midnight-alpine uppercase transition-colors hover:border-summit-orange hover:text-summit-orange"
              >
                Open Raw PDF
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Crisp Structured Web Summary (No public phone number displayed) */}
          <section className="mt-8 rounded-sm border border-midnight-alpine/12 bg-snow-white p-6 shadow-card sm:p-10">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-midnight-alpine/10 pb-5">
              <div>
                <h2 className="font-display text-2xl font-extrabold uppercase">
                  {PROFILE.name}
                </h2>
                <p className="mt-1 font-sans text-xs text-glacier-slate">
                  {PROFILE.email} ·{" "}
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline hover:text-summit-orange"
                  >
                    linkedin.com/in/purohitshivam98
                  </a>
                </p>
              </div>
              <Link
                href="/overview"
                className="inline-flex items-center gap-1 font-mono-exp text-[11px] text-summit-orange uppercase hover:underline"
              >
                Full Case Index
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <p className="mt-5 font-sans text-sm leading-relaxed text-midnight-alpine/90">
              {PROFILE.summary}
            </p>

            {/* Experience Highlights */}
            <div className="mt-7 space-y-5">
              <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
                Professional Experience
              </h3>
              {PROFESSIONAL_ROUTE_CAMPS.filter((c) => c.id !== "masters-union").map(
                (camp) => (
                  <div
                    key={camp.id}
                    className="border-l-2 border-midnight-alpine/15 pl-4"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <p className="font-display text-sm font-bold text-midnight-alpine uppercase">
                        {camp.organization}
                        {camp.businessUnit ? ` (${camp.businessUnit})` : ""} —{" "}
                        <span className="font-semibold text-glacier-slate">
                          {camp.role}
                        </span>
                      </p>
                      <span className="font-mono-exp text-[11px] text-glacier-slate">
                        {camp.period} · {camp.location}
                      </span>
                    </div>
                    <ul className="mt-2 space-y-1 text-xs leading-relaxed text-midnight-alpine/85">
                      {camp.contribution.map((line, i) => (
                        <li key={i}>• {line}</li>
                      ))}
                    </ul>
                  </div>
                )
              )}
            </div>

            {/* Education */}
            <div className="mt-8 space-y-3 border-t border-midnight-alpine/10 pt-6">
              <h3 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
                Education
              </h3>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {PROFILE.education.map((edu, idx) => (
                  <div key={idx} className="rounded-sm bg-alpine-ivory/50 p-3.5">
                    <p className="font-display text-xs font-bold uppercase">
                      {edu.institution}
                    </p>
                    <p className="mt-1 font-sans text-xs text-midnight-alpine/90">
                      {edu.degree}
                    </p>
                    <p className="mt-1 font-mono-exp text-[10px] text-glacier-slate">
                      {edu.period} · {edu.location}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Embedded Original PDF Preview */}
          <section className="mt-8">
            <h2 className="font-mono-exp text-[11px] font-medium tracking-[0.22em] text-glacier-slate uppercase">
              Original Supplied PDF Preview
            </h2>
            <div className="mt-3 overflow-hidden rounded-sm border border-midnight-alpine/15 bg-white shadow-card">
              <iframe
                src={PROFILE.resumePath}
                title="Shivam Purohit Resume PDF"
                className="h-[680px] w-full"
              />
            </div>
          </section>

          <div className="mt-8 flex justify-end">
            <Link
              href="/"
              className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[0.16em] text-summit-orange uppercase hover:text-midnight-alpine"
            >
              <Mountain className="h-4 w-4" />
              Return to the Mountain
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
