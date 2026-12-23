import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { CtaBand, PageHero, SectionHeading, ServiceMarquee, WhyChooseGrid } from "@/components/sections";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | Trusted Canadian Tax Experts in Edmonton",
  description:
    "Meet MelG Tax Services, founded by Melanie Lisa-Rae Gaskin. Registered and licensed Edmonton tax professionals delivering accurate, personalized, year-round tax solutions across Canada.",
  alternates: { canonical: "/about-us/" },
  openGraph: { url: "/about-us/" },
};

const pillars = [
  {
    icon: "target" as const,
    title: "Our Mission",
    text: "To maximize your returns, keep you fully compliant and give you personalized support every step of the way.",
  },
  {
    icon: "compass" as const,
    title: "Vision & Goal",
    text: "Long-term relationships that give our clients financial clarity, stability and room to grow.",
  },
  {
    icon: "users" as const,
    title: "Dedicated Team",
    text: "Tax professionals committed to accurate, personalized solutions, not one-size-fits-all filing.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("About Us", "/about-us/")} />
      <PageHero
        eyebrow="About MelG Tax Services"
        title="Trusted Canadian tax services with years of proven experience."
        highlight={["proven", "experience."]}
        intro="We provide reliable, personalized, year-round tax solutions for individuals, families and self-employed Canadians, from our office in Edmonton to clients across the country and abroad."
      />

      {/* What we do */}
      <section className="container-x py-24 md:py-32">
        <SectionHeading
          eyebrow="What we do"
          title="Your taxes, handled with care."
          highlight={["care."]}
          intro="Behind every return is a person with plans. We take the time to understand yours, then make sure the CRA rules work in your favour."
        />
        <Stagger className="mt-16 grid gap-6 md:grid-cols-3">
          {pillars.map((p, i) => (
            <StaggerItem key={p.title} className="group relative overflow-hidden rounded-3xl border border-ink/8 bg-white p-9">
              <span className="absolute -top-6 -right-2 font-display text-[8rem] leading-none text-ink/[0.04]">
                {i + 1}
              </span>
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6">
                <Icon name={p.icon} className="size-6" />
              </span>
              <h3 className="mt-7 font-display text-2xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">{p.text}</p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      {/* Founder */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute -bottom-40 -left-20 size-[30rem] rounded-full bg-brand-red/25 blur-[120px]" />
        <div className="container-x relative grid items-center gap-16 lg:grid-cols-2">
          <Reveal y={60} className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-3 rounded-t-full bg-brand-gradient opacity-50 blur-2xl" aria-hidden="true" />
            <div className="relative aspect-[773/965] overflow-hidden rounded-t-full rounded-b-[2.5rem]">
              <Image
                src="/images/founder.png"
                alt="Melanie Lisa-Rae Gaskin of MelG Tax Services meeting with a client"
                width={1024}
                height={1024}
                sizes="(min-width: 1024px) 40vw, 90vw"
                className="absolute top-[-0.5%] left-[-17%] h-auto w-[134%] max-w-none"
              />
            </div>
            <div className="absolute -right-4 -bottom-6 grid size-28 place-items-center rounded-full bg-white p-1 shadow-2xl">
              <Image src="/images/logo.png" alt="" width={112} height={112} className="size-full animate-spin-slow" />
            </div>
          </Reveal>
          <div>
            <SectionHeading light eyebrow="Meet our founder" title={site.founder} highlight={["Gaskin"]} />
            <Reveal delay={0.2}>
              <div className="mt-8 space-y-5 text-lg leading-relaxed text-white/70">
                <p>
                  MelG Tax Services is led by {site.founder}, who founded the firm to give Canadians trusted,
                  personal tax solutions. She specializes in personal tax returns, small business tax, tax planning and
                  compliance.
                </p>
                <p>
                  Her goal is simple: help clients understand their taxes so they can make informed decisions with
                  confidence. With MelG, you&apos;re not just another file.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.35}>
              <blockquote className="mt-10 border-l-4 border-brand-red pl-6 font-display text-2xl text-white">
                &ldquo;With MelG Tax Services, you&apos;re not just another file.&rdquo;
              </blockquote>
            </Reveal>
          </div>
        </div>
      </section>

      <ServiceMarquee />

      {/* Why choose */}
      <section className="container-x py-24 md:py-32">
        <div className="mb-16">
          <SectionHeading
            eyebrow="Why choose us"
            title="Why choose MelG Tax Services?"
            highlight={["MelG"]}
            intro="Six promises we make to every client, every season."
          />
        </div>
        <WhyChooseGrid />
      </section>

      <CtaBand />
    </>
  );
}
