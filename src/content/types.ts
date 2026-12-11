export type RouteId = "basecamp" | "professional" | "personal" | "summit";

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface MetricComparison {
  label: string;
  beforeLabel: string;
  beforeValue: number;
  afterLabel: string;
  afterValue: number;
  unit?: string;
  deltaText: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail?: string;
}

export interface ContextualConnection {
  targetSlug: string;
  targetRoute: "professional" | "personal";
  targetTitle: string;
  bridgeNote: string;
}

export interface EditorialNote {
  text: string;
  isDraft?: boolean;
  draftPrompt?: string;
}

export interface FlagConfig {
  id: string;
  label: string;
  sublabel?: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  logoAssetPath?: string; // Optional official SVG/PNG override in /public/logos/
  emblemType:
    | "company-wordmark"
    | "foundations"
    | "basketball"
    | "supporter"
    | "cinema"
    | "soundwave"
    | "camera"
    | "alpine"
    | "builder";
}

export interface MilestoneCoordinates {
  x: number;
  z: number;
  ledgeRadius: number;
  flagOffset: [number, number]; // [dx, dz] relative to camp center
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  journalCameraPosition: [number, number, number];
  journalCameraTarget: [number, number, number];
}

export interface ProfessionalMilestone {
  id: string;
  slug: string;
  route: "basecamp" | "professional";
  campNumber: string;
  chapterTitle: string;
  organization: string;
  role: string;
  businessUnit?: string;
  period: string;
  location: string;
  isCurrentChapter?: boolean;
  focusAreas: string[];
  summary: string;
  context: string;
  challenge: string;
  approach: string[];
  contribution: string[];
  metrics: MetricItem[];
  comparisons?: MetricComparison[];
  fieldNote: EditorialNote;
  editableSpaces?: {
    title: string;
    description: string;
  }[];
  connections: ContextualConnection[];
  flag: FlagConfig;
  coords: MilestoneCoordinates;
  elevationLabel: string;
}

export interface EntrepreneurialProject {
  id: string;
  name: string;
  status: "Concept" | "Experiment" | "MVP" | "Launched";
  tagline: string;
  problem: string;
  idea: string;
  explored: string;
  role: string;
  learning: EditorialNote;
  projectUrl?: string;
  mediaPaths?: string[];
}

export interface MediaSlotItem {
  id: string;
  title: string;
  caption?: string;
  src: string;
  collection?: string;
}

export interface AudioTrackItem {
  id: string;
  title: string;
  description: string;
  context: string;
  src: string;
  artworkSrc?: string;
}

export interface PersonalMilestone {
  id: string;
  slug: string;
  aliases?: string[];
  route: "personal";
  campNumber: string;
  chapterTitle: string;
  theme: string;
  tagline: string;
  overview: string;
  verifiedHighlights: string[];
  editorialPrompt: string;
  editableSections: {
    heading: string;
    guidance: string;
    items?: string[];
    isDraftPlaceholder?: boolean;
  }[];
  projects?: EntrepreneurialProject[];
  photos?: MediaSlotItem[];
  audioTracks?: AudioTrackItem[];
  fieldNote: EditorialNote;
  connections: ContextualConnection[];
  flag: FlagConfig;
  coords: MilestoneCoordinates;
  elevationLabel: string;
}

export type AnyMilestone = ProfessionalMilestone | PersonalMilestone;
