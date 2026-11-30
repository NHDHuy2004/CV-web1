"use client";

import * as React from "react";
import { Effect } from "@animate-ui/react/primitives/effects/effect";

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

/** Subtle scroll reveal: fade + 16px rise + 2px blur, once, using Animate UI tokens. */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  return (
    <Effect
      inView
      inViewOnce
      inViewMargin="0px 0px -8% 0px"
      delay={delay}
      fade
      slide={{ direction: "up", offset: 16 }}
      blur={{ initialBlur: 2 }}
      className={className}
    >
      {children}
    </Effect>
  );
}
