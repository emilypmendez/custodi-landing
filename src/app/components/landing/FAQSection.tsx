import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/app/components/ui/accordion";
import SectionHeading from "./SectionHeading";

const faqs = [
  {
    q: "What is Custodi?",
    a: "Custodi is a desktop application for individuals and businesses that connects your external financial accounts, displays all your financial details in one place, and stands guard over every transaction with bank-grade encryption and mandatory safety checks — locally, on your machine. No data leaves your device. Available today: crypto wallets, and safety checks when you send. Coming soon: linking your bank and brokerage accounts, and Custodi for businesses.",
  },
  {
    q: "Why is Custodi a desktop app and not a web app?",
    a: "Security features like OS-level key vaults, offline-first data caching, and local AI evaluation are only possible in a native desktop environment. A browser tab cannot isolate credentials from other apps, cannot run AI evaluation without a server, and cannot guarantee zero data exfiltration. Custodi is a desktop application by design.",
  },
  {
    q: "How does the Safety Agent work?",
    a: "The Personal Safety Agent runs entirely on your device. Before any transaction can be broadcast, it evaluates five behavioral signals: trust graph integrity, amount anomaly, 14-day rolling baseline, AML velocity screening, and social engineering detection — all locally with no external API calls.",
  },
  {
    q: "Can a RED verdict be overridden?",
    a: "No. There is no path from a RED verdict to execution. The transaction is blocked with no override path. Social engineering, anomalous amounts, or AML flags trigger a hard stop. Safety is enforced at the orchestration layer — not at the interface.",
  },
  {
    q: "What happens with an AMBER verdict?",
    a: "AMBER enforces a mandatory cooling-off period. The transaction is paused and you must reconfirm after the timer completes. This protects against pressure or impulsive decisions. You cannot skip the timer.",
  },
  {
    q: "How are my credentials and keys stored?",
    a: "All credentials and private keys are stored in a Tauri Stronghold vault — an OS-level encrypted store isolated from the filesystem, inaccessible to other apps, and never written to unprotected disk. Keys are never exposed in memory beyond their immediate use.",
  },
  {
    q: "Does Custodi send any data to external servers?",
    a: "No financial data ever leaves your machine. There are no telemetry calls, no remote logging, and no server-side storage of your account information. Safety evaluation runs entirely on-device. Network access only happens when you initiate a sync or broadcast a cleared transaction.",
  },
  {
    q: "Which platforms does Custodi support?",
    a: "Custodi is available for macOS, Windows, and Linux.",
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="py-20">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <SectionHeading eyebrow="FAQ" title="Common questions.">
            Everything you need to know about Custodi.
        </SectionHeading>

        <div className="mx-auto max-w-3xl">
          <Accordion type="single" collapsible className="space-y-3">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                value={`faq-${i}`}
                className="rounded-2xl border border-[rgba(255,255,255,.14)] bg-[#1a1a1a] px-6"
              >
                <AccordionTrigger className="gap-4 text-left text-lg font-semibold text-[color:var(--custodi-gold)] hover:no-underline">
                  {faq.q}
                </AccordionTrigger>
                <AccordionContent className="text-base leading-relaxed text-[#e0e0e0]">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
