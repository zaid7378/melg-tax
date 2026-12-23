import type { Metadata } from "next";
import Image from "next/image";
import JsonLd from "@/components/JsonLd";
import { CountUp, Reveal } from "@/components/motion";
import { CtaBand, PageHero, TestimonialGrid } from "@/components/sections";
import { breadcrumbJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Client Testimonials | Reviews of MelG Tax Services",
  description:
    "Read what clients say about MelG Tax Services: clear explanations, deductions found, great prices and professional service for personal, business and military tax returns.",
  alternates: { canonical: "/testimonials/" },
  openGraph: { url: "/testimonials/" },
};

export default function TestimonialsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Testimonials", "/testimonials/")} />
      <PageHero
        eyebrow="Our story, in their words"
        title="Real clients. Real refunds. Real peace of mind."
        highlight={["Real", "refunds."]}
        intro="Our clients trust us with their personal, business and military tax returns year after year. Here's what they have to say."
      />

      <section className="container-x py-24 md:py-32">
        <div className="mb-20 grid items-center gap-12 lg:grid-cols-[1fr_1.1fr]">
          <Reveal y={50} className="overflow-hidden rounded-[2rem] bg-white">
            <Image
              src="/images/happy-clients.avif"
              alt="Group of happy clients smiling together"
              width={626}
              height={626}
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="h-auto w-full"
            />
          </Reveal>
          <Reveal delay={0.15}>
            <p className="font-display text-[7rem] leading-none font-semibold md:text-[10rem]">
              <CountUp to={100} suffix="%" className="text-gradient" />
            </p>
            <p className="mt-4 text-2xl font-bold">Client satisfaction</p>
            <p className="mt-4 max-w-md text-lg leading-relaxed text-muted">
              Clear explanations, deductions found, fair prices and someone who answers when you call. That&apos;s
              why our clients stay with us.
            </p>
          </Reveal>
        </div>
        <TestimonialGrid />
      </section>

      <CtaBand />
    </>
  );
}
