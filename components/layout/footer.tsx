"use client";

import { ArrowUp } from "lucide-react";
import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

export function Footer() {
  const { t } = useCopy();
  const c = content.footer;

  return (
    <footer className="bg-navy text-white/65">
      <div className="container-lux flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/60 text-display text-[0.95rem] text-gold">
            NH
          </span>
          <div>
            <p className="text-display text-[1.1rem] text-white">Nguyễn Hồ Đức Huy</p>
            <p className="mt-0.5 text-[0.72rem] tracking-[0.04em]">{t(c.role)}</p>
          </div>
        </div>
        <p className="text-[0.75rem] tracking-[0.03em]">{t(c.note)}</p>
        <a
          href="#hero"
          className="inline-flex items-center gap-2 self-start text-[0.72rem] font-medium uppercase tracking-[0.14em] text-gold transition-colors duration-200 hover:text-white sm:self-auto"
        >
          {t(c.backToTop)}
          <ArrowUp aria-hidden="true" className="h-3.5 w-3.5" />
        </a>
      </div>
      <div className="border-t border-white/10">
        <div className="container-lux py-4 text-[0.68rem] tracking-[0.04em] text-white/40">
          © {new Date().getFullYear()} Nguyen Ho Duc Huy.
        </div>
      </div>
    </footer>
  );
}
