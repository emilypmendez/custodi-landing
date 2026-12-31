import Link from "next/link";
import { ClipboardList, Mail } from "lucide-react";
import { EARLY_ACCESS_URL } from "@/app/lib/site";
import SectionHeading from "./SectionHeading";

const steps = [
  {
    Icon: ClipboardList,
    title: "You take a short survey",
    text: "Tell us about your interests, and how you use money and crypto today.",
  },
  {
    Icon: Mail,
    title: "We may contact you",
    text: "When the app is ready for early beta testing, we may invite you to try it.",
  },
];

type EarlyAccessSectionProps = {
  title: string;
  /** One or two sentences tying early access to the page it closes. */
  children: React.ReactNode;
};

/** Closes each page: why to register, and what happens when someone does. */
const EarlyAccessSection = ({ title, children }: EarlyAccessSectionProps) => (
  <section id="early-access" className="py-20">
    <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
      <div className="rounded-2xl border border-[rgba(201,168,76,.45)] bg-[#1f1c14] px-6 py-12 lg:px-12">
        <SectionHeading eyebrow="Early Access" title={title} className="mb-10">
          {children}
        </SectionHeading>

        <ol className="mx-auto mb-10 grid max-w-3xl gap-8 md:grid-cols-2">
          {steps.map(({ Icon, title, text }) => (
            <li key={title} className="text-center">
              <div
                aria-hidden="true"
                className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[rgba(201,168,76,.12)] text-[color:var(--custodi-gold)]"
              >
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mb-2 text-xl font-semibold text-[color:var(--off-white)]">{title}</h3>
              <p className="text-balance text-base leading-relaxed text-[#e0e0e0]">{text}</p>
            </li>
          ))}
        </ol>

        <div className="flex flex-col items-center gap-4 text-center">
          <a
            href={EARLY_ACCESS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-xl bg-[color:var(--custodi-gold)] px-8 py-4 text-base font-semibold text-[color:var(--custodi-dark)] transition-colors hover:bg-[#d4b85c]"
          >
            Register for early access →
          </a>
          <p className="text-sm text-[#d0d0d0]">
            Registering doesn&apos;t guarantee a beta spot. See our{" "}
            <Link href="/privacy" className="text-[color:var(--custodi-gold)] underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default EarlyAccessSection;
