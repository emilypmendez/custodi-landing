import type { Metadata } from "next";
import ArchitectureDiagram from "@/app/components/assets/ArchitectureDiagram";
import AnimatedDivider from "@/app/components/decorative/AnimatedDivider";
import EarlyAccessSection from "@/app/components/landing/EarlyAccessSection";
import FeaturesSection from "@/app/components/landing/FeaturesSection";
import PlatformCapabilitiesSection from "@/app/components/landing/PlatformCapabilitiesSection";
import SecuritySection from "@/app/components/landing/SecuritySection";

export const metadata: Metadata = {
  title: "Security & Design — Custodi",
  description:
    "How Custodi is built: its security standards, desktop platform capabilities, enforced safety, and execution pipeline.",
};

export default function SecurityPage() {
  return (
    <main>
      <SecuritySection />
      <PlatformCapabilitiesSection />
      <FeaturesSection />
      <section id="architecture" className="py-20">
        <div className="mb-12">
          <AnimatedDivider variant="glow" />
        </div>
        <ArchitectureDiagram />
      </section>
      <EarlyAccessSection title="Put our safety to the test.">
        Tell us how you protect your money today, and you could help test how Custodi guards it.
      </EarlyAccessSection>
    </main>
  );
}
