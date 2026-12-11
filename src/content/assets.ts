export interface AssetManifestEntry {
  name: string;
  category:
    | "3D Terrain"
    | "3D Character & Animation"
    | "3D Flags & Branding"
    | "Visuals & Fallback"
    | "Document"
    | "Personal Media";
  source: string;
  license: string;
  fileLocation: string;
  purpose: string;
  replacementStatus: "Production Ready" | "Procedural / Replaceable" | "Awaiting Owner Upload";
  replacementSpec?: string;
}

export const ASSET_MANIFEST: AssetManifestEntry[] = [
  {
    name: "Single Alpine Mountain Terrain",
    category: "3D Terrain",
    source: "Deterministic multi-octave ridged multifractal heightfield + procedural PBR normal/roughness/snow-rock splat shaders",
    license: "Original project code (MIT)",
    fileLocation: "src/components/scene/terrainMath.ts, src/components/scene/MountainTerrain.tsx, src/components/scene/TerrainMaterials.ts",
    purpose: "Continuous single alpine peak with asymmetric West (Professional) & East (Personal) faces, sculpted camp ledges, and shared base camp",
    replacementStatus: "Procedural / Replaceable",
    replacementSpec: "Drop a Blender-sculpted Draco/Meshopt-compressed GLB at public/models/alpine-mountain.glb with matching terrain height sampling.",
  },
  {
    name: "Articulated Adult Mountaineer Rig",
    category: "3D Character & Animation",
    source: "Procedural anatomical multi-joint Three.js rig (orange expedition jacket, charcoal trousers, harness, backpack, boots, ice axe, hand flag socket)",
    license: "Original project code (MIT)",
    fileLocation: "src/components/scene/MountaineerCharacter.tsx, src/components/scene/CharacterAnimationController.ts",
    purpose: "Terrain-aware walking, uphill leaning, steep climbing, arrival, flag preparation/planting, resting, and descending states",
    replacementStatus: "Procedural / Replaceable",
    replacementSpec: "Drop a rigged humanoid glTF/GLB (Mixamo/Blender skeleton with Walk, Uphill, Climb, Idle, PlantFlag clips + RightHandFlagSocket bone) at public/models/mountaineer.glb.",
  },
  {
    name: "Company & Personal Expedition Flags",
    category: "3D Flags & Branding",
    source: "High-resolution procedural canvas textures + vertex-animated wind cloth shaders",
    license: "Original design / Clean typographic brand placeholders",
    fileLocation: "src/components/scene/FlagSystem.tsx, src/components/scene/flagTextures.ts, public/logos/",
    purpose: "Wind-responsive 3D flags planted at every Professional & Personal camp",
    replacementStatus: "Procedural / Replaceable",
    replacementSpec: "Place approved official company SVG/PNG logos in public/logos/ (frontrow.svg, furlenco.svg, unlmtd.svg, yocket.svg, rapido.svg, masters-union.svg) — automatically loaded if present.",
  },
  {
    name: "Photorealistic Mountain Fallback & Progressive Poster",
    category: "Visuals & Fallback",
    source: "AI-generated high-resolution alpine sunrise visual tailored to Still Climbing palette",
    license: "Project-owned generated artwork",
    fileLocation: "public/images/mountain-fallback.jpg",
    purpose: "Immediate progressive poster while WebGL initializes & full interactive fallback when WebGL is unavailable or disabled",
    replacementStatus: "Production Ready",
  },
  {
    name: "Social Sharing Open Graph Poster",
    category: "Visuals & Fallback",
    source: "AI-generated Swiss editorial mountain poster",
    license: "Project-owned generated artwork",
    fileLocation: "public/images/og-still-climbing.jpg",
    purpose: "Open Graph & Twitter Card preview for sharing links",
    replacementStatus: "Production Ready",
  },
  {
    name: "Shivam Purohit Resume PDF",
    category: "Document",
    source: "Supplied directly by Shivam Purohit",
    license: "Owner-supplied personal document",
    fileLocation: "public/resume/Shivam-Purohit-Resume.pdf",
    purpose: "Direct resume viewing and download from top navigation, Index, Summit, and Journals",
    replacementStatus: "Production Ready",
    replacementSpec: "Replace public/resume/Shivam-Purohit-Resume.pdf whenever an updated resume is ready.",
  },
  {
    name: "Personal Photography, Audio & Project Creatives",
    category: "Personal Media",
    source: "Owner-supplied personal archive (intentionally left empty rather than using stock images or fake audio)",
    license: "Owner copyright",
    fileLocation: "public/photography/, public/audio/, public/projects/",
    purpose: "Populates The Observer gallery, The Athlete / Adventurer visuals, The Creator audio deck, and Floopee/SpaceSync/Float showcases",
    replacementStatus: "Awaiting Owner Upload",
    replacementSpec: "Drop files into public/photography/, public/audio/, or public/projects/ and add entries to src/content/personal.ts.",
  },
];
