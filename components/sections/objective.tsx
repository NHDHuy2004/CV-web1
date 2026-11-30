"use client";

import { BriefcaseBusiness, Hotel, Quote } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

export function Objective() {
  const { t } = useCopy();
  const c = content.objective;

  return (
    <section id="objective" className="section-pad relative overflow-hidden bg-navy text-white">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-[0.08]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 bottom-[-14rem] h-[32rem] w-[32rem] rounded-t-full border border-gold/15"
        aria-hidden="true"
      />
      <div className="container-lux relative grid gap-12 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <SectionHeading inverse eyebrow={t(c.eyebrow)} title={t(c.title)} />

        <Reveal delay={100}>
          <div className="relative border-l border-gold/50 pl-7 sm:pl-9">
            <Quote
              aria-hidden="true"
              className="absolute -left-[1.15rem] -top-3 h-9 w-9 fill-navy text-gold/40"
              strokeWidth={1}
            />
            <p className="text-display text-[clamp(1.5rem,3vw,2.35rem)] leading-[1.4] text-white">
              {t(c.body)}
            </p>
            <div className="mt-9 grid gap-4 sm:grid-cols-2">
              <div className="border border-white/15 bg-white/[0.04] px-5 py-4">
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <BriefcaseBusiness aria-hidden="true" className="h-3.5 w-3.5" />
                  {t(c.seekingLabel)}
                </p>
                <p className="mt-2 text-[0.95rem] font-medium">{t(c.seekingValue)}</p>
              </div>
              <div className="border border-white/15 bg-white/[0.04] px-5 py-4">
                <p className="eyebrow flex items-center gap-2 text-gold">
                  <Hotel aria-hidden="true" className="h-3.5 w-3.5" />
                  {t(c.placeLabel)}
                </p>
                <p className="mt-2 text-[0.95rem] font-medium">{t(c.placeValue)}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
