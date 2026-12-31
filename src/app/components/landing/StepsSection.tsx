import Link from "next/link";
import { Download, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";
import Availability from "./Availability";

const steps: {
  number: string;
  title: string;
  points: string[];
  Icon: LucideIcon;
  today: string;
  soon?: string;
}[] = [
  {
    number: "01",
    title: "Download Custodi",
    points: [
      "Install on macOS, Windows, or Linux",
      "Set up in under two minutes",
      "Your Safety Agent starts right away and runs locally, with no cloud dependency",
    ],
    today: "Desktop app and on-device Safety Agent",
    Icon: Download,
  },
  {
    number: "02",
    title: "Link Your Accounts",
    points: [
      "Connect banks, wallets, and financial services",
      "Integrations are encrypted and read-permissioned",
      "Your credentials are never stored. Only encrypted tokens stay on your device",
    ],
    today: "Crypto wallets",
    soon: "Banks, brokerages, and other services, using bank-grade OAuth and AES-256 encrypted tokens",
    Icon: Wallet,
  },
  {
    number: "03",
    title: "Manage Your Finances",
    points: [
      "See every balance, transaction, and account in one dashboard",
      "Every payment is checked before it goes out",
      "Every decision is explained",
    ],
    today: "Crypto balances, and safety checks when you send",
    soon: "Bank balances and transfers",
    Icon: ShieldCheck,
  },
];

const StepsSection = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <div className="mb-12 text-center">
          <span className="mb-4 block font-mono text-sm uppercase tracking-[0.16em] text-[color:var(--custodi-gold)]">
            How It Works
          </span>
          <h2 className="mb-6 text-3xl font-bold leading-tight text-[color:var(--off-white)] sm:text-4xl lg:text-5xl">
            Up and running in <span className="text-[color:var(--custodi-gold)]">three steps.</span>
          </h2>
          <p className="mx-auto max-w-2xl text-balance text-lg leading-relaxed text-[#d0d0d0] sm:text-xl">
            From download to full financial oversight in minutes.
          </p>
        </div>

        {/* Two shared rows (steps, availability) keep the dividers level across cards */}
        <ol className="grid gap-6 md:grid-cols-3 md:grid-rows-[1fr_auto]">
          {steps.map((step) => (
            <li
              key={step.number}
              className="rounded-2xl md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0 border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] p-6 lg:p-8"
            >
              <div>
                <div
                  aria-hidden="true"
                  className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(201,168,76,.12)] text-[color:var(--custodi-gold)]"
                >
                  <step.Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-4 text-center text-xl font-semibold text-[color:var(--off-white)]">
                  <span className="text-[color:var(--custodi-gold)]">{step.number} -</span> {step.title}
                </h3>
                <ul className="mb-6 list-disc space-y-3 pl-5 text-base leading-snug text-[#e0e0e0] marker:text-[color:var(--custodi-gold)]">
                  {step.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
              <Availability
                today={step.today}
                soon={step.soon}
                className="border-t border-[rgba(255,255,255,.14)] pt-5"
              />
            </li>
          ))}
        </ol>

        {/* Bottom CTA */}
        <div className="mt-12 flex flex-col items-center gap-3">
          <Link
            href="https://forms.gle/7oQbghFgYigpJPZW9"
            target="_blank"
            className="inline-flex items-center justify-center rounded-lg bg-[color:var(--custodi-gold)] px-6 py-3 text-sm font-semibold text-[color:var(--custodi-dark)] transition-colors hover:bg-[#d4b85c]"
          >
            Request Early Access →
          </Link>
          <p className="text-sm text-[#c4c4c4]">
            No spam. Just release updates and early access instructions.
          </p>
        </div>
      </div>
    </section>
  );
};

export default StepsSection;
