import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FileText, Mail, Mountain } from "lucide-react";
import { TopNav } from "@/components/layout/TopNav";
import { ContactForm } from "@/components/contact/ContactForm";
import { PROFILE } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact & About",
  description:
    "Get in touch with Shivam Purohit — Growth, Strategy, Operations, and Technology & Business Management at Masters' Union.",
};

export default function ContactPage() {
  return (
    <>
      <TopNav variant="solid" />
      <main className="min-h-screen bg-snow-white pt-16 text-midnight-alpine">
        <div className="mx-auto max-w-5xl px-5 py-12 sm:px-10 sm:py-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left: About & Direct Channels */}
            <div className="lg:col-span-5">
              <p className="font-mono-exp text-[11px] tracking-[0.24em] text-summit-orange uppercase">
                Contact & About
              </p>
              <h1 className="mt-2 font-display text-3xl font-extrabold tracking-[0.04em] uppercase sm:text-4xl">
                LET&apos;S CLIMB SOMETHING TOGETHER
                <span className="text-summit-orange">.</span>
              </h1>

              <blockquote className="mt-6 border-l-2 border-summit-orange pl-4 font-sans text-sm leading-relaxed text-midnight-alpine/90">
                “{PROFILE.positioningQuote}”
              </blockquote>

              <div className="mt-8 space-y-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-sm border border-midnight-alpine/12 bg-white p-4 transition-colors hover:border-summit-orange"
                >
                  <div className="flex items-center gap-3">
                    <Mail className="h-4 w-4 text-summit-orange" />
                    <div>
                      <p className="font-mono-exp text-[10px] tracking-[0.16em] text-glacier-slate uppercase">
                        Email
                      </p>
                      <p className="font-sans text-sm font-semibold text-midnight-alpine">
                        {PROFILE.email}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-glacier-slate" />
                </a>

                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-sm border border-midnight-alpine/12 bg-white p-4 transition-colors hover:border-summit-orange"
                >
                  <div>
                    <p className="font-mono-exp text-[10px] tracking-[0.16em] text-glacier-slate uppercase">
                      LinkedIn
                    </p>
                    <p className="font-sans text-sm font-semibold text-midnight-alpine">
                      linkedin.com/in/purohitshivam98
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-glacier-slate" />
                </a>

                <Link
                  href="/resume"
                  className="flex items-center justify-between rounded-sm border border-midnight-alpine/12 bg-white p-4 transition-colors hover:border-summit-orange"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-glacier-slate" />
                    <div>
                      <p className="font-mono-exp text-[10px] tracking-[0.16em] text-glacier-slate uppercase">
                        Resume
                      </p>
                      <p className="font-sans text-sm font-semibold text-midnight-alpine">
                        View or Download PDF
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-glacier-slate" />
                </Link>
              </div>

              <div className="mt-8">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 font-display text-xs font-semibold tracking-[0.16em] text-summit-orange uppercase hover:text-midnight-alpine"
                >
                  <Mountain className="h-4 w-4" />
                  Return to Interactive Mountain
                </Link>
              </div>
            </div>

            {/* Right: Validated Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-sm border border-midnight-alpine/12 bg-alpine-ivory/35 p-6 sm:p-8">
                <h2 className="font-display text-lg font-bold tracking-[0.06em] uppercase">
                  Send a Direct Note
                </h2>
                <p className="mt-1 font-sans text-xs text-glacier-slate">
                  Open to conversations around growth, strategy, product,
                  operations, and entrepreneurial collaborations.
                </p>
                <div className="mt-6">
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
