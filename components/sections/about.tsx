"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

export function About() {
  const { t } = useCopy();
  const c = content.about;
  const facts = [c.facts.fullName, c.facts.career, c.facts.position, c.facts.education, c.facts.period];

  return (
    <section id="about" className="section-pad bg-white">
      <div className="container-lux grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:items-start lg:gap-20">
        <div>
          <SectionHeading eyebrow={t(c.eyebrow)} title={t(c.title)} />
          <Reveal delay={90}>
            <p className="mt-8 max-w-xl text-[1.02rem] leading-[1.95] text-charcoal/85">{t(c.body)}</p>
          </Reveal>
        </div>

        <Reveal delay={130}>
          <div className="card-surface h-full p-8 sm:p-10">
            <div className="flex items-center justify-between gap-4">
              <p className="eyebrow text-gold">{t(c.factsTitle)}</p>
              <span className="h-px w-14 bg-gold/50" />
            </div>
            <dl className="mt-6 divide-y divide-navy/10">
              {facts.map((fact) => (
                <div key={fact.label.en} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr] sm:gap-6">
                  <dt className="text-[0.72rem] font-medium uppercase tracking-[0.12em] text-navy/50">
                    {t(fact.label)}
                  </dt>
                  <dd className="text-[0.95rem] font-medium leading-7 text-navy">{t(fact.value)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
