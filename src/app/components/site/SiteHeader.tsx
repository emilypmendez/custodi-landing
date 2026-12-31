"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { EARLY_ACCESS_URL, NAV_LINKS } from "@/app/lib/site";
import ShieldLogo from "./ShieldLogo";

const SiteHeader = () => {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(42,42,42,.85)] bg-[#141414e6] backdrop-blur-md">
      <div className="mx-auto flex w-[min(1120px,calc(100%-48px))] flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 md:flex-nowrap md:py-4">
        <Link href="/" className="flex items-center gap-3">
          <ShieldLogo />
          <span className="whitespace-nowrap font-serif text-[16px] font-bold tracking-[0.18em] text-[color:var(--custodi-white)]">
            CUSTODI
            <span className="hidden text-[12px] font-light text-white lg:inline"> | Your finances. Guarded.</span>
          </span>
        </Link>

        {/* Phones: a full-width second row, so every page stays reachable */}
        <nav
          aria-label="Main navigation"
          className="order-last -mx-2 flex w-[calc(100%+1rem)] justify-between text-sm md:order-none md:mx-0 md:w-auto md:gap-1"
        >
          {NAV_LINKS.map(({ label, href }) => {
            const active = pathname === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2 py-2 transition-colors hover:bg-[#1e1e1e] md:px-3 ${
                  active ? "text-[color:var(--custodi-gold)]" : "text-[#d0d0d0] hover:text-[color:var(--off-white)]"
                }`}
              >
                {label}
              </Link>
            );
          })}
        </nav>

        <a
          href={EARLY_ACCESS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 whitespace-nowrap rounded-lg border border-[color:var(--custodi-gold)] px-3 py-2 text-xs font-medium text-[color:var(--custodi-gold)] transition-colors hover:bg-[rgba(201,168,76,.10)] sm:px-4 sm:text-sm"
        >
          Register<span className="hidden sm:inline"> for early access</span> →
        </a>
      </div>
    </header>
  );
};

export default SiteHeader;
