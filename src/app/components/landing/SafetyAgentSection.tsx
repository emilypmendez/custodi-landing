"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";

const verdicts = [
  {
    color: "green",
    dot: "bg-green-500",
    label: "GREEN",
    labelColor: "text-green-400",
    cardBorder: "border-green-900/50 bg-[#0d1f0d]",
    statusBg: "border-green-900/60 bg-[#0f2110]",
    statusText: "text-green-400",
    title: "Execution Cleared",
    points: [
      "All five behavioral signals passed",
      "The transaction proceeds immediately",
      "Trust graph intact, no anomalies detected, AML screening clear",
    ],
    status: "CLEARED FOR BROADCAST",
  },
  {
    color: "amber",
    dot: "bg-yellow-500",
    label: "AMBER",
    labelColor: "text-yellow-400",
    cardBorder: "border-yellow-900/40 bg-[#1a1600]",
    statusBg: "border-yellow-900/50 bg-[#1c1900]",
    statusText: "text-yellow-400",
    title: "Cooling Off Period",
    points: [
      "One or more signals raised concern, so the transaction is paused",
      "You must reconfirm after a mandatory waiting period",
      "Protects against pressure or impulsive decisions",
    ],
    status: "PAUSED — RECONFIRM AFTER TIMER",
  },
  {
    color: "red",
    dot: "bg-red-500",
    label: "RED",
    labelColor: "text-red-400",
    cardBorder: "border-red-900/50 bg-[#1a0d0d]",
    statusBg: "border-red-900/60 bg-[#200f0f]",
    statusText: "text-red-400",
    title: "Execution Blocked",
    points: [
      "A critical signal failed",
      "The transaction is blocked with no override path",
      "Social engineering, anomalous amounts, or AML flags triggered a hard stop",
    ],
    status: "NO OVERRIDE EXISTS — HARD BLOCK",
  },
];

const signals = [
  "Trust Graph Integrity",
  "Amount Anomaly",
  "14-Day Rolling Baseline",
  "AML Velocity Screening",
  "Social Engineering Detection",
];

const SafetyAgentSection = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading eyebrow="Safety Agent" title="Every transaction gets a verdict.">
            Your on-device AI Safety Agent evaluates five behavioral signals before any transaction
            can be broadcast. The verdict is deterministic — and some cannot be undone.
          </SectionHeading>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.1 } } }}
          className="mb-6 grid gap-6 md:grid-cols-3"
        >
          {verdicts.map(({ label, labelColor, dot, cardBorder, statusBg, statusText, title, points, status }) => (
            <motion.div
              key={label}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className={`flex flex-col rounded-2xl border p-6 ${cardBorder}`}
            >
              <div className="mb-4 flex items-center justify-center gap-2">
                <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />
                <span className={`font-mono text-sm font-semibold tracking-[0.16em] ${labelColor}`}>
                  {label}
                </span>
              </div>
              <h3 className="mb-4 text-center text-xl font-semibold text-[color:var(--off-white)]">{title}</h3>
              <ul className="mb-6 list-disc space-y-3 pl-5 text-base leading-snug text-[#e0e0e0] marker:text-[#8a8a8a]">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <div className={`mt-auto rounded-lg border px-4 py-2.5 text-center ${statusBg}`}>
                <span className={`font-mono text-xs tracking-[0.12em] ${statusText}`}>{status}</span>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Signals evaluated bar */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center gap-x-6 gap-y-2 rounded-2xl border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] px-6 py-5"
        >
          <span className="font-mono text-sm tracking-[0.12em] text-[color:var(--custodi-gold)]">
            SIGNALS EVALUATED:
          </span>
          {signals.map((signal) => (
            <span key={signal} className="flex items-center gap-2 text-base text-[#e0e0e0]">
              <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--custodi-gold)]" />
              {signal}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SafetyAgentSection;
