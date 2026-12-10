import type { Metadata } from "next";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing the use of the Nayvorn website.",
};

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="LEGAL // TERMS"
        title="Terms & Conditions"
        description="Terms governing access to Nayvorn informational materials, architectural previews, and website resources."
      />
      <section className="bg-[#000000] py-16 lg:py-24">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 space-y-8 text-sm leading-relaxed text-[#b5a79e]">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#fff5e1]">
              1. Informational Purpose
            </h2>
            <p className="mt-2.5 text-[#9e948d]">
              Materials, architectural diagrams, incident simulations, and
              dashboard previews presented on this website are provided for
              informational and illustrative purposes regarding Nayvorn and
              NetrIQ.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#fff5e1]">
              2. Intellectual Property
            </h2>
            <p className="mt-2.5 text-[#9e948d]">
              The Nayvorn name, NetrIQ product name, visual marks, text, and
              interface designs on this site remain the property of Nayvorn. All
              rights reserved.
            </p>
          </div>
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-xl font-normal text-[#fff5e1]">
              3. Acceptable Use
            </h2>
            <p className="mt-2.5 text-[#9e948d]">
              You agree not to disrupt, probe, or attempt unauthorized access to
              the website or its supporting services.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
