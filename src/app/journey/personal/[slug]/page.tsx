import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MountainExperience } from "@/components/experience/MountainExperience";
import { PERSONAL_MILESTONES } from "@/content/personal";
import { getPersonalBySlug } from "@/content/milestones";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs: { slug: string }[] = [];
  for (const m of PERSONAL_MILESTONES) {
    slugs.push({ slug: m.slug });
    if (m.aliases) {
      for (const alias of m.aliases) {
        slugs.push({ slug: alias });
      }
    }
  }
  return slugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const milestone = getPersonalBySlug(slug);
  if (!milestone) return {};

  return {
    title: `${milestone.campNumber}: ${milestone.chapterTitle} (${milestone.theme})`,
    description: milestone.overview,
  };
}

export default async function PersonalChapterPage({ params }: Props) {
  const { slug } = await params;
  const milestone = getPersonalBySlug(slug);
  if (!milestone) notFound();

  return (
    <MountainExperience
      initialMilestoneId={milestone.id}
      initialMode="personal"
    />
  );
}
