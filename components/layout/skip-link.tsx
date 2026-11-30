"use client";

import { useCopy } from "@/components/providers/language-provider";
import { content } from "@/lib/content";

export function SkipLink() {
  const { t } = useCopy();

  return (
    <a
      href="#main"
      className="skip-link rounded-full bg-navy px-5 py-2.5 text-[0.78rem] font-medium text-white"
    >
      {t(content.skip)}
    </a>
  );
}
