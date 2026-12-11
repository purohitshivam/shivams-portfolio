"use client";

import { useMemo } from "react";
import { Html } from "@react-three/drei";
import { getMountainHeight } from "./terrainMath";
import { SUMMIT_CONTENT } from "@/content/summit";
import { useExpeditionStore } from "@/store/expeditionStore";

/**
 * Shared unexplored summit marker ("The Next Frontier").
 * Deliberately places NO flag and never positions the mountaineer at the peak.
 */
export function SharedSummit() {
  const mode = useExpeditionStore((s) => s.mode);
  const selectRoute = useExpeditionStore((s) => s.selectRoute);
  const journalOpen = useExpeditionStore((s) => s.journalOpen);
  const indexOpen = useExpeditionStore((s) => s.indexOpen);

  const pos = useMemo<[number, number, number]>(() => {
    const x = SUMMIT_CONTENT.coords.x;
    const z = SUMMIT_CONTENT.coords.z;
    return [x, getMountainHeight(x, z) + 0.55, z];
  }, []);

  // Keep landing clean; surface the summit hotspot once visitor enters either route or summit
  const visible = mode !== "landing" && !journalOpen && !indexOpen;

  if (!visible) return null;

  return (
    <group position={pos}>
      <Html center distanceFactor={22} zIndexRange={[20, 0]}>
        <button
          type="button"
          onClick={() => selectRoute("summit")}
          aria-label="Open Shared Summit — The Next Frontier"
          className="group flex flex-col items-center gap-1.5 focus-visible:outline-none"
        >
          <span className="relative flex h-6 w-6 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sunrise-amber/40" />
            <span className="relative flex h-3.5 w-3.5 items-center justify-center rounded-full border border-alpine-ivory/90 bg-deep-alpine/80 transition-transform duration-300 group-hover:scale-125">
              <span className="h-1.5 w-1.5 rounded-full bg-sunrise-amber" />
            </span>
          </span>
          <span className="whitespace-nowrap rounded-sm border border-alpine-ivory/25 bg-deep-alpine/85 px-2.5 py-1 font-mono-exp text-[10px] tracking-[0.22em] text-alpine-ivory uppercase backdrop-blur-sm transition-colors group-hover:border-sunrise-amber/70 group-hover:text-sunrise-amber">
            THE NEXT FRONTIER
          </span>
        </button>
      </Html>
    </group>
  );
}
