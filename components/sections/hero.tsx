"use client";

import Image from "next/image";
import { Effects } from "@animate-ui/react/primitives/effects/effect";
import { ArrowDown, ArrowUpRight, Download, Mail } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";
import { CV_PATH, PORTRAIT_PATH } from "@/lib/site";

export function Hero() {
  const { t } = useCopy();
  const c = content.hero;

  return (
    <section id="hero" className="relative overflow-hidden bg-beige pt-[4.5rem]">
      <div className="paper-grain pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-40 -top-24 h-[38rem] w-[38rem] rounded-full border border-gold/20"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 -top-10 h-[30rem] w-[30rem] rounded-full border border-gold/10"
        aria-hidden="true"
      />

      <div className="container-lux relative grid min-h-[calc(100svh-4.5rem)] items-center gap-16 py-16 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 lg:py-10">
        <div>
          <p className="eyebrow text-gold">{t(c.eyebrow)}</p>

          <h1 className="text-display mt-6 text-[clamp(3.25rem,7.6vw,6.5rem)] leading-[0.94]">
            <span className="block text-[0.38em] font-sans font-medium normal-case tracking-[0.02em] text-charcoal/70">
              {t(c.greeting)}
            </span>
            <span className="mt-2 block">{t(c.name)}</span>
          </h1>

          <div className="mt-8 space-y-5">
            <Effects fade slide={{ direction: "up", offset: 16 }} blur={{ initialBlur: 2 }} holdDelay={90}>
              <p className="max-w-xl text-[0.78rem] font-semibold uppercase tracking-[0.14em] text-gold">
                {t(c.role)}
              </p>
              <p className="max-w-xl text-[1rem] leading-8 text-charcoal/85">{t(c.intro)}</p>
              <p className="max-w-xl border-l border-gold/60 pl-4 text-[0.95rem] leading-8 text-charcoal/70">
                {t(c.note)}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <ActionLink
                  href="#experience"
                  variant="primary"
                  icon={ArrowUpRight}
                  className="px-5 py-3 text-[0.78rem] font-medium tracking-[0.04em]"
                >
                  {t(c.ctaExperience)}
                </ActionLink>
                <ActionLink
                  href={CV_PATH}
                  download
                  variant="outline"
                  icon={Download}
                  className="px-5 py-3 text-[0.78rem] font-medium tracking-[0.04em]"
                >
                  {t(c.ctaCv)}
                </ActionLink>
                <ActionLink
                  href="#contact"
                  variant="quiet"
                  icon={Mail}
                  className="px-3 py-3 text-[0.78rem] font-medium tracking-[0.04em]"
                >
                  {t(c.ctaContact)}
                </ActionLink>
              </div>
            </Effects>
          </div>

          <div className="mt-14 hidden items-center gap-3 text-[0.62rem] font-medium uppercase tracking-[0.22em] text-navy/50 lg:flex">
            <ArrowDown aria-hidden="true" className="h-3.5 w-3.5 text-gold" />
            <span>{t(c.scroll)}</span>
            <span className="h-px w-16 bg-gold/50" />
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[30rem] pb-10 lg:pb-0">
          <div
            className="absolute -left-8 top-10 hidden h-[26rem] w-[26rem] rounded-t-full border border-gold/25 sm:block"
            aria-hidden="true"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-t-[11rem] rounded-b-[1.75rem] border border-gold/50 bg-white p-2 shadow-[0_40px_90px_-55px_rgba(23,43,58,0.85)] sm:rounded-t-[13rem]">
            <div className="relative h-full w-full overflow-hidden rounded-t-[10.5rem] rounded-b-[1.25rem] sm:rounded-t-[12.5rem]">
              <Image
                src={PORTRAIT_PATH}
                alt={t(c.portraitAlt)}
                fill
                priority
                sizes="(max-width: 1024px) 82vw, 30rem"
                className="object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy/25 via-transparent to-transparent"
                aria-hidden="true"
              />
            </div>
          </div>

          <div className="absolute -bottom-2 left-0 max-w-[19rem] border border-white/15 bg-navy px-6 py-5 text-white shadow-[0_30px_60px_-40px_rgba(23,43,58,0.9)] sm:-left-6 sm:-bottom-6">
            <p className="eyebrow text-gold">{t(c.availability)}</p>
            <p className="text-display mt-2 text-[1.35rem] leading-snug">{t(c.sideLabel)}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
