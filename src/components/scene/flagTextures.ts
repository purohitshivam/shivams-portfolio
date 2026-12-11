import * as THREE from "three";
import type { FlagConfig } from "@/content/types";

const textureCache = new Map<string, THREE.CanvasTexture>();

function drawFabricWeave(ctx: CanvasRenderingContext2D, w: number, h: number) {
  // Subtle ripstop/embroidered fabric cross-hatch grain
  ctx.save();
  ctx.globalAlpha = 0.06;
  ctx.strokeStyle = "#FFFFFF";
  ctx.lineWidth = 1;
  for (let x = 0; x < w; x += 8) {
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, h);
    ctx.stroke();
  }
  for (let y = 0; y < h; y += 8) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(w, y);
    ctx.stroke();
  }
  ctx.restore();

  // Soft vertical cloth-fold shading gradient
  const foldGrad = ctx.createLinearGradient(0, 0, w, 0);
  foldGrad.addColorStop(0, "rgba(0,0,0,0.28)");
  foldGrad.addColorStop(0.18, "rgba(255,255,255,0.06)");
  foldGrad.addColorStop(0.42, "rgba(0,0,0,0.12)");
  foldGrad.addColorStop(0.7, "rgba(255,255,255,0.08)");
  foldGrad.addColorStop(1, "rgba(0,0,0,0.18)");
  ctx.fillStyle = foldGrad;
  ctx.fillRect(0, 0, w, h);
}

