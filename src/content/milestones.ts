import { PROFESSIONAL_MILESTONES } from "./professional";
import { PERSONAL_MILESTONES } from "./personal";
import type {
  AnyMilestone,
  PersonalMilestone,
  ProfessionalMilestone,
} from "./types";

export const BASE_CAMP = PROFESSIONAL_MILESTONES[0];

export const PROFESSIONAL_ROUTE_CAMPS = PROFESSIONAL_MILESTONES.filter(
  (m) => m.route === "professional"
);

export const ALL_MILESTONES: AnyMilestone[] = [
  ...PROFESSIONAL_MILESTONES,
  ...PERSONAL_MILESTONES,
];

export function getMilestoneById(id: string): AnyMilestone | undefined {
  return ALL_MILESTONES.find((m) => m.id === id);
}

export function getProfessionalBySlug(
  slug: string
): ProfessionalMilestone | undefined {
  return PROFESSIONAL_MILESTONES.find((m) => m.slug === slug);
}

export function getPersonalBySlug(slug: string): PersonalMilestone | undefined {
  return PERSONAL_MILESTONES.find(
    (m) => m.slug === slug || m.aliases?.includes(slug)
  );
}

export function getMilestoneUrl(milestone: AnyMilestone): string {
  if (milestone.route === "personal") {
    return `/journey/personal/${milestone.slug}`;
  }
  return `/journey/professional/${milestone.slug}`;
}

export function getAdjacentMilestones(milestone: AnyMilestone): {
  prev: AnyMilestone | null;
  next: AnyMilestone | null;
} {
  if (milestone.route === "personal") {
    const idx = PERSONAL_MILESTONES.findIndex((m) => m.id === milestone.id);
    return {
      prev: idx > 0 ? PERSONAL_MILESTONES[idx - 1] : BASE_CAMP,
      next:
        idx < PERSONAL_MILESTONES.length - 1
          ? PERSONAL_MILESTONES[idx + 1]
          : null,
    };
  }

  const idx = PROFESSIONAL_MILESTONES.findIndex((m) => m.id === milestone.id);
  return {
    prev: idx > 0 ? PROFESSIONAL_MILESTONES[idx - 1] : null,
    next:
      idx < PROFESSIONAL_MILESTONES.length - 1
        ? PROFESSIONAL_MILESTONES[idx + 1]
        : null,
  };
}
