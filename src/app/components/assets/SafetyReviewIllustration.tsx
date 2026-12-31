"use client";

import { useEffect, useState } from "react";

/**
 * Drawn copy of the Custodi app's send review screen (SendModal + SafetyBreakdown
 * in custodi-app). Signal results are what the app's scoring code returns for
 * these payments. Update it when that screen or the scoring changes.
 *
 * Left out on purpose: the app's tenth signal, AML Detection, which it lists as
 * not configured and doesn't score.
 */

export type VerdictLevel = "green" | "amber" | "red";

type SignalStatus = "clear" | "warning" | "blocked";
type Signal = { name: string; status: SignalStatus; reason: string; score: number };

// The app's own palette, which differs slightly from this site's
const app = {
  panel: "#1A1A1A",
  panelDeep: "#111111",
  border: "#2E2E2E",
  text: "#D8D8D8",
  textMid: "#9E9E9E",
  textDim: "#8A8A8A",
  gold: "#C9A84C",
  green: "#22C55E",
  amber: "#F59E0B",
  red: "#EF4444",
  teal: "#00C2D4",
  purple: "#A855F7",
};

const tint = (color: string, percent: number) => `color-mix(in srgb, ${color} ${percent}%, transparent)`;

const statusStyle: Record<SignalStatus, { icon: string; color: string }> = {
  clear: { icon: "✓", color: app.green },
  warning: { icon: "⚠", color: app.gold },
  blocked: { icon: "✗", color: app.red },
};

const sharedSignals = {
  location: {
    name: "Geolocation Match",
    status: "clear",
    score: 96,
    reason: "Transaction from known location",
  },
  time: { name: "Time of Day", status: "clear", score: 93, reason: "Transaction during normal hours (14:00)" },
  device: { name: "Device Recognition", status: "clear", score: 97, reason: "Known device (MacBook Pro)" },
  unknownRecipient: {
    name: "Trust Graph",
    status: "warning",
    score: 50,
    reason: "Recipient not found in your trust network",
  },
} satisfies Record<string, Signal>;

const scenarios: Record<
  VerdictLevel,
  {
    color: string;
    verdict: string;
    detail: string;
    summary: string;
    summaryColor: string;
    to: string;
    amount: string;
    cooldown: number;
    hash: string;
    behavioral: Signal[];
    contextual: Signal[];
  }
> = {
  green: {
    color: app.green,
    verdict: "Cleared",
    detail: "Recipient in trust graph · Amount within baseline",
    summary: "9/9 signals passed",
    summaryColor: app.green,
    to: "Alice",
    amount: "10.00 MON",
    cooldown: 0,
    hash: "sha256:4be1f07a92c35d68",
    behavioral: [
      { name: "Behavioral Baseline", status: "clear", score: 95, reason: "Amount is within your typical spending range" },
      { name: "Recipient Trust Score", status: "clear", score: 92, reason: "Recipient has prior history with you" },
      { name: "Amount Pattern", status: "clear", score: 94, reason: "Small transaction, no pattern concerns" },
      { name: "Velocity Check", status: "clear", score: 91, reason: "Normal velocity: 2 transactions today" },
      sharedSignals.location,
    ],
    contextual: [
      { name: "Trust Graph", status: "clear", score: 95, reason: "Recipient is a 1st-degree contact" },
      { name: "Transaction Amount", status: "clear", score: 98, reason: "Low-risk amount tier" },
      sharedSignals.time,
      sharedSignals.device,
    ],
  },
  amber: {
    color: app.amber,
    verdict: "Warning",
    detail: "Unusual activity detected · Review recommended",
    summary: "4 warnings detected",
    summaryColor: app.gold,
    to: "0x7a3f…c91e",
    amount: "600.00 MON",
    cooldown: 30,
    hash: "sha256:a07d5c3e18f6b942",
    behavioral: [
      { name: "Behavioral Baseline", status: "warning", score: 65, reason: "Amount is above your average" },
      { name: "Recipient Trust Score", status: "warning", score: 45, reason: "First transaction to new recipient" },
      { name: "Amount Pattern", status: "clear", score: 88, reason: "Consistent with normal transactions" },
      { name: "Velocity Check", status: "clear", score: 91, reason: "Normal velocity: 1 transaction today" },
      sharedSignals.location,
    ],
    contextual: [
      sharedSignals.unknownRecipient,
      { name: "Transaction Amount", status: "warning", score: 55, reason: "Elevated amount tier" },
      sharedSignals.time,
      sharedSignals.device,
    ],
  },
  red: {
    color: app.red,
    verdict: "Blocked",
    detail: "Transaction blocked for safety",
    summary: "2 signals blocked",
    summaryColor: app.red,
    to: "0x7a3f…c91e",
    amount: "1,500.00 MON",
    cooldown: 0,
    hash: "sha256:e92b64d1705ac83f",
    behavioral: [
      { name: "Behavioral Baseline", status: "blocked", score: 15, reason: "Exceeds your typical maximum by 200%" },
      { name: "Recipient Trust Score", status: "warning", score: 45, reason: "First transaction to new recipient" },
      { name: "Amount Pattern", status: "warning", score: 55, reason: "Large round amount may indicate structuring" },
      { name: "Velocity Check", status: "warning", score: 60, reason: "Elevated velocity: 5 transactions today" },
      sharedSignals.location,
    ],
    contextual: [
      sharedSignals.unknownRecipient,
      { name: "Transaction Amount", status: "blocked", score: 15, reason: "High-risk amount tier" },
      sharedSignals.time,
      sharedSignals.device,
    ],
  },
};

