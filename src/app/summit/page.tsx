import type { Metadata } from "next";
import { MountainExperience } from "@/components/experience/MountainExperience";

export const metadata: Metadata = {
  title: "The Next Frontier — Shared Summit",
  description:
    "The unexplored summit of STILL CLIMBING — Shivam Purohit's future ambitions and invitation to build together.",
};

export default function SummitPage() {
  return <MountainExperience initialMode="summit" />;
}
