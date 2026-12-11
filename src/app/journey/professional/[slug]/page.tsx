import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MountainExperience } from "@/components/experience/MountainExperience";
import { PROFESSIONAL_MILESTONES } from "@/content/professional";
import { getProfessionalBySlug } from "@/content/milestones";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PROFESSIONAL_MILESTONES.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const milestone = getProfessionalBySlug(slug);
  if (!milestone) return {};

  return {
    title: `${milestone.campNumber}: ${milestone.chapterTitle} (${milestone.organization})`,
    description: milestone.summary,
  };
}

export default async function ProfessionalChapterPage({ params }: Props) {
  const { slug } = await params;
  const milestone = getProfessionalBySlug(slug);
  if (!milestone) notFound();

  return (
    <MountainExperience
      initialMilestoneId={milestone.id}
      initialMode={milestone.route === "basecamp" ? "basecamp" : "professional"}
    />
  );
}
