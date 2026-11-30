"use client";

import { GraduationCap, MapPin } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

export function Education() {
  const { t } = useCopy();
  const c = content.education;

  return (
    <section id="education" className="section-pad bg-beige">
      <div className="container-lux grid gap-10 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
        <SectionHeading eyebrow={t(c.eyebrow)} title={t(c.title)} />

        <Reveal delay={100}>
          <article className="card-surface relative overflow-hidden p-8 sm:p-10">
            <GraduationCap
              aria-hidden="true"
              className="pointer-events-none absolute -right-6 -top-8 h-40 w-40 text-navy/[0.04]"
              strokeWidth={1}
            />
            <p className="eyebrow text-gold">{t(c.schoolNative)}</p>
            <h3 className="text-display mt-3 text-[clamp(2rem,4vw,3rem)] leading-tight">{t(c.school)}</h3>
            <div className="gold-divider mt-6" />

            <dl className="mt-8 grid gap-7 sm:grid-cols-3">
              <div>
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-navy/50">
                  {t(c.majorLabel)}
                </dt>
                <dd className="mt-2 text-[0.98rem] font-medium leading-7 text-navy">{t(c.major)}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-navy/50">
                  {t(c.periodLabel)}
                </dt>
                <dd className="mt-2 text-[0.98rem] font-medium leading-7 text-navy">{t(c.period)}</dd>
              </div>
              <div>
                <dt className="text-[0.68rem] font-medium uppercase tracking-[0.14em] text-navy/50">
                  {t(c.locationLabel)}
                </dt>
                <dd className="mt-2 flex items-center gap-1.5 text-[0.98rem] font-medium leading-7 text-navy">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
                  {t(c.location)}
                </dd>
              </div>
            </dl>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
