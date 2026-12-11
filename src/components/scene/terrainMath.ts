import * as THREE from "three";
import { ALL_MILESTONES, BASE_CAMP, getMilestoneById } from "@/content/milestones";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { PERSONAL_MILESTONES } from "@/content/personal";
import { SUMMIT_CONTENT } from "@/content/summit";

// Deterministic hash-based 2D noise for consistent terrain across SSR/client/raycasting
function hash2(ix: number, iz: number): number {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function smoothstep(t: number): number {
  return t * t * (3 - 2 * t);
}

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function valueNoise2D(x: number, z: number): number {
  const ix = Math.floor(x);
  const iz = Math.floor(z);
  const fx = smoothstep(x - ix);
  const fz = smoothstep(z - iz);

  const a = hash2(ix, iz);
  const b = hash2(ix + 1, iz);
  const c = hash2(ix, iz + 1);
  const d = hash2(ix + 1, iz + 1);

  return lerp(lerp(a, b, fx), lerp(c, d, fx), fz) * 2 - 1;
}

// Multi-octave ridged multifractal noise for sharp alpine arêtes & granite crags
export function ridgedFbm(x: number, z: number, octaves = 5): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 1.0;
  let weight = 1.0;

  for (let i = 0; i < octaves; i++) {
    const n = valueNoise2D(x * freq, z * freq);
    let signal = 1.0 - Math.abs(n);
    signal *= signal;
    signal *= weight;
    weight = Math.min(1.0, Math.max(0.0, signal * 1.8));
    sum += signal * amp;
    freq *= 2.08;
    amp *= 0.48;
  }
  return sum;
}

export function fbm(x: number, z: number, octaves = 4): number {
  let sum = 0;
  let amp = 0.5;
  let freq = 1.0;
  for (let i = 0; i < octaves; i++) {
    sum += valueNoise2D(x * freq, z * freq) * amp;
    freq *= 2.02;
    amp *= 0.5;
  }
  return sum;
}

// Raw un-flattened alpine peak heightfield (single monumental mountain + flanking massif spurs)
function rawMountainHeight(x: number, z: number): number {
  // Primary central peak centered slightly back at (0, -0.6)
  const dx = x;
  const dz = z + 0.6;

  // Asymmetric West (Professional, x < 0) vs East (Personal, x > 0) profile so faces are distinct, never mirrored
  const xScale = x < 0 ? 1.04 : 0.92;
  const zScale = dz > 0 ? 0.96 : 1.18;
  const dist = Math.sqrt((dx * xScale) ** 2 + (dz * zScale) ** 2);

  // Monumental primary alpine horn shape
  const mainPeak = 13.7 * Math.exp(-Math.pow(dist / 9.2, 1.38));

  // Dramatic front-south central spine ridge (splits West & East faces cleanly)
  const centralArete =
    dz > -1.0
      ? 1.55 *
        Math.exp(-Math.pow(dx / (1.35 + Math.max(0, dz) * 0.22), 2)) *
        Math.exp(-Math.max(0, dz) / 11.5)
      : 0;

  // West face diagonal climbing ridge (Professional route shoulder)
  const westShoulderDist = Math.abs(x + 0.55 * Math.max(0, z + 0.6) + 0.4);
  const westRidge =
    x < 0.8 && z > -2.5
      ? 1.45 *
        Math.exp(-Math.pow(westShoulderDist / 2.2, 2)) *
        Math.exp(-Math.pow((z - 2.6) / 6.2, 2))
      : 0;

  // East face sculpted alpine buttress & glacial bowl (Personal route terrain)
  const eastShoulderDist = Math.abs(x - 0.58 * Math.max(0, z + 0.4) - 0.3);
  const eastRidge =
    x > -0.8 && z > -2.5
      ? 1.3 *
        Math.exp(-Math.pow(eastShoulderDist / 2.6, 2)) *
        Math.exp(-Math.pow((z - 3.2) / 6.5, 2))
      : 0;

  // Flanking distant massif shoulders (left & right cinematic framing, lower than main summit)
  const farWestPeak =
    6.8 * Math.exp(-(((x + 15.8) / 5.4) ** 2 + ((z + 4.8) / 5.8) ** 2));
  const farEastPeak =
    6.2 * Math.exp(-(((x - 16.5) / 5.6) ** 2 + ((z + 4.2) / 5.6) ** 2));
  const rearMassif =
    5.4 * Math.exp(-(((x - 2.5) / 12.0) ** 2 + ((z + 14.5) / 6.5) ** 2));

  // Shared base camp glacial moraine spur at front center (0, 9.0)
  const baseSpur =
    1.15 * Math.exp(-((x / 4.2) ** 2 + ((z - 9.0) / 3.4) ** 2));

  // Multi-scale ridged geological detail (scaled down near summit & valleys for crisp silhouettes)
  const mountainMask = Math.min(1.0, (mainPeak + farWestPeak + farEastPeak) / 4.2);
  const ridgeDetail =
    (ridgedFbm(x * 0.14 + 3.1, z * 0.14 - 1.7, 5) - 0.42) * 2.15 * mountainMask;
  const fineCrags =
    fbm(x * 0.42 - 5.2, z * 0.42 + 2.4, 3) * 0.42 * mountainMask;

  // Glacial valley floor undulation
  const valleyUndulation = fbm(x * 0.08, z * 0.08, 3) * 0.35;

  const h =
    mainPeak +
    centralArete +
    westRidge +
    eastRidge +
    farWestPeak +
    farEastPeak +
    rearMassif +
    baseSpur +
    ridgeDetail +
    fineCrags +
    valleyUndulation;

  return Math.max(-0.6, h);
}

