"use client";

import { motion } from "framer-motion";
import { Lock, Key, EyeOff, BookOpen, UserCheck, Shield } from "lucide-react";
import FloatingOrbs from "@/app/components/decorative/FloatingOrbs";
import GhostlyWatermark from "@/app/components/decorative/GhostlyWatermark";
import SectionHeading from "./SectionHeading";

const securityFeatures = [
  {
    icon: Lock,
    title: "AES-256 Encryption",
    points: [
      "All credentials, keys, and account data are encrypted at rest using AES\u2011256",
      "The same standard used by banks and governments worldwide",
    ],
  },
  {
    icon: Key,
    title: "Encrypted Key Vault",
    points: [
      "Private keys are stored in a Tauri Stronghold vault, isolated from the OS filesystem",
      "Keys are never exposed in memory beyond their immediate use",
    ],
  },
  {
    icon: EyeOff,
    title: "Zero Data Exfiltration",
    points: [
      "No financial data ever leaves your machine",
      "No telemetry calls and no remote logging",
      "No server-side storage of your account information",
    ],
  },
  {
    icon: BookOpen,
    title: "Append-Only Ledger",
    points: [
      "Every action is recorded in a tamper-evident, append-only local ledger",
      "Nothing is overwritten, so you have a complete, auditable history of all activity",
    ],
  },
  {
    icon: UserCheck,
    title: "Identity-Backed Sessions",
    points: [
      "Identity verification and KYC checks come before any execution is permitted",
      "Your identity protects your finances",
    ],
  },
  {
    icon: Shield,
    title: "TLS in Transit",
    points: [
      "All external connections use TLS 1.3 with certificate pinning",
      "When Custodi does talk to an external service, it does so securely and verifiably",
    ],
  },
];

const SecuritySection = () => {
  return (
    <section className="relative overflow-hidden py-20">
      <FloatingOrbs count={2} intensity="light" />
      <GhostlyWatermark opacity={0.06} scale={0.75} position="bottom-right" />

      <div className="mx-auto w-[min(1120px,calc(100%-48px))] relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading as="h1" eyebrow="Security" title="Enterprise-grade security standards.">
            Built on protocols trusted by financial institutions, governments, and security
            researchers. Your money is guarded at every layer.
          </SectionHeading>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {securityFeatures.map(({ icon: Icon, title, points }) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="rounded-2xl border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] p-6 transition-all hover:border-[rgba(201,168,76,.25)]"
            >
              <div aria-hidden="true" className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(201,168,76,.12)]">
                <Icon className="h-7 w-7 text-[color:var(--custodi-gold)]" />
              </div>
              <h3 className="mb-4 text-center text-xl font-semibold text-[color:var(--off-white)]">{title}</h3>
              <ul className="list-disc space-y-3 pl-5 text-base leading-snug text-[#e0e0e0] marker:text-[color:var(--custodi-gold)]">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SecuritySection;
