import SafetyScreenshots from "../assets/SafetyScreenshots";
import SectionHeading from "./SectionHeading";

const DemoSection = () => {
  return (
    <section className="py-20">
      <div className="mx-auto w-[min(1120px,calc(100%-48px))]">
        <SectionHeading eyebrow="Safety in Action" title="Verdicts are clear.">
          Structured reasoning. Behavioral and contextual signals. Fully traceable.
        </SectionHeading>
        <div className="text-center">
          <SafetyScreenshots />
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
