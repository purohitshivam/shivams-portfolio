"use client";

import { useEffect, useState } from "react";
import { useExpeditionStore } from "@/store/expeditionStore";

/**
 * Desktop-only subtle cartographic crosshair cursor over the 3D mountain canvas.
 * Automatically disabled on touch devices, text inputs, and when reading editorial panels.
 */
export function CrosshairCursor() {
  const hoveredFace = useExpeditionStore((s) => s.hoveredFace);
  const hoveredMilestoneId = useExpeditionStore((s) => s.hoveredMilestoneId);
  const journalOpen = useExpeditionStore((s) => s.journalOpen);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);
  const mode = useExpeditionStore((s) => s.mode);

  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer || reduced) return;

    setEnabled(true);

    const onMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const inCanvas = Boolean(target?.closest(".mountain-canvas-cursor"));
      const onInteractiveControl = Boolean(
        target?.closest("button, a, input, textarea, [data-editorial-panel]")
      );
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(inCanvas && !onInteractiveControl);
    };

    const onLeave = () => setVisible(false);

    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  if (!enabled || !visible || indexOpen || mode === "summit" || journalOpen) {
    return null;
  }

  const isExpanded = Boolean(hoveredMilestoneId || hoveredFace);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-50 hidden md:block"
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
      }}
    >
      <div
        className={`-translate-x-1/2 -translate-y-1/2 rounded-full border transition-all duration-200 ${
          isExpanded
            ? "h-10 w-10 border-summit-orange/85 bg-summit-orange/10"
            : "h-5 w-5 border-alpine-ivory/60"
        }`}
      >
        {/* Crisp cartographic crosshair hairlines */}
        <span className="absolute left-1/2 top-0 h-1.5 w-px -translate-x-1/2 -translate-y-1 bg-alpine-ivory/75" />
        <span className="absolute bottom-0 left-1/2 h-1.5 w-px -translate-x-1/2 translate-y-1 bg-alpine-ivory/75" />
        <span className="absolute left-0 top-1/2 h-px w-1.5 -translate-x-1 -translate-y-1/2 bg-alpine-ivory/75" />
        <span className="absolute right-0 top-1/2 h-px w-1.5 translate-x-1 -translate-y-1/2 bg-alpine-ivory/75" />
      </div>
    </div>
  );
}
