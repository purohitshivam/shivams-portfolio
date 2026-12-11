import * as THREE from "three";

/**
 * Generates high-resolution procedural PBR normal and roughness maps for alpine rock and wind-swept snow.
 * Runs entirely on the client using offscreen HTMLCanvasElement so no external heavy texture files block load.
 */
export function createAlpinePBRTextures(): {
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;

  // Deterministic pseudo-random helper
  let seed = 4219;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Height buffer for micro rock strata + snow wind-sastrugi ripples
  const heightBuf = new Float32Array(size * size);
  const grid = 16;
  const coarse = new Float32Array(grid * grid);
  for (let i = 0; i < coarse.length; i++) coarse[i] = rand();

  const sampleCoarse = (u: number, v: number, freq: number) => {
    const x = ((u * freq) % grid + grid) % grid;
    const y = ((v * freq) % grid + grid) % grid;
    const x0 = Math.floor(x);
    const y0 = Math.floor(y);
    const x1 = (x0 + 1) % grid;
    const y1 = (y0 + 1) % grid;
    const fx = x - x0;
    const fy = y - y0;
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);

    const v00 = coarse[y0 * grid + x0];
    const v10 = coarse[y0 * grid + x1];
    const v01 = coarse[y1 * grid + x0];
    const v11 = coarse[y1 * grid + x1];

    return (
      (v00 * (1 - sx) + v10 * sx) * (1 - sy) +
      (v01 * (1 - sx) + v11 * sx) * sy
    );
  };

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const v = y / size;
      // Layered rock striations + fine grit
      const n1 = sampleCoarse(u, v, 4);
      const n2 = sampleCoarse(u * 2.1 + 0.3, v * 1.4, 8) * 0.5;
      const n3 = sampleCoarse(u * 5.2, v * 4.7, 16) * 0.25;
      const strata = Math.sin((v * 18 + n1 * 2.2) * Math.PI * 2) * 0.08;
      const grit = (rand() - 0.5) * 0.06;
      heightBuf[y * size + x] = Math.max(
        0,
        Math.min(1, (n1 + n2 + n3) / 1.75 + strata + grit)
      );
    }
  }

  // 1. Normal map canvas
  const normalCanvas = document.createElement("canvas");
  normalCanvas.width = size;
  normalCanvas.height = size;
  const nCtx = normalCanvas.getContext("2d")!;
  const nImg = nCtx.createImageData(size, size);

  // 2. Roughness map canvas
  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d")!;
  const rImg = rCtx.createImageData(size, size);

  // 3. Bump map canvas
  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext("2d")!;
  const bImg = bCtx.createImageData(size, size);

  const strength = 3.2;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const xl = (x - 1 + size) % size;
      const xr = (x + 1) % size;
      const yu = (y - 1 + size) % size;
      const yd = (y + 1) % size;

      const hC = heightBuf[y * size + x];
      const dx = (heightBuf[y * size + xr] - heightBuf[y * size + xl]) * strength;
      const dy = (heightBuf[yd * size + x] - heightBuf[yu * size + x]) * strength;

      const nx = -dx;
      const ny = -dy;
      const nz = 1.0;
      const invLen = 1 / Math.sqrt(nx * nx + ny * ny + nz * nz);

      const idx = (y * size + x) * 4;
      nImg.data[idx] = Math.round(((nx * invLen) * 0.5 + 0.5) * 255);
      nImg.data[idx + 1] = Math.round(((ny * invLen) * 0.5 + 0.5) * 255);
      nImg.data[idx + 2] = Math.round(((nz * invLen) * 0.5 + 0.5) * 255);
      nImg.data[idx + 3] = 255;

      // Roughness: natural matte alpine rock & crystalline snow variation (0.62 - 0.94)
      const roughVal = Math.round((0.64 + hC * 0.3) * 255);
      rImg.data[idx] = roughVal;
      rImg.data[idx + 1] = roughVal;
      rImg.data[idx + 2] = roughVal;
      rImg.data[idx + 3] = 255;

      const bVal = Math.round(hC * 255);
      bImg.data[idx] = bVal;
      bImg.data[idx + 1] = bVal;
      bImg.data[idx + 2] = bVal;
      bImg.data[idx + 3] = 255;
    }
  }

  nCtx.putImageData(nImg, 0, 0);
  rCtx.putImageData(rImg, 0, 0);
  bCtx.putImageData(bImg, 0, 0);

  const configureTex = (canvas: HTMLCanvasElement) => {
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(10, 10);
    tex.anisotropy = 4;
    tex.needsUpdate = true;
    return tex;
  };

  return {
    normalMap: configureTex(normalCanvas),
    roughnessMap: configureTex(roughCanvas),
    bumpMap: configureTex(bumpCanvas),
  };
}
