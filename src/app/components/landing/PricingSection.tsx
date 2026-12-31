import { Button } from "@/app/components/ui/button";
import { EARLY_ACCESS_URL } from "@/app/lib/site";
import SectionHeading from "./SectionHeading";

// Mirrors custodi-app: prices in src/design/tokens.ts, features in
// src/features/billing/TierComparison.tsx, send fee in sidecar/fees.py.
const SEND_FEE = "4.99% + $0.50 fee per send";

const plans = [
  {
    name: "FREE",
    price: "$0",
    fees: [SEND_FEE],
    features: [
      "Basic deposit/withdrawal",
      "3 transactions/day",
      "Community support",
      "Basic safety checks",
    ],
    highlighted: false,
  },
  {
    name: "PRO",
    price: "$19.99/month",
    fees: [SEND_FEE],
    features: [
      "Unlimited deposits/withdrawals",
      "Unlimited transactions",
      "Priority email support",
      "Advanced safety analytics",
      "Behavioral learning (coming soon)",
    ],
    highlighted: true,
  },
  {
    name: "BUSINESS",
    price: "$49.99/seat/month",
    fees: [SEND_FEE],
    features: [
      "Everything in Pro",
      "Custom transaction limits",
      "Dedicated support",
      "API access",
      "Advanced reporting & analytics",
      "Webhook integrations",
    ],
    highlighted: false,
  },
];

const PricingSection = () => {
  return (
    <section id="pricing" className="py-20">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <SectionHeading as="h1" eyebrow="Pricing" title="Transparent plans.">
            The Safety Agent remains mandatory across all tiers. Plans differ in transaction limits, support, and reporting.
            Choose the right fit for your needs — individual or business.
        </SectionHeading>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`flex flex-col rounded-2xl border p-5 sm:p-8 transition-transform duration-300 ease-out hover:scale-105 ${
                plan.highlighted
                  ? "border-[rgba(255,255,255,.25)] bg-[#1f1c14] shadow-[0_0_40px_rgba(255,255,255,.15)]"
                  : "border-[rgba(201,168,76,.35)] bg-[#1a1a1a] shadow-[0_0_40px_rgba(201,168,76,.20)]"
              }`}
            >
              <span className="font-mono text-sm uppercase tracking-[0.16em] text-[color:var(--custodi-gold)]">
                {plan.name}
              </span>
              <div className="mt-6 text-4xl font-semibold text-[color:var(--off-white)]">
                {plan.price.includes("/") ? (
                  <>
                    {plan.price.slice(0, plan.price.indexOf("/"))}
                    <span className="text-lg font-normal text-[#d0d0d0]">{plan.price.slice(plan.price.indexOf("/"))}</span>
                  </>
                ) : (
                  plan.price
                )}
              </div>
              <ul className="mt-2 space-y-1 text-base text-[#d0d0d0]">
                {plan.fees.map((fee) => (
                  <li key={fee}>{fee}</li>
                ))}
              </ul>
              <ul className="mt-6 mb-8 space-y-3 text-base leading-snug text-[#e0e0e0]">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <span className="mt-0.5 text-[color:var(--custodi-gold)]">✓</span>
                    {f}
                  </li>
                ))}
              </ul>
              <Button
                asChild
                className={`mt-auto w-full rounded-xl px-4 py-3 text-base font-semibold ${
                  plan.highlighted
                    ? "bg-[color:var(--custodi-gold)] text-[color:var(--custodi-dark)] hover:bg-[#d4b85c]"
                    : "border border-[rgba(255,255,255,.14)] bg-[#1e1e1e] text-[color:var(--off-white)] hover:bg-[#2a2a2a]"
                }`}
              >
                <a href={EARLY_ACCESS_URL} target="_blank" rel="noopener noreferrer">Register for early access →</a>
              </Button>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-base text-[#d0d0d0]">
          Safety decisions are revenue neutral.
        </p>
      </div>
    </section>
  );
};

export default PricingSection;
