# Asset Manifest — STILL CLIMBING.

This manifest tracks every visual, 3D, branding, document, and personal media asset used in the portfolio, along with its source, license, location, and replacement status.

| Asset Name | Category | Source | License | File Location | Purpose | Status |
|---|---|---|---|---|---|---|
| Single Alpine Mountain Terrain | 3D Terrain | Deterministic multi-octave ridged multifractal heightfield + procedural PBR normal/roughness/bump maps & slope-altitude rock/snow shading | Original project code (MIT) | `src/components/scene/terrainMath.ts`, `MountainTerrain.tsx`, `TerrainMaterials.ts` | Continuous single alpine peak with asymmetric West (Professional) & East (Personal) faces, sculpted camp ledges, and shared base camp | Procedural / Replaceable |
| Articulated Adult Mountaineer Rig | 3D Character & Animation | Procedural anatomical multi-joint Three.js rig (orange technical expedition jacket, charcoal trousers, slate-blue pack, harness, climbing boots, ice axe, goggles) | Original project code (MIT) | `src/components/scene/MountaineerCharacter.tsx` | Terrain-aware walking, uphill lean, steep climbing, arrival, physical flag planting, resting, and descending states | Procedural / Replaceable |
| Company & Personal Expedition Flags | 3D Flags & Branding | High-DPI procedural woven-fabric canvas textures + custom embroidered personal insignia + vertex-animated wind cloth shader | Original project code / Clean typographic brand placeholders | `src/components/scene/FlagSystem.tsx`, `flagTextures.ts`, `public/logos/` | Grounded wind-responsive flags planted at every Professional & Personal camp | Procedural / Replaceable |
| Sunrise Sky Dome, Sun Disc & Cloud System | 3D Atmosphere | Custom GLSL sunrise sky shader, solar corona disc, exponential fog, procedural soft mist sprites | Original project code (MIT) | `AtmosphericEnvironment.tsx`, `SunriseLighting.tsx`, `CloudSystem.tsx` | Warm `#FF7628 → #FFB647` sunrise lighting, glacier shadows, and summit cloud veil | Production Ready |
| Photorealistic Mountain Fallback & Poster | Visuals & Fallback | AI-generated high-resolution alpine sunrise artwork tailored to Still Climbing palette | Project-owned generated asset | `public/images/mountain-fallback.jpg` | Immediate progressive poster while WebGL initializes & full interactive fallback when WebGL is unavailable | Production Ready |
| Social Sharing Open Graph Image | Visuals & Fallback | AI-generated Swiss editorial mountain poster (`STILL CLIMBING. / SHIVAM PUROHIT / ONE MOUNTAIN. TWO ROUTES.`) | Project-owned generated asset | `public/images/og-still-climbing.jpg` | Open Graph & Twitter card social preview | Production Ready |
| Shivam Purohit Resume PDF | Document | Supplied directly by Shivam Purohit | Owner personal document | `public/resume/Shivam-Purohit-Resume.pdf` | Resume viewer & direct download across site | Production Ready |
| Personal Photography, Audio & Project Media | Personal Media | Owner archive (intentionally left empty rather than using stock photos or fake tracks) | Owner copyright | `public/photography/`, `public/audio/`, `public/projects/` | Exhibition photography gallery, non-autoplaying audio deck, and Floopee/SpaceSync/Float visuals | Awaiting Owner Upload |

---

## Upgrade & Replacement Specifications

Because Blender and external paid 3D libraries were not installed in the build environment, the 3D mountain and mountaineer were engineered with high-resolution procedural PBR terrain and an articulated multi-joint human rig so the entire experience works out of the box with zero missing files. You can upgrade any asset seamlessly:

1. **Official Company Logos (`public/logos/`)**:
   - Place approved SVG or transparent PNG logos at:
     - `public/logos/frontrow.svg`
     - `public/logos/furlenco.svg`
     - `public/logos/unlmtd.svg`
     - `public/logos/yocket.svg`
     - `public/logos/rapido.svg`
     - `public/logos/masters-union.svg`
   - `flagTextures.ts` automatically detects and renders them onto the waving 3D flag cloth when present; otherwise it renders crisp, brand-colored typographic expedition flags.

2. **Optional Sculpted Blender Terrain GLB (`public/models/alpine-mountain.glb`)**:
   - Single continuous mesh (~48m × 48m footprint, peak height ~13.8m centered at `(0, 0, -0.6)`), Draco/Meshopt compressed, KTX2/WebP 2K PBR rock & snow textures, gentle ledges at the coordinates defined in `src/content/professional.ts` and `src/content/personal.ts`.

3. **Optional External Rigged Mountaineer GLB (`public/models/mountaineer.glb`)**:
   - Humanoid adult rig (~1.8m native scale), orange technical jacket / charcoal trousers / pack / ice axe, skeletal animation clips (`Idle`, `Turn`, `Walk`, `WalkUphill`, `ClimbSteep`, `Descend`, `PrepareFlag`, `PlantFlag`, `Rest`) + right-hand attachment bone (`RightHandFlagSocket`) wired into `Three.js AnimationMixer`.

4. **Owner Media Uploads**:
   - **Photography**: Place `.jpg`/`.webp` images in `public/photography/` and add entries to `photos` in `src/content/personal.ts` (`observer`, `athlete`, `adventurer`).
   - **Music / AI Audio**: Place owned `.mp3`/`.wav` tracks in `public/audio/` and register in `audioTracks` under `creator` in `src/content/personal.ts`.
   - **Editable Draft Reflections**: Field notes marked with `isDraft: true` in `src/content/professional.ts` and `src/content/personal.ts` are flagged visibly as `Editable Draft` until replaced with Shivam's confirmed personal reflections.
