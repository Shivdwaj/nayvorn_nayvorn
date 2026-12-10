import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BRAND, FOOTER_LINKS } from "@/data/site-content";
import { NayvornLogo } from "@/components/ui/NayvornLogo";

export function Footer() {
  return (
    <footer className="relative border-t border-[#8b0d1a]/50 bg-[#000000]">
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link href="/" aria-label="Nayvorn Home" className="inline-block">
              <NayvornLogo size="lg" />
            </Link>
            <p className="mt-5 font-[family-name:var(--font-display)] text-lg font-normal text-[#fff5e1]">
              {BRAND.tagline}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#9e948d]">
              {BRAND.mission}
            </p>
            <div className="mt-6 inline-flex items-center gap-2.5 border border-[#8b0d1a]/60 bg-[#8b0d1a]/15 px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#b5a79e]">
              <span className="h-1.5 w-1.5 bg-[#8b0d1a]" />
              NETRIQ // CONTROLLED AUTONOMOUS DEFENSE
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b5a79e]">
                Platform
              </h3>
              <ul className="mt-5 space-y-3">
                {FOOTER_LINKS.platform.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#9e948d] transition-colors hover:text-[#fff5e1]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b5a79e]">
                Company &amp; Legal
              </h3>
              <ul className="mt-5 space-y-3">
                {FOOTER_LINKS.company.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-[#9e948d] transition-colors hover:text-[#fff5e1]"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#b5a79e]">
                Speak With Us
              </h3>
              <p className="mt-5 text-sm leading-relaxed text-[#9e948d]">
                Connect with Nayvorn to discuss NetrIQ architecture and
                controlled autonomous defense.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex items-center gap-2 border border-[#8b0d1a] bg-[#8b0d1a] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fff5e1] transition-colors hover:bg-[#fff5e1] hover:text-[#000000]"
              >
                <span>Contact Nayvorn</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-[#fff5e1]/[0.08] pt-8 sm:flex-row sm:items-center">
          <p className="font-mono text-xs text-[#766d66]">{BRAND.copyright}</p>
          <div className="flex items-center gap-6 font-mono text-xs text-[#766d66]">
            <Link href="/privacy" className="hover:text-[#fff5e1] transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-[#fff5e1] transition-colors">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