function drawEmblem(
  ctx: CanvasRenderingContext2D,
  flag: FlagConfig,
  cx: number,
  cy: number,
  r: number
) {
  ctx.save();
  ctx.strokeStyle = flag.secondaryColor;
  ctx.fillStyle = flag.secondaryColor;
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  switch (flag.emblemType) {
    case "foundations": {
      // Compass mountain pyramid emblem
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.85);
      ctx.lineTo(cx + r * 0.85, cy + r * 0.65);
      ctx.lineTo(cx - r * 0.85, cy + r * 0.65);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = flag.accentColor;
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.15, r * 0.18, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "basketball": {
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.72, cy);
      ctx.lineTo(cx + r * 0.72, cy);
      ctx.moveTo(cx, cy - r * 0.72);
      ctx.lineTo(cx, cy + r * 0.72);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx - r * 0.75, cy, r * 0.55, -0.8, 0.8);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx + r * 0.75, cy, r * 0.55, Math.PI - 0.8, Math.PI + 0.8);
      ctx.stroke();
      break;
    }
    case "supporter": {
      // Stitched supporter shield crest
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.82);
      ctx.lineTo(cx + r * 0.72, cy - r * 0.48);
      ctx.lineTo(cx + r * 0.6, cy + r * 0.3);
      ctx.quadraticCurveTo(cx, cy + r * 0.9, cx, cy + r * 0.9);
      ctx.quadraticCurveTo(cx, cy + r * 0.9, cx - r * 0.6, cy + r * 0.3);
      ctx.lineTo(cx - r * 0.72, cy - r * 0.48);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = flag.accentColor;
      ctx.beginPath();
      ctx.arc(cx, cy - r * 0.05, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "cinema": {
      // Film frame & aperture
      ctx.strokeRect(cx - r * 0.8, cy - r * 0.56, r * 1.6, r * 1.12);
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.22, cy - r * 0.26);
      ctx.lineTo(cx + r * 0.32, cy);
      ctx.lineTo(cx - r * 0.22, cy + r * 0.26);
      ctx.closePath();
      ctx.fillStyle = flag.accentColor;
      ctx.fill();
      break;
    }
    case "soundwave": {
      const bars = [0.35, 0.75, 1.0, 0.6, 0.85, 0.45, 0.65];
      const spacing = (r * 1.5) / bars.length;
      bars.forEach((h, i) => {
        const bx = cx - r * 0.65 + i * spacing;
        const bh = r * 0.72 * h;
        ctx.beginPath();
        ctx.moveTo(bx, cy - bh);
        ctx.lineTo(bx, cy + bh);
        ctx.strokeStyle = i === 2 ? flag.accentColor : flag.secondaryColor;
        ctx.lineWidth = 7;
        ctx.stroke();
      });
      break;
    }
    case "camera": {
      ctx.strokeRect(cx - r * 0.78, cy - r * 0.5, r * 1.56, r * 1.05);
      ctx.beginPath();
      ctx.arc(cx, cy + r * 0.03, r * 0.34, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = flag.accentColor;
      ctx.beginPath();
      ctx.arc(cx + r * 0.48, cy - r * 0.28, r * 0.09, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "alpine": {
      ctx.beginPath();
      ctx.moveTo(cx - r * 0.9, cy + r * 0.55);
      ctx.lineTo(cx - r * 0.2, cy - r * 0.68);
      ctx.lineTo(cx + r * 0.22, cy + r * 0.15);
      ctx.lineTo(cx + r * 0.52, cy - r * 0.32);
      ctx.lineTo(cx + r * 0.92, cy + r * 0.55);
      ctx.stroke();
      ctx.fillStyle = flag.accentColor;
      ctx.beginPath();
      ctx.arc(cx + r * 0.52, cy - r * 0.68, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "builder": {
      // Precision diamond & blueprint cross
      ctx.beginPath();
      ctx.moveTo(cx, cy - r * 0.78);
      ctx.lineTo(cx + r * 0.78, cy);
      ctx.lineTo(cx, cy + r * 0.78);
      ctx.lineTo(cx - r * 0.78, cy);
      ctx.closePath();
      ctx.stroke();
      ctx.fillStyle = flag.accentColor;
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    default:
      break;
  }

  ctx.restore();
}

/**
 * Generates or returns a cached high-DPI fabric CanvasTexture for a camp flag.
 * Supports automatic upgrade if an official logo file exists at flag.logoAssetPath.
 */
export function getFlagTexture(flag: FlagConfig): THREE.CanvasTexture {
  const cached = textureCache.get(flag.id);
  if (cached) return cached;

  const w = 512;
  const h = 320;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Base cloth colour
  ctx.fillStyle = flag.primaryColor;
  ctx.fillRect(0, 0, w, h);

  // Hoist sleeve reinforcement bar on left edge
  ctx.fillStyle = "rgba(16, 26, 34, 0.38)";
  ctx.fillRect(0, 0, 26, h);

  // Accent vertical stripe near hoist
  ctx.fillStyle = flag.accentColor;
  ctx.fillRect(26, 0, 12, h);

  // Stitched inner border frame
  ctx.strokeStyle = flag.secondaryColor;
  ctx.globalAlpha = 0.35;
  ctx.lineWidth = 3;
  ctx.setLineDash([8, 6]);
  ctx.strokeRect(48, 22, w - 70, h - 44);
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;

  if (flag.emblemType === "company-wordmark") {
    // Clean Swiss typographic company flag (automatically overlaid if official SVG is placed in /public/logos/)
    ctx.fillStyle = flag.secondaryColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const fontSize = flag.label.length > 10 ? 44 : 58;
    ctx.font = `800 ${fontSize}px Montserrat, -apple-system, sans-serif`;
    ctx.fillText(flag.label, w * 0.54, h * 0.45);

    if (flag.sublabel) {
      ctx.fillStyle = flag.accentColor;
      ctx.font = `600 20px "IBM Plex Mono", monospace`;
      ctx.fillText(flag.sublabel, w * 0.54, h * 0.69);
    }
  } else {
    // Personal / Base Camp embroidered expedition insignia
    drawEmblem(ctx, flag, w * 0.54, h * 0.42, 68);
    ctx.fillStyle = flag.secondaryColor;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `700 28px Montserrat, -apple-system, sans-serif`;
    ctx.fillText(flag.label, w * 0.54, h * 0.78);
  }

  drawFabricWeave(ctx, w, h);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  textureCache.set(flag.id, texture);

  // Progressive official logo check: if owner drops /public/logos/<id>.svg, redraw cleanly on top
  if (flag.logoAssetPath && typeof window !== "undefined") {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      ctx.fillStyle = flag.primaryColor;
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(16, 26, 34, 0.38)";
      ctx.fillRect(0, 0, 26, h);
      ctx.fillStyle = flag.accentColor;
      ctx.fillRect(26, 0, 12, h);

      const maxW = w * 0.68;
      const maxH = h * 0.58;
      const scale = Math.min(maxW / img.width, maxH / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, w * 0.54 - dw / 2, h * 0.5 - dh / 2, dw, dh);
      drawFabricWeave(ctx, w, h);
      texture.needsUpdate = true;
    };
    img.src = flag.logoAssetPath;
  }

  return texture;
}
