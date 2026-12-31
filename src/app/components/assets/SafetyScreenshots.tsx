"use client";

import { useState } from "react";
import SafetyReviewIllustration, { type VerdictLevel } from "./SafetyReviewIllustration";

const tabs: { key: VerdictLevel; title: string; subtitle: string; description: string; badge: string; color: string }[] = [
  {
    key: "green",
    title: "GREEN verdict",
    subtitle: "Execution cleared",
    description: "No signals raised concern. You can confirm and send right away.",
    badge: "GREEN",
    color: "var(--green)",
  },
  {
    key: "amber",
    title: "AMBER verdict",
    subtitle: "Cooling off enforced (30s)",
    description:
      "A signal raised concern. The transaction is paused for 30 seconds, then you decide whether to confirm.",
    badge: "AMBER",
    color: "var(--amber)",
  },
  {
    key: "red",
    title: "RED verdict",
    subtitle: "Execution blocked",
    description: "A critical signal failed. The transaction is blocked, and there is no override.",
    badge: "RED",
    color: "var(--red)",
  },
];

const reasons: { title: string; text: string; color: string }[] = [
  {
    title: "Everyday payments stay quick",
    text: "Typical amounts to people you know go through without a wait.",
    color: "var(--green)",
  },
  {
    title: "You get time to think",
    text: "Scammers rely on urgency. A 30-second pause gives you a chance to question a rushed request.",
    color: "var(--amber)",
  },
  {
    title: "Costly mistakes get stopped",
    text: "A payment far outside your normal pattern is blocked, even if someone is pressuring you to send it.",
    color: "var(--red)",
  },
];

export default function SafetyScreenshots() {
  const [active, setActive] = useState<VerdictLevel | null>(null);
  const [viewed, setViewed] = useState<VerdictLevel[]>([]);
  const viewedAll = viewed.length === tabs.length;

  const activeMeta = tabs.find((t) => t.key === active);

  const select = (level: VerdictLevel) => {
    setActive(level);
    setViewed((prev) => (prev.includes(level) ? prev : [...prev, level]));
  };

  return (
    <div className="rounded-2xl border border-[color:var(--border)] bg-[#1e1e1ecc] p-5">
      {/* Phones stack: controls, illustration, reasons. Desktop puts the reasons back under the controls. */}
      <div className="grid gap-x-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:grid-rows-[auto_1fr]">
        {/* Left column - Toggle controls */}
        <div className="flex flex-col gap-4">
          <div>
            <div className="font-mono text-[11px] tracking-[0.20em] text-[color:var(--mid)]">
              SAFETY REVIEW UI
            </div>
            <h3 className="mt-2 text-xl font-semibold">{activeMeta?.title ?? "Safety verdicts"}</h3>
            <p className="mt-1 text-sm text-[color:var(--mid)]">{activeMeta?.subtitle ?? "Green, amber, or red"}</p>
          </div>

          <div className="flex flex-col gap-2">
            <p className="mb-1 text-sm text-[color:var(--custodi-gold)]">
              Select a verdict to see how the app responds.
            </p>
            {tabs.map((t) => {
              const selected = active === t.key;
              return (
                <div key={t.key}>
                  <button
                    type="button"
                    onClick={() => select(t.key)}
                    aria-expanded={selected}
                    aria-controls={`verdict-${t.key}-description`}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-sm transition-all ${
                      selected
                        ? "border-[rgba(201,168,76,.45)] bg-[#14141466] text-[color:var(--off-white)]"
                        : "border-[color:var(--border)] bg-[#14141433] text-[color:var(--mid)] hover:bg-[#14141466]"
                    }`}
                  >
                    <span>{t.title}</span>
                    <span
                      className="rounded-full border px-2 py-0.5 font-mono text-[10px] tracking-[0.15em]"
                      style={{
                        color: t.color,
                        borderColor: `color-mix(in srgb, ${t.color} 35%, transparent)`,
                        background: `color-mix(in srgb, ${t.color} 12%, transparent)`,
                      }}
                    >
                      {t.badge}
                    </span>
                  </button>

                  {/* Animating the grid row lets the panel roll open to its natural height */}
                  <div
                    id={`verdict-${t.key}-description`}
                    className={`grid transition-all duration-300 ease-in-out motion-reduce:transition-none ${
                      selected ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p
                        className="mt-2 rounded-xl border p-4 text-left text-sm leading-relaxed text-[color:var(--off-white)]"
                        style={{
                          borderColor: `color-mix(in srgb, ${t.color} 35%, transparent)`,
                          background: `color-mix(in srgb, ${t.color} 8%, transparent)`,
                        }}
                      >
                        {t.description}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column - App illustration */}
        <div className="overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[#14141466] mt-6 md:col-start-2 md:row-span-2 md:row-start-1 md:mt-0">
          {active ? (
            <SafetyReviewIllustration key={active} level={active} />
          ) : (
            // On desktop, as tall as the illustration so the page doesn't jump on first selection
            <div className="flex min-h-56 flex-col items-center justify-center gap-4 bg-[#0c0c0c] p-6 md:min-h-[877px]">
              <div className="flex gap-3" aria-hidden="true">
                {tabs.map((t) => (
                  <span
                    key={t.key}
                    className="h-3 w-3 rounded-full"
                    style={{ background: t.color, boxShadow: `0 0 16px ${t.color}` }}
                  />
                ))}
              </div>
              <p className="text-lg text-[color:var(--off-white)]">Select a verdict to view</p>
            </div>
          )}
        </div>

        {/* Revealed once every verdict has been viewed, and stays for the rest of the visit */}
        <div aria-live="polite" className="md:col-start-1 md:row-start-2">
          {viewedAll && (
            // Delayed so the verdict description finishes rolling open first
            <div
              className="animate-pop-in mt-10 border-t border-[color:var(--border)] pt-7 text-left"
              style={{ animationDelay: "350ms" }}
            >
              <div className="font-mono text-[11px] tracking-[0.20em] text-[color:var(--custodi-gold)]">
                WHY IT MATTERS
              </div>
              <h4 className="mt-2 text-lg font-semibold leading-snug text-[color:var(--off-white)]">
                The best time to catch a problem is before you send
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[color:var(--mid)]">
                Crypto payments usually can&apos;t be reversed. Custodi checks each one first, so you don&apos;t have
                to spot every risk yourself.
              </p>
              <ul className="mt-4 flex flex-col gap-3">
                {reasons.map((reason) => (
                  <li key={reason.title} className="border-l-2 pl-3" style={{ borderColor: reason.color }}>
                    <div className="text-sm font-semibold text-[color:var(--off-white)]">{reason.title}</div>
                    <p className="mt-0.5 text-sm leading-relaxed text-[color:var(--mid)]">{reason.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}