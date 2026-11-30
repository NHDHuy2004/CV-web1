"use client";

import * as React from "react";
import { Button } from "@animate-ui/react/primitives/buttons/button";
import type { LucideIcon } from "lucide-react";

type Variant = "primary" | "outline" | "quiet" | "light";

type ActionLinkProps = {
  href: string;
  children: React.ReactNode;
  icon?: LucideIcon;
  variant?: Variant;
  className?: string;
  download?: boolean;
  external?: boolean;
  ariaLabel?: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
};

const variants: Record<Variant, string> = {
  primary:
    "border-navy bg-navy text-white hover:border-navy-soft hover:bg-navy-soft hover:shadow-[0_18px_35px_-24px_rgba(23,43,58,0.9)]",
  outline:
    "border-navy/25 bg-white/40 text-navy hover:border-gold hover:bg-white hover:text-navy",
  quiet:
    "border-transparent bg-transparent text-navy hover:border-gold/40 hover:bg-white/50",
  light:
    "border-white/30 bg-white/10 text-white hover:border-gold hover:bg-white/20",
};

export function ActionLink({
  href,
  children,
  icon: Icon,
  variant = "primary",
  className = "",
  download,
  external,
  ariaLabel,
  onClick,
}: ActionLinkProps) {
  return (
    <Button asChild tapScale={0.98} className={`group inline-flex rounded-full ${variants[variant]} ${className}`}>
      <a
        href={href}
        download={download}
        target={external ? "_blank" : undefined}
        rel={external ? "noreferrer noopener" : undefined}
        aria-label={ariaLabel}
        onClick={onClick}
      >
        <span>{children}</span>
        {Icon ? (
          <Icon
            aria-hidden="true"
            className="h-4 w-4 shrink-0 transition-transform duration-300 ease-out group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
          />
        ) : null}
      </a>
    </Button>
  );
}
