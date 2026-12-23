import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import Steps from "@/components/Steps";
import Faq from "@/components/Faq";
import QuoteForm from "@/components/QuoteForm";
import JsonLd from "@/components/JsonLd";
import { Icon } from "@/components/icons";
import { CountUp, Reveal, Stagger, StaggerItem } from "@/components/motion";
import {
  CtaBand,
  OtherServicesCloud,
  SectionHeading,
  ServiceGrid,
  ServiceMarquee,
  TestimonialGrid,
} from "@/components/sections";
import { features, site } from "@/lib/site";
import { faqJsonLd } from "@/lib/seo";

export default function Home() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <Hero />
      <ServiceMarquee />

      {/* Intro / Personal tax consultation */}
      <section id="intro" className="container-x scroll-mt-24 py-24 md:py-32">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          <div className="relative">
            <Reveal y={60} className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="/images/blog-02.jpg"
                alt="Tax consultant shaking hands with a couple after reviewing their tax return"
                width={850}
                height={479}
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="aspect-[4/3.4] w-full object-cover transition-transform duration-[1.5s] hover:scale-105"
              />
            </Reveal>
            <Reveal delay={0.3} className="absolute right-3 -bottom-10 sm:right-8">
              <div className="rounded-3xl bg-ink p-7 text-white shadow-2xl">
                <p className="font-display text-6xl leading-none font-semibold">
                  <CountUp to={100} suffix="%" className="text-gradient" />
                </p>
                <p className="mt-2 text-sm font-semibold tracking-wide text-white/70">Client satisfaction</p>
              </div>
            </Reveal>
            <Reveal delay={0.45} className="absolute -top-6 left-3 sm:left-8">
              <div className="flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
                <Image src="/images/canada-flag.webp" alt="" width={48} height={24} className="h-6 w-12 rounded" />
                <span className="text-sm font-bold">
                  <CountUp to={10} /> provinces served
                </span>
              </div>
            </Reveal>
          </div>

          <div>
            <SectionHeading
              eyebrow="Personal Tax Consultation"
              title="Bigger lifestyle. Better tax returns. We make both happen."
              highlight={["Better", "returns."]}
            />
            <Reveal delay={0.2}>
              <p className="mt-6 text-lg leading-relaxed text-muted">
                MelG Tax Services provides accurate, stress-free Canadian tax solutions for individuals, families and
                self-employed professionals. From on-time filing to catching up on back taxes, we handle it all, and
                you can file remotely from anywhere in Canada or abroad.
              </p>
            </Reveal>
            <Stagger className="mt-10 grid gap-4 sm:grid-cols-2">
              {features.map((f) => (
                <StaggerItem key={f.title} className="group flex gap-4 rounded-2xl p-3 transition-colors hover:bg-white">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-purple/10 text-brand-purple transition-colors group-hover:bg-brand-gradient group-hover:text-white">
                    <Icon name={f.icon} className="size-5" />
                  </span>
                  <span>
                    <span className="block font-bold text-ink">{f.title}</span>
                    <span className="mt-1 block text-sm text-muted">{f.text}</span>
                  </span>
                </StaggerItem>
              ))}
            </Stagger>
            <Reveal delay={0.2}>
              <Link
                href="/about-us/"
                className="group mt-10 inline-flex items-center gap-3 font-bold text-ink"
              >
                <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat pb-1 transition-[background-size] duration-500 group-hover:bg-[length:100%_2px]">
                  Learn more about us
                </span>
                <span className="grid size-10 place-items-center rounded-full bg-ink text-white transition-transform group-hover:translate-x-1">
                  <Icon name="arrow" className="size-4" />
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x">
          <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <SectionHeading
              eyebrow="Our Services"
              title="Dreaming of a king-size lifestyle? We help you get there."
              highlight={["king-size", "lifestyle?"]}
              intro="We offer comprehensive personal Canadian tax services, optimizing every return for the biggest refund you're entitled to."
            />
            <Reveal delay={0.2}>
              <Link
                href="/services/"
                className="inline-flex shrink-0 items-center gap-3 rounded-full border-2 border-ink px-7 py-3.5 font-bold text-ink transition hover:bg-ink hover:text-white"
              >
                All services <Icon name="arrow" className="size-4" />
              </Link>
            </Reveal>
          </div>
          <ServiceGrid />
        </div>
      </section>

      {/* Other services */}
      <section className="grain relative overflow-hidden bg-ink py-24 text-white md:py-32">
        <div aria-hidden="true" className="absolute top-0 right-0 size-[30rem] rounded-full bg-brand-purple/30 blur-[120px]" />
        <div className="container-x relative grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            light
            eyebrow="And so much more"
            title="Every Canadian tax situation, covered."
            highlight={["covered."]}
            intro="Students, seniors, crypto investors, rideshare drivers, Canadians abroad. Whatever your situation, we know the forms, the credits and the deadlines."
          />
          <OtherServicesCloud />
        </div>
      </section>

      {/* How it works */}
      <section className="grain relative overflow-hidden border-t border-white/10 bg-ink py-24 text-white md:py-32">
        <div className="container-x relative">
          <div className="mb-20">
            <SectionHeading
              light
              center
              eyebrow="How it works"
              title="How to file your Canadian taxes with MelG"
              highlight={["MelG"]}
              intro="Four simple steps, done online from anywhere in the world."
            />
          </div>
          <Steps />
        </div>
      </section>

      {/* Testimonials */}
      <section className="container-x py-24 md:py-32">
        <div className="mb-16 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Testimonials"
            title="Clients who keep coming back."
            highlight={["coming", "back."]}
          />
          <Reveal delay={0.2}>
            <Link href="/testimonials/" className="inline-flex items-center gap-2 font-bold text-brand-purple hover:underline">
              Read all reviews <Icon name="arrow" className="size-4" />
            </Link>
          </Reveal>
        </div>
        <TestimonialGrid />
      </section>

      {/* FAQ + quote */}
      <section className="bg-sand py-24 md:py-32">
        <div className="container-x grid gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading eyebrow="FAQ" title="Questions? We have answers." highlight={["answers."]} />
            <div className="mt-12">
              <Faq />
            </div>
          </div>
          <Reveal y={50} className="self-start lg:sticky lg:top-28">
            <div id="quote" className="scroll-mt-28 rounded-[2rem] bg-ink p-8 shadow-2xl md:p-10">
              <p className="eyebrow text-brand-violet">Get started</p>
              <h2 className="mt-4 font-display text-4xl text-white">Get your free quote</h2>
              <p className="mt-3 mb-8 text-white/60">
                Tell us a little about your taxes and we&apos;ll get back to you within 24 hours, or call{" "}
                <a href={site.phones[0].href} className="font-semibold text-white underline">
                  {site.phones[0].label}
                </a>
                .
              </p>
              <QuoteForm dark />
            </div>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
