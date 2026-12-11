import type { Metadata } from "next";
import { TopNav } from "@/components/layout/TopNav";
import { PortfolioIndex } from "@/components/index/PortfolioIndex";

export const metadata: Metadata = {
  title: "Quick Portfolio Index",
  description:
    "Recruiter-friendly 30-second overview of Shivam Purohit's career across Furlenco, Rapido, Yocket, FrontRow, and Masters' Union.",
};

export default function OverviewIndexPage() {
  return (
    <>
      <TopNav variant="solid" />
      <PortfolioIndex mode="page" />
    </>
  );
}
