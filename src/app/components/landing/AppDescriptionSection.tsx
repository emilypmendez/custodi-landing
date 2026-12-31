"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import FloatingOrbs from "@/app/components/decorative/FloatingOrbs";
import GhostlyWatermark from "@/app/components/decorative/GhostlyWatermark";
import GridBackground from "@/app/components/decorative/GridBackground";

const audiences = [
  {
    title: "For Individuals",
    badge: "Available now",
    available: true,
    description: "See all your accounts in one place, with a safety check on every transaction before it goes out.",
    features: [
      "One view of your crypto, with cash coming soon",
      "A safety check on every transaction",
      "Bank-grade encryption",
      "Safety checks run on your device",
    ],
  },
  {
    title: "For Businesses",
    badge: "Coming soon",
    available: false,
    description: "Set spending rules for your team, and require more than one approval before money moves.",
    features: ["Team spending rules", "Multi-signature approvals", "Team access controls", "Full audit trails"],
  },
];

const AppDescriptionSection = () => {
  return (
    <section className="relative overflow-hidden pb-12 pt-20">
      <GridBackground opacity={0.02} />
      <FloatingOrbs count={2} intensity="light" />
      <GhostlyWatermark opacity={0.05} scale={0.8} position="top-right" />

      <div className="relative z-10 mx-auto w-[min(1120px,calc(100%-48px))]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 block font-mono text-sm uppercase tracking-[0.16em] text-[color:var(--custodi-gold)]">
            About This App
          </span>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-[color:var(--off-white)] sm:text-4xl lg:text-5xl">
            <span className="text-[color:var(--custodi-gold)]">What is Custodi?</span><br/>
            <span className="text-[color:var(--off-white)] text-2xl">Efficiency & Safety for Finance Management</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg leading-relaxed text-[#d0d0d0] sm:text-xl">
            Custodi will never hold your funds. They stay in your own accounts and wallets until you decide to move them from within the console.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {audiences.map(({ title, badge, available, description, features }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className={`rounded-2xl border p-6 sm:p-8 ${
                available
                  ? "border-[rgba(201,168,76,.45)] bg-[#1f1c14]"
                  : "border-[rgba(255,255,255,.14)] bg-[#1a1a1a]"
              }`}
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-2xl font-semibold text-[color:var(--off-white)]">{title}</h3>
                <span
                  className={`rounded-full border px-3 py-1 text-sm font-medium ${
                    available
                      ? "border-[rgba(201,168,76,.45)] bg-[rgba(201,168,76,.12)] text-[color:var(--custodi-gold)]"
                      : "border-[rgba(255,255,255,.2)] text-[#c4c4c4]"
                  }`}
                >
                  {badge}
                </span>
              </div>

              <p className="mb-6 text-base leading-relaxed text-[#d0d0d0] sm:text-lg">{description}</p>

              <ul className="space-y-3">
                {features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 text-base text-[#e0e0e0]">
                    <Check
                      aria-hidden="true"
                      className={`mt-1 h-5 w-5 shrink-0 ${available ? "text-[color:var(--custodi-gold)]" : "text-[#9a9a9a]"}`}
                    />
                    {feature}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AppDescriptionSection;
