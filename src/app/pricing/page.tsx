import type { Metadata } from "next";
import AnimatedDivider from "@/app/components/decorative/AnimatedDivider";
import EarlyAccessSection from "@/app/components/landing/EarlyAccessSection";
import FAQSection from "@/app/components/landing/FAQSection";
import PricingSection from "@/app/components/landing/PricingSection";
import VisionSection from "@/app/components/landing/VisionSection";

export const metadata: Metadata = {
  title: "Pricing & FAQ — Custodi",
  description: "Compare Custodi's Free, Pro, and Business plans, and find answers to common questions.",
};

export default function PricingPage() {
  return (
    <main>
      <PricingSection />
      <div className="px-8">
        <AnimatedDivider variant="gradient" />
      </div>
      <FAQSection />
      <VisionSection />
      <EarlyAccessSection title="Try Custodi before you pick a plan.">
        Tell us what you need from Custodi, and you could join the early beta.
      </EarlyAccessSection>
    </main>
  );
}