// Precompute target ledge heights for every camp once so ledges are smooth, natural alpine shelves
const CAMP_LEDGES = ALL_MILESTONES.map((m) => ({
  x: m.coords.x,
  z: m.coords.z,
  r: m.coords.ledgeRadius,
  targetH: rawMountainHeight(m.coords.x, m.coords.z),
}));

/**
 * Deterministic continuous mountain heightfield including sculpted natural camp ledges.
 * Shared across terrain mesh, route splines, mountaineer contact, and flag grounding.
 */
export function getMountainHeight(x: number, z: number): number {
  let h = rawMountainHeight(x, z);

  for (let i = 0; i < CAMP_LEDGES.length; i++) {
    const ledge = CAMP_LEDGES[i];
    const dx = x - ledge.x;
    const dz = z - ledge.z;
    const d2 = dx * dx + dz * dz;
    const outer = ledge.r * 1.8;
    if (d2 < outer * outer) {
      const d = Math.sqrt(d2);
      const t = Math.max(0, Math.min(1, 1 - d / outer));
      const blend = t * t * (3 - 2 * t) * 0.82; // Keep slight organic slope (82% flattened)
      h = lerp(h, ledge.targetH, blend);
    }
  }

  return h;
}

/**
 * Computes normalized terrain surface normal at (x, z) via central finite differences.
 */
export function getMountainNormal(x: number, z: number, out = new THREE.Vector3()): THREE.Vector3 {
  const eps = 0.14;
  const hL = getMountainHeight(x - eps, z);
  const hR = getMountainHeight(x + eps, z);
  const hD = getMountainHeight(x, z - eps);
  const hU = getMountainHeight(x, z + eps);

  out.set(hL - hR, 2 * eps, hD - hU).normalize();
  return out;
}

/**
 * Returns surface slope angle in radians (0 = flat, PI/2 = vertical cliff).
 */
export function getTerrainSlope(x: number, z: number): number {
  const n = getMountainNormal(x, z);
  return Math.acos(Math.max(-1, Math.min(1, n.y)));
}

/**
 * Helper returning grounded 3D position for a milestone center or flag anchor.
 */
export function getMilestoneWorldPosition(
  milestoneId: string,
  useFlagOffset = false
): THREE.Vector3 {
  const m = getMilestoneById(milestoneId) ?? BASE_CAMP;
  const x = m.coords.x + (useFlagOffset ? m.coords.flagOffset[0] : 0);
  const z = m.coords.z + (useFlagOffset ? m.coords.flagOffset[1] : 0);
  const y = getMountainHeight(x, z);
  return new THREE.Vector3(x, y, z);
}

/**
 * Generates terrain-conforming waypoints for a full climbing route spline.
 */
