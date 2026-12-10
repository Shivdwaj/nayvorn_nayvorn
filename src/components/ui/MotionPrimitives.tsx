"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function Reveal({
  children,
  className = "",
  delay = 0,
  y = 18,
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "text-center mx-auto items-center" : "text-left items-start";

  return (
    <Reveal className={`flex flex-col max-w-3xl ${alignment} ${className}`}>
      <div className="inline-flex items-center gap-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#b5a79e]">
        <span className="h-2 w-2 bg-[#8b0d1a] shadow-[0_0_10px_rgba(139,13,26,0.9)]" />
        <span>{eyebrow}</span>
      </div>

      <h2 className="mt-4 font-[family-name:var(--font-display)] text-3xl font-normal tracking-[-0.025em] text-[#fff5e1] sm:text-4xl lg:text-[3.05rem] lg:leading-[1.08]">
        {title}
      </h2>

      {description && (
        <p className="mt-5 text-base leading-relaxed text-[#9e948d] sm:text-lg">
          {description}
        </p>
      )}
    </Reveal>
  );
}
