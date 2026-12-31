"use client";

import { motion } from "framer-motion";
import Availability from "./Availability";
import SectionHeading from "./SectionHeading";
import { RefreshCw, Lock, WifiOff, LayoutDashboard, SlidersHorizontal, ClipboardList, type LucideIcon } from "lucide-react";

const capabilities: {
  icon: LucideIcon;
  title: string;
  key: boolean;
  points: string[];
  today?: string;
  soon?: string;
}[] = [
  {
    icon: RefreshCw,
    title: "Multi-Account Synchronization",
    key: true,
    points: [
      "Sync balances, transactions, and history across all your banks, wallets, and financial services",
      "One live view, always current",
    ],
    today: "Crypto wallet balances and history",
    soon: "Banks, exchanges, and other financial services",
  },
  {
    icon: Lock,
    title: "Desktop-Grade Secure Storage",
    key: true,
    points: [
      "Credentials and keys are stored in an OS-level encrypted vault",
      "Isolated from the browser and inaccessible to other apps",
      "Never written to unprotected disk",
    ],
    today: "Your records stay in a local database on your device",
    soon: "The OS-level encrypted vault",
  },
  {
    icon: WifiOff,
    title: "Offline-First Architecture",
    key: false,
    points: [
      "Your financial data is cached locally and accessible without an internet connection",
      "Sync only happens on your terms, over secure, verified channels",
    ],
    today: "Transaction records saved on your device",
    soon: "Full offline access and sync controls",
  },
  {
    icon: LayoutDashboard,
    title: "Unified Account Dashboard",
    key: false,
    points: [
      "Checking, savings, crypto wallets, and investment portfolios in a single interface",
      "Searchable, organized, and built for power users",
    ],
    today: "Crypto balances and activity in one view",
    soon: "Checking, savings, and investment accounts",
  },
  {
    icon: SlidersHorizontal,
    title: "Granular Permission Controls",
    key: false,
    points: [
      "Choose exactly what each connected account can do",
      "Read-only, transfer-enabled, or execution-gated",
      "You set the rules for every integration",
    ],
    soon: "Permission settings for each connected account",
  },
  {
    icon: ClipboardList,
    title: "Tamper-Evident Audit Log",
    key: false,
    points: [
      "Every account link, sync, transfer, and verdict is written to a local append-only ledger",
      "Nothing is overwritten. Everything is traceable",
    ],
    today: "Transaction history saved on your device",
    soon: "The append-only, tamper-evident ledger",
  },
];

const PlatformCapabilitiesSection = () => {
  return (
    <section id="capabilities" className="py-20">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <SectionHeading eyebrow="Platform Capabilities" title="Built for the desktop. Built for power.">
            Features that are only possible because Custodi lives on your machine — not
            in a browser tab, not on a server.
          </SectionHeading>
        </motion.div>

        {/* Each card spans two shared rows (features, availability) so the dividers stay level */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={{ hidden: {}, show: { transition: { staggerChildren: 0.08 } } }}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {capabilities.map(({ icon: Icon, title, key, points, today, soon }) => (
            <motion.div
              key={title}
              variants={{
                hidden: { opacity: 0, y: 20 },
                show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
              }}
              className="relative rounded-2xl border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] p-6 sm:row-span-2 sm:grid sm:grid-rows-subgrid sm:gap-y-0 transition-all hover:border-[rgba(201,168,76,.25)] hover:shadow-lg hover:shadow-[rgba(201,168,76,.04)]"
            >
              <div>
                <div aria-hidden="true" className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(201,168,76,.12)]">
                  <Icon className="h-7 w-7 text-[color:var(--custodi-gold)]" />
                </div>
                {key && (
                  <span className="absolute right-4 top-4 rounded border border-[rgba(201,168,76,.45)] bg-[rgba(201,168,76,.10)] px-2 py-0.5 font-mono text-xs tracking-widest text-[color:var(--custodi-gold)]">
                    KEY
                  </span>
                )}
                <h3 className="mb-4 text-balance text-center text-xl font-semibold text-[color:var(--off-white)]">{title}</h3>
                <ul className="mb-6 list-disc space-y-3 pl-5 text-base leading-snug text-[#e0e0e0] marker:text-[color:var(--custodi-gold)]">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <Availability
                today={today}
                soon={soon}
                className="border-t border-[rgba(255,255,255,.14)] pt-5"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PlatformCapabilitiesSection;
