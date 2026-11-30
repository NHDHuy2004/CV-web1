"use client";

import { Reveal } from "@/components/ui/reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  lead?: string;
  inverse?: boolean;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  lead,
  inverse = false,
  className = "",
}: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <p className="eyebrow text-gold">{eyebrow}</p>
      <h2
        className={`text-display mt-4 max-w-2xl text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.08] ${
          inverse ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {lead ? (
        <p className={`mt-5 max-w-2xl text-[0.98rem] leading-8 ${inverse ? "text-white/70" : "text-charcoal/80"}`}>
          {lead}
        </p>
      ) : null}
      <div className="gold-divider mt-7" />
    </Reveal>
  );
}
