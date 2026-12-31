import type { Metadata } from "next";
import DemoSection from "@/app/components/landing/DemoSection";
import EarlyAccessSection from "@/app/components/landing/EarlyAccessSection";
import SafetyAgentSection from "@/app/components/landing/SafetyAgentSection";
import UnifiedAccountsSection from "@/app/components/landing/UnifiedAccountsSection";

export const metadata: Metadata = {
  title: "Features — Custodi",
  description:
    "Fiat and crypto in one dashboard, and an on-device AI Safety Agent that gives every transaction a verdict before it can be sent.",
};

export default function FeaturesPage() {
  return (
    <main>
      <UnifiedAccountsSection />
      <SafetyAgentSection />
      <DemoSection />
      <EarlyAccessSection title="Be one of the first to try it.">
        Tell us which features matter most to you, and you could help test them early.
      </EarlyAccessSection>
    </main>
  );
}
