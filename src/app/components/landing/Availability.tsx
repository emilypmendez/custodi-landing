type AvailabilityProps = {
  /** What works in the app right now. */
  today?: string;
  /** What is planned. */
  soon?: string;
  className?: string;
};

/** Separates what the app does today from what is planned. Update it as features ship. */
const Availability = ({ today, soon, className = "" }: AvailabilityProps) => (
  <dl className={`space-y-3 text-sm leading-snug ${className}`}>
    {today && (
      <div>
        <dt className="font-semibold text-[color:var(--green)]">Available today</dt>
        <dd className="mt-0.5 text-[#e0e0e0]">{today}</dd>
      </div>
    )}
    {soon && (
      <div>
        <dt className="font-semibold text-[color:var(--custodi-gold)]">Coming soon</dt>
        <dd className="mt-0.5 text-[#c4c4c4]">{soon}</dd>
      </div>
    )}
  </dl>
);

export default Availability;