function SignalColumn({ title, signals }: { title: string; signals: Signal[] }) {
  return (
    <div className="min-w-0">
      <div className="mb-1 text-[10px] font-semibold tracking-[0.15em]" style={{ color: app.textDim }}>
        {title}
      </div>
      {signals.map(({ name, status, reason, score }) => {
        const { icon, color } = statusStyle[status];
        return (
          <div key={name} className="flex items-start gap-2 py-1.5 leading-snug">
            <span className="w-4 shrink-0 text-center text-[13px]" style={{ color }}>
              {icon}
            </span>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs" style={{ color: app.text }}>
                {name}
              </div>
              <div className="mt-0.5 truncate text-[11px]" style={{ color: app.textDim }}>
                {reason}
              </div>
            </div>
            <span className="shrink-0 text-[11px]" style={{ color }}>
              {score}%
            </span>
          </div>
        );
      })}
    </div>
  );
}

/** Mount with a `key` of the level so the pop-in and AMBER countdown restart on each selection. */
export default function SafetyReviewIllustration({ level }: { level: VerdictLevel }) {
  const s = scenarios[level];
  const [cooldown, setCooldown] = useState(s.cooldown);
  const waiting = cooldown > 0;

  useEffect(() => {
    if (!waiting) return;
    const timer = setInterval(() => setCooldown((c) => Math.max(0, c - 1)), 1000);
    return () => clearInterval(timer);
  }, [waiting]);

  const rows = [
    ["To", s.to],
    ["Amount", s.amount],
    ["Rail", "Crypto — MONAD_TESTNET"],
    ["Custodi fee", "None on a test network"],
  ];

  return (
    <div
      role="img"
      aria-label={`Illustration of the Custodi send screen. ${s.amount} to ${s.to}. Safety Agent: ${s.verdict}, ${s.summary}.`}
      className="select-none bg-[#0c0c0c] p-3 text-left sm:p-6"
      style={{ fontFamily: "Arial, Helvetica, sans-serif" }}
    >
      <div
        aria-hidden="true"
        className="animate-pop-in rounded-[14px] border p-4 shadow-[0_0_60px_rgba(0,0,0,0.6)] sm:px-7 sm:py-6"
        style={{ background: app.panel, borderColor: "#3A3A3A" }}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-[11px] tracking-[0.25em]" style={{ color: app.textDim }}>
              NEW TRANSACTION
            </div>
            <div className="text-[22px] text-white" style={{ fontFamily: "Georgia, 'Times New Roman', serif" }}>
              Send MON
            </div>
          </div>
          <span className="text-lg" style={{ color: app.textDim }}>
            ✕
          </span>
        </div>

        <div
          className="mb-3 rounded-[7px] border px-3 py-2 text-xs"
          style={{ color: app.purple, background: tint(app.purple, 8), borderColor: tint(app.purple, 35) }}
        >
          <strong>Monad Testnet</strong> · Test tokens with no value
        </div>

        <div
          className="mb-3 inline-flex gap-1.5 rounded-md border px-2.5 py-1 text-xs tracking-widest"
          style={{ color: app.teal, background: tint(app.teal, 8), borderColor: tint(app.teal, 30) }}
        >
          <strong>MON</strong>
          <span style={{ color: app.textDim }}>·</span>
          CRYPTO
        </div>

        <div
          className="mb-3 flex items-center gap-3 rounded-lg border px-3 py-2.5"
          style={{ background: tint(s.color, 18), borderColor: tint(s.color, 35) }}
        >
          <span
            className="h-6 w-6 shrink-0 rounded-full motion-safe:animate-pulse"
            style={{ background: s.color, boxShadow: `0 0 24px ${s.color}` }}
          />
          <div className="leading-snug">
            <div className="text-[13px]" style={{ color: s.color }}>
              Safety Agent — {s.verdict}
            </div>
            <div className="mt-0.5 text-xs" style={{ color: app.textMid }}>
              {s.detail}
            </div>
          </div>
        </div>

        <div className="mb-3 rounded-lg border p-3" style={{ background: app.panelDeep, borderColor: app.border }}>
          <div className="mb-3 flex items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span className="text-[11px] font-semibold tracking-[0.14em]" style={{ color: app.textMid }}>
                SUBAGENT BREAKDOWN
              </span>
              <span
                className="rounded px-2 py-0.5 text-[11px]"
                style={{ color: s.summaryColor, background: tint(s.summaryColor, 12) }}
              >
                {s.summary}
              </span>
            </div>
            <span className="text-xs" style={{ color: app.textDim }}>
              ▲
            </span>
          </div>

          <div className="grid gap-x-4 gap-y-3 sm:grid-cols-2">
            <SignalColumn title="BEHAVIORAL" signals={s.behavioral} />
            <SignalColumn title="CONTEXTUAL" signals={s.contextual} />
          </div>

          <div
            className="mt-2 flex flex-wrap items-center gap-2 border-t pt-2.5 text-[11px]"
            style={{ borderColor: app.border, color: app.textDim }}
          >
            Verdict Hash:
            <span
              className="rounded px-1.5 py-0.5"
              style={{ color: app.teal, background: app.panel, fontFamily: "'Courier New', Courier, monospace" }}
            >
              {s.hash}
            </span>
          </div>
        </div>

        <div className="mb-4 rounded-lg px-3 py-2" style={{ background: app.panelDeep }}>
          {rows.map(([label, value]) => (
            <div
              key={label}
              className="flex justify-between gap-3 border-b py-1 last:border-b-0"
              style={{ borderColor: app.border }}
            >
              <span className="shrink-0 text-xs" style={{ color: app.textDim }}>
                {label}
              </span>
              <span className="text-right text-[13px]" style={{ color: app.text }}>
                {value}
              </span>
            </div>
          ))}
        </div>

        <div className="flex gap-2 text-center text-sm font-bold">
          <div
            className="flex-1 rounded border px-2 py-2.5"
            style={{ color: app.gold, borderColor: tint(app.green, 30) }}
          >
            BACK
          </div>
          {level !== "red" && (
            <div
              className="flex-1 rounded px-2 py-2.5 tabular-nums transition-opacity"
              style={{
                color: "#0A0A0A",
                background: app.gold,
                boxShadow: `0 0 16px ${tint(app.gold, 25)}`,
                opacity: waiting ? 0.55 : 1,
              }}
            >
              {waiting ? `WAIT ${cooldown}s` : "CONFIRM & SEND"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
