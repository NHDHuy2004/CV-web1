"use client";

import { Check, HeartHandshake, Laptop, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

const icons = {
  professional: Users,
  office: Laptop,
  personal: HeartHandshake,
} as const;

export function Skills() {
  const { t } = useCopy();
  const c = content.skills;

  return (
    <section id="skills" className="section-pad bg-white">
      <div className="container-lux">
        <SectionHeading eyebrow={t(c.eyebrow)} title={t(c.title)} />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {c.groups.map((group, index) => {
            const Icon = icons[group.key];
            return (
              <Reveal key={group.key} delay={index * 90} className="h-full">
                <article className="card-surface flex h-full flex-col p-8">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/45 bg-beige/60 text-gold">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="text-display mt-6 text-[1.7rem] leading-tight">{t(group.title)}</h3>
                  <div className="gold-divider mt-4" />
                  <ul className="mt-6 space-y-3.5">
                    {t(group.items).map((item) => (
                      <li key={item} className="flex gap-3 text-[0.9rem] leading-6 text-charcoal/80">
                        <Check aria-hidden="true" className="mt-1 h-3.5 w-3.5 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
