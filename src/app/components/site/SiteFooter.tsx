import Link from "next/link";
import PlatformBadges from "@/app/components/landing/PlatformBadges";
import ShieldLogo from "./ShieldLogo";

const SiteFooter = () => (
  <footer className="border-t border-[rgba(255,255,255,.14)] bg-[#111111] py-12">
    <div className="mx-auto flex w-[min(1120px,calc(100%-48px))] flex-col items-center gap-4 text-center">
      <div className="flex items-center gap-2">
        <ShieldLogo />
        <span className="font-serif text-sm font-semibold tracking-wide text-[color:var(--off-white)]">
          CUSTODI
          <span className="text-[12px] font-light tracking-[0.18em] text-white"> | Your finances. Guarded.</span>
        </span>
      </div>
      <p className="text-sm text-[#c4c4c4]">Where safety is mandatory and baked into every layer.</p>
      <div className="flex items-center gap-3">
        <span className="font-mono text-xs uppercase tracking-[0.16em] text-[#c4c4c4]">Desktop app for</span>
        <PlatformBadges variant="icons" />
      </div>
      <div className="flex items-center gap-6 text-sm text-[#c4c4c4]">
        <Link href="/privacy" className="transition-colors hover:text-[color:var(--custodi-gold)]">
          Privacy Policy
        </Link>
        <span aria-hidden="true" className="opacity-30">|</span>
        <Link href="/terms" className="transition-colors hover:text-[color:var(--custodi-gold)]">
          Terms &amp; Conditions
        </Link>
      </div>
      <p className="text-sm text-[#c4c4c4]">© {new Date().getFullYear()} Custodi. All rights reserved.</p>
    </div>
  </footer>
);

export default SiteFooter;
