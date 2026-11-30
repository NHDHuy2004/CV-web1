"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import {
  ReducedMotionConfig,
  useMotionTokens,
  useShouldReduceMotion,
} from "@animate-ui/react/utils/motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { ActionLink } from "@/components/ui/action-link";
import { useCopy, useLanguage } from "@/components/providers/language-provider";
import { content } from "@/lib/content";
import { NAV_ITEMS } from "@/lib/site";

function LanguageToggle() {
  const { locale, setLocale } = useLanguage();
  const { t } = useCopy();

  return (
    <div
      className="flex items-center rounded-full border border-navy/15 bg-white/50 p-0.5"
      role="group"
      aria-label={t(content.header.languageLabel)}
    >
      {(["en", "vi"] as const).map((option) => (
        <Button
          key={option}
          type="button"
          tapScale={0.96}
          onClick={() => setLocale(option)}
          aria-pressed={locale === option}
          className={`rounded-full px-2.5 py-1 text-[0.65rem] font-semibold tracking-[0.12em] transition-[background-color,color] duration-200 ease-out ${
            locale === option
              ? "bg-navy text-white"
              : "text-navy/60 hover:bg-navy/5 hover:text-navy"
          }`}
        >
          {option.toUpperCase()}
        </Button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useCopy();
  const [open, setOpen] = React.useState(false);
  const [active, setActive] = React.useState<string>("hero");
  const toggleRef = React.useRef<HTMLButtonElement>(null);
  const firstLinkRef = React.useRef<HTMLAnchorElement>(null);
  const { transition: motionTransition } = useMotionTokens();

  React.useEffect(() => {
    const sections = document.querySelectorAll<HTMLElement>("section[id]");
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  React.useEffect(() => {
    if (!open) return;
    firstLinkRef.current?.focus();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [open]);

  const close = React.useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => toggleRef.current?.focus());
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-navy/10 bg-beige/85 backdrop-blur-xl">
      <div className="container-lux flex h-[4.5rem] items-center justify-between gap-4">
        <a
          href="#hero"
          className="group flex items-center gap-3 rounded-sm"
          aria-label="Nguyen Ho Duc Huy — back to top"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/70 text-display text-[0.95rem] text-navy transition-colors duration-300 group-hover:border-gold group-hover:bg-gold/10">
            NH
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="text-display text-[1.05rem] tracking-[0.02em]">Nguyễn Hồ Đức Huy</span>
            <span className="eyebrow mt-1 text-[0.55rem] text-gold">Hospitality</span>
          </span>
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative py-2 text-[0.78rem] font-medium tracking-[0.06em] transition-colors duration-300 ease-out after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                      isActive ? "text-gold after:scale-x-100" : "text-navy/70 hover:text-navy"
                    }`}
                  >
                    {t(content.nav[item.labelKey])}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LanguageToggle />
          </div>
          <div className="hidden md:block">
            <ActionLink
              href="#contact"
              variant="primary"
              icon={ArrowUpRight}
              className="px-4 py-2 text-[0.75rem] font-medium tracking-[0.04em]"
            >
              {t(content.header.cta)}
            </ActionLink>
          </div>

          <Button
            ref={toggleRef}
            type="button"
            tapScale={0.96}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-navy/20 text-navy lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? t(content.header.menuClose) : t(content.header.menuOpen)}
            onClick={() => (open ? close() : setOpen(true))}
          >
            {open ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      <ReducedMotionConfig>
        <AnimatePresence>
          {open ? (
            <MobileNavigation
              key="mobile-navigation"
              close={close}
              firstLinkRef={firstLinkRef}
              transition={motionTransition.menu}
            />
          ) : null}
        </AnimatePresence>
      </ReducedMotionConfig>
    </header>
  );
}

function MobileNavigation({
  close,
  firstLinkRef,
  transition,
}: {
  close: () => void;
  firstLinkRef: React.RefObject<HTMLAnchorElement | null>;
  transition: React.ComponentProps<typeof motion.div>["transition"];
}) {
  const reduce = useShouldReduceMotion();
  const { t } = useCopy();

  return (
    <motion.div
      id="mobile-navigation"
      initial={{ opacity: 0, transform: reduce ? "none" : "translateY(-10px)" }}
      animate={{ opacity: 1, transform: "translateY(0)" }}
      exit={{ opacity: 0, transform: reduce ? "none" : "translateY(-10px)", transition }}
      transition={transition}
      className="border-t border-navy/10 bg-beige/95 px-6 pb-8 pt-4 shadow-[0_24px_60px_-40px_rgba(23,43,58,0.7)] backdrop-blur-xl lg:hidden"
    >
      <nav aria-label="Mobile">
        <ul className="flex flex-col">
          {NAV_ITEMS.map((item, index) => (
            <li key={item.id} className="border-b border-navy/10 last:border-b-0">
              <a
                ref={index === 0 ? firstLinkRef : undefined}
                href={`#${item.id}`}
                onClick={close}
                className="flex items-center justify-between py-4 text-display text-2xl text-navy transition-colors duration-200 hover:text-gold"
              >
                {t(content.nav[item.labelKey])}
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-gold" />
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="sm:hidden">
          <LanguageToggle />
        </div>
        <ActionLink
          href="#contact"
          variant="outline"
          icon={ArrowUpRight}
          className="px-4 py-2 text-[0.75rem] font-medium tracking-[0.04em]"
          onClick={close}
        >
          {t(content.header.cta)}
        </ActionLink>
      </div>
    </motion.div>
  );
}
