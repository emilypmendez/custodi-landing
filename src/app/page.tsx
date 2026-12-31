"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import EarlyAccessSection from "@/app/components/landing/EarlyAccessSection";
import StepsSection from "@/app/components/landing/StepsSection";
import heroMockup from "@/app/components/assets/media/screens/custodi-demo.png";
import AppDescriptionSection from "./components/landing/AppDescriptionSection";
import Availability from "./components/landing/Availability";
import HighlightsVideoSection from "./components/landing/HighlightsVideoSection";
import FloatingOrbs from "./components/decorative/FloatingOrbs";
import GhostlyWatermark from "./components/decorative/GhostlyWatermark";
import PlatformBadges from "./components/landing/PlatformBadges";
import { EARLY_ACCESS_URL } from "./lib/site";

function Pill({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "gold";
}) {
  const styles =
    tone === "gold"
      ? "border-[rgba(201,168,76,.35)] bg-[rgba(201,168,76,.10)] text-[color:var(--off-white)]"
      : "border-[color:var(--border)] bg-[#14141466] text-[color:var(--mid)]";

  return (
    <span className={`rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.20em] ${styles}`}>
      {children}
    </span>
  );
}

export default function Page() {
  return (
    <main>
      {/* HERO */}
      <section className="relative overflow-hidden">
        {/* Ambient glow */}
        <div className="pointer-events-none absolute -top-40 left-1/2 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-[rgba(201,168,76,.05)] blur-[120px]" />
        <FloatingOrbs count={2} intensity="medium" />
        <GhostlyWatermark opacity={0.07} scale={1.2} position="top-left" />

        <div className="mx-auto flex min-h-[calc(100vh-73px)] w-[min(1120px,calc(100%-48px))] flex-col gap-12 py-16 lg:flex-row lg:items-center lg:gap-16 lg:py-24">
          {/* Left: Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="flex flex-1 flex-col"
          >
            <h1 className="mb-6 text-3xl font-bold leading-tight tracking-tight text-[color:var(--off-white)] sm:text-4xl md:text-5xl lg:text-[56px]">
              Your wealth has a{" "}
              <span className="text-[color:var(--custodi-gold)]">security guard.</span>
            </h1>

            <p className="mb-8 max-w-xl text-base leading-relaxed text-[color:var(--mid)] sm:text-lg">
              Custodi is a <strong className="text-[color:var(--off-white)]">desktop application</strong> that stands guard over
              individual and enterprise wealth. Connect your external accounts, view all your financial details in one place,
              and every transaction is checked with bank-grade encryption and mandatory safety checks — locally, on your machine.
            </p>

            {/* Download info box */}
            <div className="mb-8 flex items-start gap-4 rounded-xl border border-[color:var(--border)] bg-[#1e1e1ecc] p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[rgba(201,168,76,.10)]">
                <svg className="h-5 w-5 text-[color:var(--custodi-gold)]" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M10 3v10M6 9l4 4 4-4M4 16h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <p className="mb-1 text-sm font-semibold text-[color:var(--off-white)]">Download. Connect. Control.</p>
                <p className="text-xs leading-relaxed text-[color:var(--mid)]">
                  Install the Custodi desktop app, link your external financial accounts, and get a unified, encrypted view
                  of your entire financial infrastructure — with zero data leaving your machine.
                </p>
                <Availability
                  today="Crypto wallets, and safety checks when you send"
                  soon="Bank and brokerage linking"
                  className="mt-4"
                />
                <PlatformBadges className="mt-4 border-t border-[color:var(--border)] pt-3" />
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <Link
                href={EARLY_ACCESS_URL}
                target="_blank"
                className="inline-flex items-center justify-center rounded-lg bg-[color:var(--custodi-gold)] px-6 py-3 text-sm font-semibold text-[color:var(--custodi-dark)] transition-colors hover:bg-[#d4b85c]"
              >
                Register for early access →
              </Link>
            </div>

            <p className="mt-4 text-sm text-[#c4c4c4]">
              Take a short survey, and we may contact you about early beta testing.
            </p>
          </motion.div>

          {/* Right: Mockup */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-1 flex-col items-center justify-center"
          >
            {/* Desktop-only badge */}
            <div className="mb-8 flex justify-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[rgba(201,168,76,.35)] bg-[rgba(201,168,76,.08)] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.20em] text-[color:var(--custodi-gold)]">
                <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="1" y="2" width="14" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M5 14h6M8 12v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
                Desktop Application Only
              </span>
            </div>

            <div className="relative w-full max-w-[500px] lg:max-w-[560px]">
              <div className="absolute inset-0 rounded-2xl bg-[rgba(201,168,76,.08)] blur-3xl" />
              <Image
                src={heroMockup}
                alt="Custodi dashboard — account balances and agent stack"
                className="relative z-10 w-full rounded-2xl border border-[rgba(201,168,76,.35)] shadow-[0_0_40px_rgba(201,168,76,.25)] transition-transform duration-300 ease-out hover:scale-105"
                priority
              />
            </div>

            <div className="mt-8 flex flex-wrap justify-center gap-2">
              <Pill>GUARDED EXECUTION</Pill>
              <Pill>BANK-GRADE ENCRYPTION</Pill>
              <Pill>LOCAL BY DESIGN</Pill>
            </div>
          </motion.div>
        </div>
      </section>

      {/* APP DESCRIPTION */}
      <AppDescriptionSection />

      {/* HIGHLIGHTS VIDEO */}
      <HighlightsVideoSection />

      {/* HOW IT WORKS */}
      <StepsSection />
      <EarlyAccessSection title="Help shape Custodi before it launches.">
        We&apos;re looking for people to test Custodi early and tell us what works.
      </EarlyAccessSection>
    </main>
  );
}
