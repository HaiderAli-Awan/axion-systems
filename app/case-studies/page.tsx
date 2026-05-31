import type { Metadata } from "next";
import { PageHero } from "@/components/sections/page-hero";
import { CaseStudyGrid } from "@/components/features/case-study-grid";
import { CTASection } from "@/components/sections/cta";
import { Badge } from "@/components/ui/primitives";

export const metadata: Metadata = {
  title: "Case Studies & Portfolio",
  description:
    "Quantified outcomes for Fortune 500 clients across finance, healthcare, logistics, telecom, and energy — the challenge, the solution, and the measurable impact.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Proven Outcomes"
        title="Results we put in writing for the world's most demanding enterprises"
        description="Every engagement is measured against objectives agreed up front. These are real-world programs — the challenge faced, the solution we engineered, and the quantifiable impact delivered."
      >
        <div className="mt-8 flex flex-wrap gap-2">
          <Badge tone="signal">Finance</Badge>
          <Badge tone="outline">Healthcare</Badge>
          <Badge tone="outline">Logistics</Badge>
          <Badge tone="outline">Telecom</Badge>
          <Badge tone="outline">Energy</Badge>
        </div>
      </PageHero>

      <CaseStudyGrid />
      <CTASection />
    </>
  );
}
