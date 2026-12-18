import AgencyTrustStrip from "@/components/AgencyTrustStrip";
import ConversionBand from "@/components/ConversionBand";
import HeroPreview from "@/components/HeroPreview";
import WorkflowBreakdown from "@/components/WorkflowBreakdown";

export default function HomePage() {
  return (
    <>
      <HeroPreview />
      <AgencyTrustStrip />
      <WorkflowBreakdown />
      <ConversionBand />
    </>
  );
}
