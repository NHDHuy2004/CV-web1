"use client";

import { Check, Copy, Download, Mail, MapPin, Phone, UserRound } from "lucide-react";
import { CopyButton, CopyButtonIcon } from "@animate-ui/react/primitives/buttons/copy";
import { ActionLink } from "@/components/ui/action-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";
import { CV_PATH, EMAIL, EMAIL_HREF, PHONE_DISPLAY, PHONE_HREF } from "@/lib/site";

export function Contact() {
  const { t } = useCopy();
  const c = content.contact;

  return (
    <section id="contact" className="section-pad relative overflow-hidden bg-beige">
      <div
        className="pointer-events-none absolute -right-32 top-10 h-[30rem] w-[30rem] rounded-full border border-gold/20"
        aria-hidden="true"
      />
      <div className="container-lux relative grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
        <div>
          <SectionHeading eyebrow={t(c.eyebrow)} title={t(c.title)} lead={t(c.lead)} />
          <div className="mt-10 flex flex-wrap gap-3">
            <ActionLink
              href={PHONE_HREF}
              variant="primary"
              icon={Phone}
              ariaLabel={`${t(c.call)} ${PHONE_DISPLAY}`}
              className="px-5 py-3 text-[0.78rem] font-medium tracking-[0.04em]"
            >
              {t(c.call)}
            </ActionLink>
            <ActionLink
              href={EMAIL_HREF}
              variant="outline"
              icon={Mail}
              className="px-5 py-3 text-[0.78rem] font-medium tracking-[0.04em]"
            >
              {t(c.emailCta)}
            </ActionLink>
            <ActionLink
              href={CV_PATH}
              download
              variant="quiet"
              icon={Download}
              className="px-3 py-3 text-[0.78rem] font-medium tracking-[0.04em]"
            >
              {t(c.cv)}
            </ActionLink>
          </div>
        </div>

        <Reveal delay={110}>
          <div className="card-surface h-full p-8 sm:p-10">
            <ul className="divide-y divide-navy/10">
              <li className="flex items-start gap-4 py-4 first:pt-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-beige/60 text-gold">
                  <UserRound aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="eyebrow text-navy/50">{t(c.nameLabel)}</p>
                  <p className="mt-1 text-[1rem] font-medium">{t(c.name)}</p>
                </div>
              </li>

              <li className="flex items-start gap-4 py-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-beige/60 text-gold">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="eyebrow text-navy/50">{t(c.phoneLabel)}</p>
                  <a
                    href={PHONE_HREF}
                    className="mt-1 inline-block text-[1rem] font-medium transition-colors duration-200 hover:text-gold"
                  >
                    {PHONE_DISPLAY}
                  </a>
                </div>
              </li>

              <li className="flex items-start gap-4 py-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-beige/60 text-gold">
                  <Mail aria-hidden="true" className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-navy/50">{t(c.emailLabel)}</p>
                  <div className="mt-1 flex items-center gap-2">
                    <a
                      href={EMAIL_HREF}
                      className="truncate text-[1rem] font-medium transition-colors duration-200 hover:text-gold"
                    >
                      {EMAIL}
                    </a>
                    <CopyButton
                      content={EMAIL}
                      delay={1600}
                      aria-label={t(c.copyLabel)}
                      tapScale={0.94}
                      className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-navy/15 text-navy/60 transition-colors duration-200 hover:border-gold hover:text-gold"
                    >
                      <CopyButtonIcon
                        icon={<Copy aria-hidden="true" className="h-3.5 w-3.5" />}
                        copiedIcon={<Check aria-hidden="true" className="h-3.5 w-3.5" />}
                      />
                    </CopyButton>
                  </div>
                </div>
              </li>

              <li className="flex items-start gap-4 py-4">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-beige/60 text-gold">
                  <MapPin aria-hidden="true" className="h-4 w-4" />
                </span>
                <div>
                  <p className="eyebrow text-navy/50">{t(c.locationLabel)}</p>
                  <p className="mt-1 text-[1rem] font-medium">{t(c.location)}</p>
                </div>
              </li>

              <li className="flex items-start gap-4 py-4 last:pb-0">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-gold/40 bg-beige/60 text-gold">
                  <span className="text-display text-[0.9rem]">W</span>
                </span>
                <div>
                  <p className="eyebrow text-navy/50">{t(c.websiteLabel)}</p>
                  <p className="mt-1 text-[1rem] font-medium text-navy/60">{t(c.website)}</p>
                </div>
              </li>
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