export function getRouteSplinePoints(
  route: "professional" | "personal",
  includeUnexploredSummitTail = false
): THREE.Vector3[] {
  const ordered =
    route === "professional"
      ? PROFESSIONAL_MILESTONES
      : [BASE_CAMP, ...PERSONAL_MILESTONES];

  const controlPts: THREE.Vector3[] = ordered.map((m) => {
    const y = getMountainHeight(m.coords.x, m.coords.z) + 0.08;
    return new THREE.Vector3(m.coords.x, y, m.coords.z);
  });

  if (includeUnexploredSummitTail) {
    const last = ordered[ordered.length - 1];
    const midX = lerp(last.coords.x, SUMMIT_CONTENT.coords.x, 0.55);
    const midZ = lerp(last.coords.z, SUMMIT_CONTENT.coords.z, 0.55);
    controlPts.push(
      new THREE.Vector3(midX, getMountainHeight(midX, midZ) + 0.08, midZ)
    );
    const nearX = lerp(last.coords.x, SUMMIT_CONTENT.coords.x, 0.86);
    const nearZ = lerp(last.coords.z, SUMMIT_CONTENT.coords.z, 0.86);
    controlPts.push(
      new THREE.Vector3(nearX, getMountainHeight(nearX, nearZ) + 0.08, nearZ)
    );
  }

  const curve = new THREE.CatmullRomCurve3(controlPts, false, "catmullrom", 0.35);
  const sampled = curve.getPoints(90);

  // Re-project every sampled point onto the exact terrain surface so the line hugs the rock/snow
  return sampled.map(
    (p) => new THREE.Vector3(p.x, getMountainHeight(p.x, p.z) + 0.07, p.z)
  );
}

/**
 * Builds a realistic terrain-conforming travel spline between any two camps.
 * If switching across mountain faces (Professional <-> Personal), routes through Shared Base Camp
 * for spatial continuity so the mountaineer never teleports across the ridge.
 */
export function buildTravelCurve(
  fromId: string,
  toId: string
): THREE.CatmullRomCurve3 {
  const from = getMilestoneById(fromId) ?? BASE_CAMP;
  const to = getMilestoneById(toId) ?? BASE_CAMP;

  const waypoints: THREE.Vector3[] = [];
  const pushCamp = (id: string) => {
    const p = getMilestoneWorldPosition(id, false);
    waypoints.push(p);
  };

  if (from.id === to.id) {
    const p = getMilestoneWorldPosition(to.id, false);
    return new THREE.CatmullRomCurve3([p.clone(), p.clone().add(new THREE.Vector3(0.01, 0, 0.01))]);
  }

  const isProList = PROFESSIONAL_MILESTONES.map((m) => m.id);
  const isPerList = [BASE_CAMP.id, ...PERSONAL_MILESTONES.map((m) => m.id)];

  const fromInPro = isProList.includes(from.id);
  const toInPro = isProList.includes(to.id);
  const fromInPer = isPerList.includes(from.id);
  const toInPer = isPerList.includes(to.id);

  if (fromInPro && toInPro) {
    const i1 = isProList.indexOf(from.id);
    const i2 = isProList.indexOf(to.id);
    const step = i2 > i1 ? 1 : -1;
    // Condense very distant climbs to at most 3 intermediate ridges for crisp pacing
    if (Math.abs(i2 - i1) <= 3) {
      for (let i = i1; i !== i2 + step; i += step) pushCamp(isProList[i]);
    } else {
      pushCamp(isProList[i1]);
      pushCamp(isProList[Math.round((i1 + i2) / 2)]);
      pushCamp(isProList[i2]);
    }
  } else if (fromInPer && toInPer) {
    const i1 = isPerList.indexOf(from.id);
    const i2 = isPerList.indexOf(to.id);
    const step = i2 > i1 ? 1 : -1;
    if (Math.abs(i2 - i1) <= 3) {
      for (let i = i1; i !== i2 + step; i += step) pushCamp(isPerList[i]);
    } else {
      pushCamp(isPerList[i1]);
      pushCamp(isPerList[Math.round((i1 + i2) / 2)]);
      pushCamp(isPerList[i2]);
    }
  } else {
    // Switching between faces: traverse via Shared Base Camp for spatial continuity
    pushCamp(from.id);
    pushCamp(BASE_CAMP.id);
    pushCamp(to.id);
  }

  // Subdivide and snap every control point to exact mountain height
  const rough = new THREE.CatmullRomCurve3(waypoints, false, "catmullrom", 0.35);
  const dense = rough.getPoints(Math.max(18, waypoints.length * 10)).map(
    (p) => new THREE.Vector3(p.x, getMountainHeight(p.x, p.z), p.z)
  );

  return new THREE.CatmullRomCurve3(dense, false, "catmullrom", 0.25);
}
