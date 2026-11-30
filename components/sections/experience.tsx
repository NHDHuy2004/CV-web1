"use client";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

export function Experience() {
  const { t } = useCopy();
  const c = content.experience;

  return (
    <section id="experience" className="section-pad relative overflow-hidden bg-beige">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="container-lux relative grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow={t(c.eyebrow)} title={t(c.title)} lead={t(c.lead)} />
        </div>

        <ol className="relative space-y-8">
          <span className="absolute bottom-4 left-[1.05rem] top-4 w-px bg-navy/15" aria-hidden="true" />
          {c.items.map((item, index) => (
            <li key={item.index} className="relative pl-12">
              <span
                className="absolute left-0 top-7 flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 bg-beige text-[0.68rem] font-semibold tracking-[0.08em] text-gold"
                aria-hidden="true"
              >
                {item.index}
              </span>
              <Reveal delay={index * 80}>
                <article className="experience-card card-surface p-7 sm:p-8">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="eyebrow text-gold">{t(item.organization)}</p>
                      <h3 className="text-display mt-2 text-[1.7rem] leading-tight">{t(item.role)}</h3>
                    </div>
                    <span className="rounded-full border border-navy/15 bg-beige/60 px-3 py-1.5 text-[0.7rem] font-medium tracking-[0.04em] text-navy/70">
                      {t(item.period)}
                    </span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {t(item.duties).map((duty) => (
                      <li key={duty} className="flex gap-3 text-[0.92rem] leading-7 text-charcoal/80">
                        <span className="mt-[0.7rem] h-1 w-1 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                        <span>{duty}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
