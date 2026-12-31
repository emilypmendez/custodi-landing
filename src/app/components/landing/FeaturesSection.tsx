"use client";

import { motion } from "framer-motion";
import { Shield, Lock, Cpu, Wallet, Eye, FileCheck } from "lucide-react";
import FloatingOrbs from "@/app/components/decorative/FloatingOrbs";
import GhostlyWatermark from "@/app/components/decorative/GhostlyWatermark";
import GradientAccent from "@/app/components/decorative/GradientAccent";
import SectionHeading from "./SectionHeading";

const features = [
  {
    icon: Shield,
    title: "AI Safety Enforcement",
    points: [
      "Every transaction is evaluated by a local AI Safety Agent",
      "A RED verdict blocks execution, and no override exists",
      "Safety is structural, not optional",
    ],
    tags: ["On-device ML", "Trust graph scoring", "Cooling off periods"],
    highlight: false,
  },
  {
    icon: Lock,
    title: "Local-First Privacy",
    points: [
      "Your Personal Safety Agent runs entirely on your device",
      "No remote scoring and no external API calls during evaluation",
      "No data leaves your machine",
    ],
    tags: ["No remote scoring", "No network until cleared", "Runs on your machine"],
    highlight: false,
  },
  {
    icon: Cpu,
    title: "Modular Agent Architecture",
    points: [
      "10 specialized AI agents with strict separation of concern",
      "Every request flows through the Orchestrator with append-only ledger state",
    ],
    tags: ["Structured pipeline", "Orchestrator routing", "Append-only ledger"],
    highlight: false,
  },
  {
    icon: FileCheck,
    title: "Explainable Verdicts",
    points: [
      "No opaque risk scores",
      "Every GREEN, AMBER, or RED decision includes structured reasoning derived from five behavioral signals",
      "Fully traceable",
    ],
    tags: ["Trust graph integrity", "Amount anomaly", "AML screening"],
    highlight: false,
  },
  {
    icon: Wallet,
    title: "Secure Wallet Execution",
    points: [
      "USDC wallet execution with keys stored in encrypted vaults",
      "Pre-approval gates and idempotent design ensure safe financial operations",
    ],
    tags: ["Encrypted key storage", "Pre-approve pattern", "Idempotent design"],
    highlight: false,
  },
  {
    icon: Eye,
    title: "Zero-Knowledge Transfers",
    points: [
      "Privacy-preserving transfer wrapper for approved sends",
      "Activated only after safety clearance",
      "Revenue-neutral safety: privacy without compromise",
    ],
    tags: ["ZK proofs", "Post-verdict activation", "Revenue neutral"],
    highlight: true,
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative overflow-hidden py-20">
      <GradientAccent variant="subtle" direction="vertical" />
      <FloatingOrbs count={3} intensity="light" />
      <GhostlyWatermark opacity={0.07} scale={0.9} position="top-right" />

      <div className="mx-auto w-[min(1120px,calc(100%-48px))] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading eyebrow="Safety Is Structural" title="Safety is enforced, not suggested.">
            Built for individuals managing personal finances and businesses governing organizational spend.
            Every layer is designed to protect your financial privacy.
          </SectionHeading>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {features.map(({ icon: Icon, title, points, tags, highlight }) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className={`flex flex-col rounded-2xl border p-6 transition-all hover:shadow-lg hover:shadow-[rgba(201,168,76,.04)] ${
                highlight
                  ? "border-[rgba(201,168,76,.45)] bg-[#1f1c14]"
                  : "border-[rgba(255,255,255,.14)] bg-[#1a1a1a] hover:border-[rgba(201,168,76,.25)]"
              }`}
            >
              <div aria-hidden="true" className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(201,168,76,.12)]">
                <Icon className="h-7 w-7 text-[color:var(--custodi-gold)]" />
              </div>
              <h3 className="mb-4 text-balance text-center text-xl font-semibold text-[color:var(--off-white)]">{title}</h3>
              <ul className="mb-6 list-disc space-y-3 pl-5 text-base leading-snug text-[#e0e0e0] marker:text-[color:var(--custodi-gold)]">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className="mt-auto flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[rgba(255,255,255,.14)] bg-[#14141466] px-3 py-1 text-sm text-[#d0d0d0]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturesSection;
