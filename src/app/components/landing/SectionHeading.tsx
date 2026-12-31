import type { ReactNode } from "react";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  children?: ReactNode;
  className?: string;
};

/** The centered label, title, and intro at the top of each landing section. */
const SectionHeading = ({ eyebrow, title, children, className = "mb-12" }: SectionHeadingProps) => (
  <div className={`text-center ${className}`}>
    <span className="mb-4 block font-mono text-sm uppercase tracking-[0.16em] text-[color:var(--custodi-gold)]">
      {eyebrow}
    </span>
    <h2 className="mb-6 text-balance text-3xl font-bold leading-tight text-[color:var(--off-white)] sm:text-4xl lg:text-5xl">
      {title}
    </h2>
    {children && (
      <p className="mx-auto max-w-2xl text-balance text-lg leading-relaxed text-[#d0d0d0] sm:text-xl">{children}</p>
    )}
  </div>
);

export default SectionHeading;
