import Link from "next/link";
import { Download, ShieldCheck, Wallet, type LucideIcon } from "lucide-react";
import Availability from "./Availability";
import PlatformBadges from "./PlatformBadges";

const steps: {
  number: string;
  title: string;
  description: string;
  Icon: LucideIcon;
  platforms?: boolean;
  today: string;
  soon?: string;
}[] = [
  {
    number: "01",
    title: "Download Custodi",
    description:
      "Install the desktop app on your Mac, Windows, or Linux machine. Setup takes under two minutes. Your Safety Agent activates immediately and runs locally, with no cloud dependency.",
    today: "Desktop app and on-device Safety Agent",
    platforms: true,
    Icon: Download,
  },
  {
    number: "02",
    title: "Link Your Accounts",
    description:
      "Connect your banks, wallets, and financial services using encrypted, read-permissioned integrations. Custodi never stores your credentials. Only encrypted tokens stay on your device.",
    today: "Crypto wallets",
    soon: "Banks, brokerages, and other services, using bank-grade OAuth and AES-256 encrypted tokens",
    Icon: Wallet,
  },
  {
    number: "03",
    title: "Manage Your Finances",
    description:
      "View every balance, transaction, and account in one unified dashboard. Send money with Custodi standing guard: every payment is checked, and every decision is explained.",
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

        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <li
              key={step.number}
              className="flex flex-col rounded-2xl border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] p-6 lg:p-8"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className="font-mono text-3xl font-bold text-[color:var(--custodi-gold)]">{step.number}</span>
                <div
                  aria-hidden="true"
                  className="flex h-11 w-11 items-center justify-center rounded-lg bg-[rgba(201,168,76,.12)] text-[color:var(--custodi-gold)]"
                >
                  <step.Icon className="h-6 w-6" />
                </div>
              </div>
              <h3 className="mb-3 text-xl font-semibold text-[color:var(--off-white)] lg:text-2xl">{step.title}</h3>
              <p className="text-base leading-relaxed text-[#d0d0d0] lg:text-lg">{step.description}</p>
              {step.platforms && <PlatformBadges className="mt-5" />}
              <Availability
                today={step.today}
                soon={step.soon}
                className="mt-6 border-t border-[rgba(255,255,255,.14)] pt-5"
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
