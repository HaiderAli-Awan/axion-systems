import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { InsightsList } from "@/components/features/insights-list";
import { CTASection } from "@/components/sections/cta";

export const metadata: Metadata = {
  title: "Resources & Insights",
  description:
    "Whitepapers, reference architectures, and research from Axion's engineering and security practice — on zero-trust, resilience, cloud economics, and critical infrastructure.",
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Knowledge Center"
        title="Field-tested thinking from the teams who operate critical systems"
        description="No marketing fluff — these are the reference architectures, whitepapers, and research notes our engineers and security leaders write from real production experience."
      />

      <InsightsList />
      <CTASection />
    </>
  );
}
