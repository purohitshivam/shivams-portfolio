"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";
import { useExpeditionStore } from "@/store/expeditionStore";

interface TopNavProps {
  variant?: "overlay" | "solid";
}

export function TopNav({ variant = "overlay" }: TopNavProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const returnToLandscape = useExpeditionStore((s) => s.returnToLandscape);
  const setIndexOpen = useExpeditionStore((s) => s.setIndexOpen);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);

  const isExperienceRoute =
    pathname === "/" ||
    pathname.startsWith("/journey") ||
    pathname === "/summit";

  const handleHomeClick = (e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (isExperienceRoute) {
      e.preventDefault();
      returnToLandscape();
      if (pathname !== "/") {
        router.push("/");
      }
    }
  };

  const handleJourneyClick = (e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    setIndexOpen(false);
    if (isExperienceRoute) {
      e.preventDefault();
      if (pathname !== "/") {
        returnToLandscape();
        router.push("/");
      }
    }
  };

  const handleIndexClick = (e: React.MouseEvent) => {
    setMobileMenuOpen(false);
    if (isExperienceRoute) {
      e.preventDefault();
      setIndexOpen(!indexOpen);
    }
  };

  const isOverlay = variant === "overlay";

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${
        isOverlay
          ? "bg-gradient-to-b from-deep-alpine/80 via-deep-alpine/40 to-transparent text-snow-white"
          : "border-b border-midnight-alpine/10 bg-snow-white/95 text-midnight-alpine backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-4 sm:px-8"
      >
        {/* Minimal Personal Wordmark */}
        <Link
          href="/"
          onClick={handleHomeClick}
          className="font-display text-lg font-extrabold tracking-[0.14em] uppercase transition-opacity hover:opacity-80"
          aria-label="Shivam Purohit — Return to Still Climbing Landscape"
        >
          SP<span className="text-summit-orange">.</span>
        </Link>

        {/* Desktop Minimal Links */}
        <div className="hidden items-center gap-7 sm:flex">
          <Link
            href="/"
            onClick={handleJourneyClick}
            className={`font-display text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
              isExperienceRoute && !indexOpen
                ? "text-summit-orange"
                : isOverlay
                ? "text-alpine-ivory/85 hover:text-snow-white"
                : "text-glacier-slate hover:text-midnight-alpine"
            }`}
          >
            Journey
          </Link>

          <Link
            href="/overview"
            onClick={handleIndexClick}
            className={`font-display text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
              pathname === "/overview" || pathname === "/index" || indexOpen
                ? "text-summit-orange"
                : isOverlay
                ? "text-alpine-ivory/85 hover:text-snow-white"
                : "text-glacier-slate hover:text-midnight-alpine"
            }`}
          >
            Index
          </Link>

          <Link
            href="/resume"
            className={`font-display text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
              pathname === "/resume"
                ? "text-summit-orange"
                : isOverlay
                ? "text-alpine-ivory/85 hover:text-snow-white"
                : "text-glacier-slate hover:text-midnight-alpine"
            }`}
          >
            Resume
          </Link>

          <Link
            href="/contact"
            className={`font-display text-[11px] font-semibold tracking-[0.2em] uppercase transition-colors ${
              pathname === "/contact"
                ? "text-summit-orange"
                : isOverlay
                ? "text-alpine-ivory/85 hover:text-snow-white"
                : "text-glacier-slate hover:text-midnight-alpine"
            }`}
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((v) => !v)}
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
          className={`flex h-10 w-10 items-center justify-center rounded-sm border sm:hidden ${
            isOverlay
              ? "border-alpine-ivory/25 bg-deep-alpine/60 text-snow-white"
              : "border-midnight-alpine/15 bg-alpine-ivory/50 text-midnight-alpine"
          }`}
        >
          {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {mobileMenuOpen && (
        <div className="border-b border-alpine-ivory/15 bg-deep-alpine/95 px-6 py-5 text-snow-white backdrop-blur-md sm:hidden">
          <div className="flex flex-col gap-4">
            <Link
              href="/"
              onClick={handleJourneyClick}
              className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-alpine-ivory hover:text-summit-orange"
            >
              Journey
            </Link>
            <Link
              href="/overview"
              onClick={handleIndexClick}
              className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-alpine-ivory hover:text-summit-orange"
            >
              Quick Portfolio Index
            </Link>
            <Link
              href="/resume"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-alpine-ivory hover:text-summit-orange"
            >
              Resume
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="font-display text-xs font-semibold tracking-[0.22em] uppercase text-alpine-ivory hover:text-summit-orange"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
