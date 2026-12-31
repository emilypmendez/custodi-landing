"use client";

import { motion } from "framer-motion";
import { ArrowRightLeft, Banknote, Wallet } from "lucide-react";
import FloatingOrbs from "@/app/components/decorative/FloatingOrbs";
import GhostlyWatermark from "@/app/components/decorative/GhostlyWatermark";
import GradientAccent from "@/app/components/decorative/GradientAccent";
import Availability from "./Availability";

const accountTypes = [
  {
    title: "Traditional Accounts",
    Icon: Banknote,
    points: [
      "Connect checking, savings, and investment accounts",
      "Link banks, credit unions, and brokerages through bank-grade OAuth",
      "Balances sync in real time",
    ],
    soon: "Bank, credit union, and brokerage linking",
  },
  {
    title: "Crypto Wallets",
    Icon: Wallet,
    points: [
      "Connect self-custodied wallets and exchange trading accounts",
      "Read-only access, with encrypted key storage",
      "Live price conversion",
    ],
    today: "Self-custodied wallets and live price conversion",
    soon: "Exchange trading accounts and encrypted key storage",
  },
];

const benefits = [
  {
    title: "Cross-Asset Visibility",
    text: "See your full financial position in one place, and compare your cash and crypto at a glance.",
  },
  {
    title: "Unified Safety Gating",
    text: "Dollars or digital assets, every transaction goes through the same AI Safety Agent.",
  },
  {
    title: "Synchronized Audit Trail",
    text: "Every action across cash and crypto is recorded in one append-only ledger you can trace.",
  },
  {
    title: "No Third-Party Custody",
    text: "Custodi never holds your assets. They stay with you and your providers.",
  },
];

const iconTile =
  "mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(201,168,76,.12)] text-[color:var(--custodi-gold)]";
const divider = "border-t border-[rgba(255,255,255,.14)] pt-5";

const UnifiedAccountsSection = () => {
  return (
    <section className="relative overflow-hidden py-20">
      <GradientAccent variant="subtle" direction="horizontal" />
      <FloatingOrbs count={2} intensity="light" />
      <GhostlyWatermark opacity={0.06} scale={0.7} position="top-left" />
      <GhostlyWatermark opacity={0.04} scale={0.5} position="bottom-right" />

      <div className="relative z-10 mx-auto w-[min(1120px,calc(100%-48px))]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 text-center"
        >
          <span className="mb-4 block font-mono text-sm uppercase tracking-[0.16em] text-[color:var(--custodi-gold)]">
            Unified Dashboard
          </span>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-[color:var(--off-white)] sm:text-4xl lg:text-5xl">
            Fiat and crypto, <span className="text-[color:var(--custodi-gold)]">side by side.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-balance text-lg leading-relaxed text-[#d0d0d0] sm:text-xl">
            Bring your bank accounts, crypto wallets, and financial services into one dashboard, all under
            Custodi&apos;s guard.
          </p>
        </motion.div>

        {/* Two shared rows (features, availability) keep the dividers level across cards */}
        <div className="mb-6 grid gap-6 md:grid-cols-2 md:grid-rows-[1fr_auto]">
          {accountTypes.map(({ title, Icon, points, today, soon }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="rounded-2xl border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] p-6 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0 lg:p-8"
            >
              <div>
                <div aria-hidden="true" className={iconTile}>
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-4 text-center text-xl font-semibold text-[color:var(--off-white)]">{title}</h3>
                <ul className="mb-6 list-disc space-y-3 pl-5 text-base leading-snug text-[#e0e0e0] marker:text-[color:var(--custodi-gold)]">
                  {points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <Availability today={today} soon={soon} className={divider} />
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="rounded-2xl border border-[rgba(201,168,76,.45)] bg-[#1f1c14] p-6 lg:p-8"
        >
          <div aria-hidden="true" className={iconTile}>
            <ArrowRightLeft className="h-7 w-7" />
          </div>
          <h3 className="mb-6 text-center text-xl font-semibold text-[color:var(--off-white)]">
            One Dashboard, Complete Control
          </h3>
          <div className="mb-6 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {benefits.map(({ title, text }) => (
              <div key={title}>
                <h4 className="mb-1.5 text-base font-semibold text-[color:var(--custodi-gold)]">{title}</h4>
                <p className="text-base leading-relaxed text-[#e0e0e0]">{text}</p>
              </div>
            ))}
          </div>
          <Availability
            today="Safety checks on every crypto transaction, and no third-party custody"
            soon="Bank accounts alongside crypto, and one append-only ledger across both"
            className={divider}
          />
        </motion.div>
      </div>
    </section>
  );
};

export default UnifiedAccountsSection;
