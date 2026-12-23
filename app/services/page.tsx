import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Steps from "@/components/Steps";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBand, PageHero, SectionHeading, ServiceGrid } from "@/components/sections";
import { breadcrumbJsonLd } from "@/lib/seo";
import { otherServices } from "@/lib/site";

export const metadata: Metadata = {
  title: "Tax Services | Self-Employed, Rental, Crypto, Military & More",
  description:
    "Personal Canadian tax services from MelG: self-employment, real estate, rental, family, military, Indigenous, crypto, non-resident, back taxes, GST, Disability Tax Credit and benefit applications.",
  alternates: { canonical: "/services/" },
  openGraph: { url: "/services/" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Services", "/services/")} />
      <PageHero
        eyebrow="Our services"
        title="Dreaming of a king-size lifestyle? We help you get there."
        highlight={["king-size", "lifestyle?"]}
        intro="We optimize your tax returns with comprehensive personal Canadian tax services, filed accurately, on time and with every credit you're entitled to."
      />

      <section className="container-x py-24 md:py-32">
        <div className="mb-16">
          <SectionHeading
            eyebrow="Core services"
            title="Personal Canadian tax services"
            highlight={["Canadian"]}
          />
        </div>
        <ServiceGrid />
      </section>

      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="mb-16">
            <SectionHeading
              eyebrow="Other services"
              title="Other personal Canadian income tax services"
              highlight={["income", "tax"]}
              intro="Whatever your situation, from your first return to catching up on years of back taxes, we can help."
            />
          </div>
          <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {otherServices.map((s) => (
              <StaggerItem
                as="li"
                key={s}
                className="group flex items-center gap-4 rounded-2xl border border-ink/8 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-brand-purple/30 hover:shadow-xl hover:shadow-brand-purple/10"
              >
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-purple/10 text-brand-purple transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                  <Icon name="check" className="size-4" />
                </span>
                <span className="font-semibold text-ink">{s}</span>
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal delay={0.2}>
            <p className="mt-10 text-center text-muted">
              Don&apos;t see your situation listed?{" "}
              <a href="/contact/" className="font-bold text-brand-purple underline underline-offset-4">
                Ask us. We probably handle it.
              </a>
            </p>
          </Reveal>
        </div>
      </section>

      <section className="grain relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div className="container-x relative">
          <div className="mb-20">
            <SectionHeading
              light
              center
              eyebrow="Our process"
              title="Simple. Secure. Done for you."
              highlight={["Done"]}
            />
          </div>
          <Steps />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
