import type { PersonalMilestone } from "./types";

export const PERSONAL_MILESTONES: PersonalMilestone[] = [
  {
    id: "athlete",
    slug: "athlete",
    route: "personal",
    campNumber: "EXPLORER 01",
    chapterTitle: "The Athlete",
    theme: "Basketball & Competitive Sport",
    tagline: "Leadership forged on the court, tempo carried into work.",
    elevationLabel: "EAST FACE · EXPLORER 01",
    overview:
      "Sport has been my longest-running classroom in teamwork, composure under pressure, and leading from the front — from captaining school and college basketball teams to competing in state-level tournaments and corporate cricket leagues.",
    verifiedHighlights: [
      "Captained both school and college basketball teams across zonal-level tournaments.",
      "4th position in the UPBA Youth (U16) Basketball State Competition.",
      "4th position in the CBSE Cluster Sports Competition.",
      "Active participant in corporate cricket leagues.",
    ],
    editorialPrompt:
      "Add real basketball match photographs and personal sports memories in public/photography/ and src/content/personal.ts.",
    editableSections: [
      {
        heading: "Leadership Through Sport",
        guidance:
          "Space ready for personal reflections on captaining teams, managing momentum swings, and translating court awareness into team leadership.",
        isDraftPlaceholder: true,
      },
      {
        heading: "Sports Gallery",
        guidance:
          "Add actual basketball or corporate cricket photos under public/photography/athlete/ — kept clean until your own photographs are supplied.",
        isDraftPlaceholder: true,
      },
    ],
    photos: [],
    fieldNote: {
      text: "Captaining a basketball team teaches you fast that effort is contagious, clarity beats volume, and you are only as strong as how well your five move together.",
      isDraft: true,
      draftPrompt:
        "Editable draft — replace with a favourite tournament memory or reflection.",
    },
    connections: [
      {
        targetSlug: "foundations",
        targetRoute: "professional",
        targetTitle: "Base Camp 00 — The Foundations",
        bridgeNote:
          "School and college captaincy laid the groundwork for leading teams in professional roles.",
      },
      {
        targetSlug: "rapido",
        targetRoute: "professional",
        targetTitle: "Camp 05 — Scaling Ecosystems (Rapido)",
        bridgeNote:
          "Reading dynamic marketplace shifts draws on the same situational awareness built in competitive sport.",
      },
    ],
    flag: {
      id: "athlete",
      label: "ATHLETE",
      sublabel: "BASKETBALL",
      primaryColor: "#243D4D",
      secondaryColor: "#EAE6DC",
      accentColor: "#FF7628",
      emblemType: "basketball",
    },
    coords: {
      x: 3.7,
      z: 7.0,
      ledgeRadius: 1.25,
      flagOffset: [0.65, -0.25],
      cameraPosition: [7.6, 5.4, 12.2],
      cameraTarget: [3.5, 3.2, 6.6],
      journalCameraPosition: [9.0, 5.5, 12.6],
      journalCameraTarget: [2.2, 3.2, 6.4],
    },
  },
  {
    id: "fan",
    slug: "fan",
    route: "personal",
    campNumber: "EXPLORER 02",
    chapterTitle: "The Fan",
    theme: "Manchester United",
    tagline: "Loyalty, belief, resilience, and football culture.",
    elevationLabel: "EAST FACE · EXPLORER 02",
    overview:
      "A long-standing supporter of Manchester United — following the club through eras of dominance, transition, heartbreak, and renewal. Football is where emotion, identity, community, and patience collide.",
    verifiedHighlights: [
      "Long-standing Manchester United supporter.",
      "Deep appreciation for club heritage, resilience, and the emotional arc of supporting a team through every cycle.",
    ],
    editorialPrompt:
      "Populate memorable matches, personal anecdotes, and supporter memorabilia in src/content/personal.ts.",
    editableSections: [
      {
        heading: "My Relationship With the Club",
        guidance:
          "Editable field ready for how you became a Manchester United supporter and what following the club means to you.",
        isDraftPlaceholder: true,
      },
      {
        heading: "Memorable Football Moments & Anecdotes",
        guidance:
          "Add your own unforgettable matches, watch-along memories, or photographs here (no fabricated match stories displayed).",
        isDraftPlaceholder: true,
      },
    ],
    photos: [],
    fieldNote: {
      text: "Supporting a club across seasons teaches patience, perspective, and loyalty when outcomes aren't guaranteed.",
      isDraft: true,
      draftPrompt:
        "Editable draft — share your own Manchester United reflection or favourite football memory.",
    },
    connections: [
      {
        targetSlug: "furlenco-growth",
        targetRoute: "professional",
        targetTitle: "Camp 03 — Owning Growth (Furlenco)",
        bridgeNote:
          "Understanding passionate communities and long-term loyalty echoes how strong consumer brands earn advocacy.",
      },
    ],
    flag: {
      id: "fan",
      label: "THE FAN",
      sublabel: "UNITED",
      primaryColor: "#7B2424",
      secondaryColor: "#EAE6DC",
      accentColor: "#FFB647",
      emblemType: "supporter",
    },
    coords: {
      x: 5.8,
      z: 4.9,
      ledgeRadius: 1.25,
      flagOffset: [0.65, -0.2],
      cameraPosition: [9.8, 6.8, 10.2],
      cameraTarget: [5.4, 4.6, 4.6],
      journalCameraPosition: [11.2, 7.0, 10.6],
      journalCameraTarget: [4.0, 4.6, 4.4],
    },
  },
  {
    id: "storyteller",
    slug: "storyteller",
    route: "personal",
    campNumber: "EXPLORER 03",
    chapterTitle: "The Storyteller",
    theme: "Cinema, Characters & Narrative",
    tagline: "How great stories shape perspective, taste, and communication.",
    elevationLabel: "EAST FACE · EXPLORER 03",
    overview:
      "Cinema is more than entertainment to me — it is a study in human motivation, tension, character arcs, pacing, and visual restraint. The way a scene reveals subtext directly influences how I communicate ideas and frame strategy.",
    verifiedHighlights: [
      "Passionate student of movies, character writing, and narrative construction.",
      "Draws from cinematic pacing and empathy when shaping brand positioning and business storytelling.",
    ],
    editorialPrompt:
      "Add your curated list of favourite films, character studies, and personal recommendations in src/content/personal.ts.",
    editableSections: [
      {
        heading: "Curated Film Shelf",
        guidance:
          "Structured cinema cards ready for your favourite films, directors, and one-line reflections — kept empty rather than showing invented recommendations.",
        isDraftPlaceholder: true,
      },
      {
        heading: "On Narrative Craft",
        guidance:
          "Add notes on specific scenes, dialogues, or character arcs that left a lasting imprint on how you think.",
        isDraftPlaceholder: true,
      },
    ],
    fieldNote: {
      text: "Great cinema never over-explains; it earns emotion through precision and restraint — the exact qualities I aim for in product narratives and leadership communication.",
      isDraft: true,
      draftPrompt:
        "Editable draft — personalize with films or storytellers that shaped your taste.",
    },
    connections: [
      {
        targetSlug: "furlenco-growth",
        targetRoute: "professional",
        targetTitle: "Camp 03 — Owning Growth (Furlenco)",
        bridgeNote:
          "Storytelling sharpens marketing, product positioning, and how teams rally behind a clear narrative.",
      },
    ],
    flag: {
      id: "storyteller",
      label: "STORYTELLER",
      sublabel: "CINEMA",
      primaryColor: "#1E3342",
      secondaryColor: "#EAE6DC",
      accentColor: "#9CAFB8",
      emblemType: "cinema",
    },
    coords: {
      x: 4.5,
      z: 3.5,
      ledgeRadius: 1.2,
      flagOffset: [0.6, -0.2],
      cameraPosition: [8.6, 8.0, 8.6],
      cameraTarget: [4.2, 6.0, 3.3],
      journalCameraPosition: [10.0, 8.2, 9.0],
      journalCameraTarget: [2.8, 6.0, 3.1],
    },
  },
  {
    id: "creator",
    slug: "creator",
    aliases: ["music"],
    route: "personal",
    campNumber: "EXPLORER 04",
    chapterTitle: "The Creator",
    theme: "Rap, Music & AI Audio Experiments",
    tagline: "Rhythm, lyricism, and creative experimentation with sound.",
    elevationLabel: "EAST FACE · EXPLORER 04",
    overview:
      "Music — especially rap, rhythm, and modern AI-assisted sound experiments — is an outlet for creative play. It keeps my curiosity sharp around cadence, structure, and emerging creative tools.",
    verifiedHighlights: [
      "Creative interest in rap, music composition, and AI-generated music experiments.",
      "Built-in non-autoplaying audio deck ready to showcase original tracks and owned experiments.",
    ],
    editorialPrompt:
      "Drop owned MP3/WAV files into public/audio/ and register them in audioTracks inside src/content/personal.ts to activate live playback.",
    editableSections: [
      {
        heading: "Listening Deck & Creative Notes",
        guidance:
          "Audio playback supports track artwork, context notes, and play/pause/seek controls (never autoplays). Add owned audio files to public/audio/ to publish tracks.",
        isDraftPlaceholder: true,
      },
    ],
    audioTracks: [],
    fieldNote: {
      text: "Writing bars and testing AI music tools sit at an exciting intersection of personal voice and new technology — the same curiosity that draws me to modern product building.",
      isDraft: true,
      draftPrompt:
        "Editable draft — replace with your own reflection on rap, lyricism, or AI music experiments.",
    },
    connections: [
      {
        targetSlug: "masters-union",
        targetRoute: "professional",
        targetTitle: "Camp 06 — Connecting the Dots (Masters' Union)",
        bridgeNote:
          "Experimenting hands-on with AI creative workflows mirrors my focus on emerging technology and business.",
      },
    ],
    flag: {
      id: "creator",
      label: "CREATOR",
      sublabel: "SOUND",
      primaryColor: "#2C4657",
      secondaryColor: "#EAE6DC",
      accentColor: "#FFB647",
      emblemType: "soundwave",
    },
    coords: {
      x: 5.6,
      z: 2.0,
      ledgeRadius: 1.15,
      flagOffset: [0.58, -0.18],
      cameraPosition: [9.6, 9.2, 7.0],
      cameraTarget: [5.2, 7.2, 1.8],
      journalCameraPosition: [11.0, 9.4, 7.4],
      journalCameraTarget: [3.8, 7.2, 1.7],
    },
  },
  {
    id: "observer",
    slug: "observer",
    aliases: ["photography"],
    route: "personal",
    campNumber: "EXPLORER 05",
    chapterTitle: "The Observer",
    theme: "Photography",
    tagline: "Paying attention to light, framing, and quiet human moments.",
    elevationLabel: "EAST FACE · EXPLORER 05",
    overview:
      "Photography trains the eye to pause and notice what everyone else walks past — composition, geometry, light, and unscripted human expression. That habit of observation carries straight into how I study customers and products.",
    verifiedHighlights: [
      "Photography enthusiast drawn to framing, light, and documentary observation.",
      "Minimal exhibition gallery and full-screen lightbox ready for original photographs and collection stories.",
    ],
    editorialPrompt:
      "Place your original photographs in public/photography/ and list them in photos[] inside src/content/personal.ts. Stock images are intentionally excluded.",
    editableSections: [
      {
        heading: "Exhibition Archive",
        guidance:
          "Ready for original collections with full-screen lightbox viewing, captions, and contextual stories once your photographs are uploaded.",
        isDraftPlaceholder: true,
      },
    ],
    photos: [],
    fieldNote: {
      text: "Good photography and good customer discovery begin with the same discipline: slow down, watch closely, and resist imposing your assumptions on the frame.",
      isDraft: true,
      draftPrompt:
        "Editable draft — update with what draws you to pick up a camera.",
    },
    connections: [
      {
        targetSlug: "frontrow",
        targetRoute: "professional",
        targetTitle: "Camp 01 — Understanding People (FrontRow)",
        bridgeNote:
          "Close observation connects visual framing with listening deeply to customers.",
      },
      {
        targetSlug: "yocket",
        targetRoute: "professional",
        targetTitle: "Camp 04 — Solving Complexity (Yocket)",
        bridgeNote:
          "Customer research across 100+ students relied on noticing patterns beneath surface answers.",
      },
    ],
    flag: {
      id: "observer",
      label: "OBSERVER",
      sublabel: "PHOTOGRAPHY",
      primaryColor: "#182B36",
      secondaryColor: "#EAE6DC",
      accentColor: "#9CAFB8",
      emblemType: "camera",
    },
    coords: {
      x: 3.4,
      z: 1.8,
      ledgeRadius: 1.15,
      flagOffset: [0.55, -0.18],
      cameraPosition: [7.4, 10.3, 6.6],
      cameraTarget: [3.2, 8.4, 1.6],
      journalCameraPosition: [8.8, 10.5, 7.0],
      journalCameraTarget: [1.9, 8.4, 1.5],
    },
  },
  {
    id: "adventurer",
    slug: "adventurer",
    route: "personal",
    campNumber: "EXPLORER 06",
    chapterTitle: "The Adventurer",
    theme: "Trekking & The Outdoors",
    tagline: "Three major treks, open trails, and the origin of this mountain metaphor.",
    elevationLabel: "EAST FACE · EXPLORER 06",
    overview:
      "The mountain metaphor at the heart of this portfolio is rooted in real miles on the trail. Completing three major trekking expeditions reinforced my appreciation for preparation, pacing, adaptability, and staying steady when the ascent steepens.",
    verifiedHighlights: [
      "Completed three major trekking expeditions.",
      "Deep affinity for outdoor exploration, mountains, and travelling to unfamiliar terrain.",
    ],
    editorialPrompt:
      "Add verified expedition names, dates, altitudes, notes, and your own trekking photographs in src/content/personal.ts and public/photography/trekking/.",
    editableSections: [
      {
        heading: "Three Major Expeditions — Logbook",
        guidance:
          "Structured expedition entries ready for the actual trail names, regions, altitudes, and photographs from your three treks (never invented).",
        isDraftPlaceholder: true,
      },
    ],
    photos: [],
    fieldNote: {
      text: "On a steep trail, you never conquer the whole mountain in one look. You focus on steady footing, breathing, and the next ridge ahead.",
      isDraft: true,
      draftPrompt:
        "Editable draft — replace with a personal memory from one of your three trekking expeditions.",
    },
    connections: [
      {
        targetSlug: "yocket",
        targetRoute: "professional",
        targetTitle: "Camp 04 — Solving Complexity (Yocket)",
        bridgeNote:
          "Persistence and calm adaptation on mountain trails mirror working through complex operational puzzles.",
      },
    ],
    flag: {
      id: "adventurer",
      label: "ADVENTURER",
      sublabel: "TREKKING",
      primaryColor: "#264653",
      secondaryColor: "#EAE6DC",
      accentColor: "#FF7628",
      emblemType: "alpine",
    },
    coords: {
      x: 3.9,
      z: 0.7,
      ledgeRadius: 1.1,
      flagOffset: [0.5, -0.16],
      cameraPosition: [7.8, 11.7, 5.4],
      cameraTarget: [3.6, 9.9, 0.6],
      journalCameraPosition: [9.2, 11.9, 5.8],
      journalCameraTarget: [2.2, 9.9, 0.5],
    },
  },
  {
    id: "experimenter",
    slug: "experimenter",
    aliases: ["projects"],
    route: "personal",
    campNumber: "EXPLORER 07",
    chapterTitle: "The Experimenter",
    theme: "Ventures, Products & Creative Builds",
    tagline: "Testing ideas in the wild — from consumer brands to matchmaking platforms.",
    elevationLabel: "EAST FACE · EXPLORER 07",
    overview:
      "Outside formal roles, I enjoy taking rough observations and turning them into tangible brand concepts, product explorations, and entrepreneurial experiments — learning fastest by building.",
    verifiedHighlights: [
      "Explored independent consumer brand and digital product concepts including Floopee, SpaceSync, and Float.",
      "Each entry below clearly distinguishes concept vs. experiment stage with zero invented traction.",
    ],
    editorialPrompt:
      "Add live URLs, product screenshots in public/projects/, and updated build milestones in src/content/personal.ts.",
    editableSections: [],
    projects: [
      {
        id: "floopee",
        name: "Floopee",
        status: "Experiment",
        tagline: "Creative lamp-brand experiment exploring product presentation and consumer branding.",
        problem:
          "Home lighting and desk lamps in the accessible consumer tier often feel utilitarian and generic rather than expressive design objects.",
        idea:
          "Build a playful, design-forward lamp brand centered on memorable product presentation, strong visual identity, and direct customer interaction.",
        explored:
          "Explored brand identity, product presentation, customer interaction touchpoints, and early entrepreneurial execution mechanics.",
        role: "Founder / Builder — brand positioning, presentation & customer exploration",
        learning: {
          text: "Physical consumer experiments quickly sharpen your instincts on merchandising, perceived value, and what makes someone stop scrolling.",
          isDraft: true,
          draftPrompt: "Editable learning note — add your concrete takeaway from Floopee.",
        },
      },
      {
        id: "spacesync",
        name: "SpaceSync",
        status: "Concept",
        tagline: "Flatmate compatibility and matchmaking platform focused on people, not just rooms.",
        problem:
          "Urban renters typically search for shared flats purely by rent and location, leading to frequent lifestyle friction once people move in together.",
        idea:
          "Flip the flat-hunt experience to match compatible flatmates first — aligning routines, habits, and living preferences alongside housing discovery.",
        explored:
          "Mapped the compatibility problem space, user pain points in urban shared living, and core matchmaking product mechanics.",
        role: "Product Concept & Strategy",
        learning: {
          text: "Marketplace ideas live or die on solving the emotional trust barrier, not just listing inventory.",
          isDraft: true,
          draftPrompt: "Editable learning note — add your key insight or prototype link for SpaceSync.",
        },
      },
      {
        id: "float",
        name: "Float",
        status: "Concept",
        tagline: "Rental furniture brand concept exploring flexible, full-home living solutions.",
        problem:
          "Mobile urban professionals face high upfront costs and rigid commitments when furnishing an entire apartment for 1–3 year stays.",
        idea:
          "A cohesive rental furniture brand concept oriented around flexible, full-home packages designed for modern urban mobility.",
        explored:
          "Explored full-home value proposition, assortment bundling, and commercial dynamics informed by direct category and subscription experience.",
        role: "Brand & Business Concept",
        learning: {
          text: "Combining category economics with brand clarity is essential in asset-heavy consumer categories.",
          isDraft: true,
          draftPrompt: "Editable learning note — add your specific takeaways or concept visuals for Float.",
        },
      },
    ],
    fieldNote: {
      text: "Building small concepts keeps my builder muscle honest. Even when an idea stays an experiment, it sharpens how I spot customer pain and structure a business.",
      isDraft: true,
      draftPrompt:
        "Editable draft — update with your personal philosophy on side builds and experiments.",
    },
    connections: [
      {
        targetSlug: "furlenco-category",
        targetRoute: "professional",
        targetTitle: "Camp 02 — Learning to Build (Furlenco)",
        bridgeNote:
          "Understanding furniture utilization and subscription economics informs consumer concepts like Float.",
      },
      {
        targetSlug: "masters-union",
        targetRoute: "professional",
        targetTitle: "Camp 06 — Connecting the Dots (Masters' Union)",
        bridgeNote:
          "Entrepreneurial experiments feed directly into venture-building and product strategy at Masters' Union.",
      },
    ],
    flag: {
      id: "experimenter",
      label: "BUILDER",
      sublabel: "EXPERIMENTS",
      primaryColor: "#182B36",
      secondaryColor: "#EAE6DC",
      accentColor: "#FF7628",
      emblemType: "builder",
    },
    coords: {
      x: 2.0,
      z: 0.45,
      ledgeRadius: 1.05,
      flagOffset: [0.48, -0.15],
      cameraPosition: [5.9, 12.8, 4.8],
      cameraTarget: [1.8, 11.2, 0.4],
      journalCameraPosition: [7.2, 13.0, 5.2],
      journalCameraTarget: [0.6, 11.2, 0.3],
    },
  },
];
