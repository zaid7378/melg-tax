import Image from "next/image";
import Link from "next/link";
import { mainServices, otherServices, testimonials, whyChoose } from "@/lib/site";
import { Icon } from "./icons";
import { Magnetic, Reveal, SplitText, Stagger, StaggerItem, TiltCard } from "./motion";

/* ---------- Infinite marquee of services ---------- */
export function ServiceMarquee({ dark = false }: { dark?: boolean }) {
  const items = [...mainServices.map((s) => s.title), ...otherServices.slice(4, 10)];
  return (
    <div
      className={`marquee-mask pause-on-hover overflow-hidden border-y py-6 ${
        dark ? "border-white/10 bg-ink text-white" : "border-ink/10 bg-cream text-ink"
      }`}
      aria-hidden="true"
    >
      <div className="flex w-max animate-marquee gap-10">
        {[...items, ...items].map((t, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl whitespace-nowrap md:text-3xl">
            {t}
            <Icon name="maple" filled className="size-5 text-brand-red" />
          </span>
        ))}
      </div>
    </div>
  );
}

/* ---------- Section heading ---------- */
export function SectionHeading({
  eyebrow,
  title,
  highlight,
  intro,
  center = false,
  light = false,
}: {
  eyebrow: string;
  title: string;
  highlight?: string[];
  intro?: string;
  center?: boolean;
  light?: boolean;
}) {
  return (
    <div className={`max-w-3xl ${center ? "mx-auto text-center" : ""}`}>
      <Reveal>
        <p className={`eyebrow ${light ? "text-brand-violet" : ""}`}>{eyebrow}</p>
      </Reveal>
      <h2
        className={`mt-5 font-display text-4xl leading-[1.08] font-medium tracking-tight md:text-5xl lg:text-6xl ${
          light ? "text-white" : "text-ink"
        }`}
      >
        <SplitText text={title} highlight={highlight} />
      </h2>
      {intro && (
        <Reveal delay={0.2}>
          <p className={`mt-6 text-lg leading-relaxed ${light ? "text-white/65" : "text-muted"}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}

/* ---------- Main service cards ---------- */
export function ServiceGrid() {
  return (
    <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {mainServices.map((s, i) => (
        <StaggerItem key={s.title} as="article">
          <TiltCard className="spotlight group relative h-full overflow-hidden rounded-3xl border border-ink/8 bg-white p-8 shadow-[0_2px_30px_-12px_rgb(18_11_34/0.12)] transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgb(139_47_201/0.35)]">
            <span className="absolute top-6 right-7 font-display text-5xl text-ink/[0.06] transition-colors group-hover:text-brand-purple/15">
              0{i + 1}
            </span>
            <span className="grid size-14 place-items-center rounded-2xl bg-ink text-white transition-all duration-500 group-hover:rotate-[-8deg] group-hover:bg-brand-gradient">
              <Icon name={s.icon} className="size-6" />
            </span>
            <h3 className="mt-7 font-display text-2xl font-medium text-ink">{s.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">{s.text}</p>
            <span className="absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100" />
          </TiltCard>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- "Others" service chips ---------- */
export function OtherServicesCloud() {
  return (
    <Stagger as="ul" className="flex flex-wrap gap-3">
      {otherServices.map((s) => (
        <StaggerItem
          as="li"
          key={s}
          className="group flex cursor-default items-center gap-2.5 rounded-full border border-white/12 bg-white/[0.04] px-5 py-3 text-white/85 transition-colors duration-300 hover:border-transparent hover:bg-white hover:text-ink"
        >
          <span className="size-2 rounded-full bg-brand-gradient transition-transform group-hover:scale-150" />
          {s}
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- Why choose us ---------- */
export function WhyChooseGrid() {
  return (
    <Stagger className="grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-3">
      {whyChoose.map((w) => (
        <StaggerItem key={w.title} className="group relative bg-cream p-8 transition-colors duration-500 hover:bg-white">
          <Icon
            name={w.icon}
            className="size-9 text-brand-purple transition-transform duration-500 group-hover:scale-110 group-hover:text-brand-red"
          />
          <h3 className="mt-6 text-xl font-bold text-ink">{w.title}</h3>
          <p className="mt-2 leading-relaxed text-muted">{w.text}</p>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- Testimonials ---------- */
export function TestimonialGrid() {
  return (
    <Stagger className="grid gap-6 md:grid-cols-2">
      {testimonials.map((t, i) => (
        <StaggerItem as="article" key={t.name}>
          <figure
            className={`relative h-full overflow-hidden rounded-3xl p-8 md:p-10 ${
              i % 3 === 0 ? "bg-ink text-white" : "border border-ink/8 bg-white text-ink"
            }`}
          >
            <Icon
              name="quote"
              filled
              className={`absolute top-6 right-6 size-16 ${i % 3 === 0 ? "text-white/10" : "text-brand-purple/10"}`}
            />
            <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
              {Array.from({ length: 5 }).map((_, k) => (
                <Icon key={k} name="star" filled className="size-5" />
              ))}
            </div>
            <blockquote className="mt-6 font-display text-xl leading-relaxed md:text-2xl">
              &ldquo;{t.quote}&rdquo;
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span className="grid size-12 place-items-center rounded-full bg-brand-gradient font-bold text-white">
                {t.name
                  .split(" ")
                  .map((p) => p[0])
                  .join("")}
              </span>
              <span>
                <span className="block font-bold">{t.name}</span>
                <span className={`block text-sm ${i % 3 === 0 ? "text-white/60" : "text-muted"}`}>
                  Verified client
                </span>
              </span>
            </figcaption>
          </figure>
        </StaggerItem>
      ))}
    </Stagger>
  );
}

/* ---------- Inner-page hero ---------- */
export function PageHero({
  eyebrow,
  title,
  highlight,
  intro,
}: {
  eyebrow: string;
  title: string;
  highlight?: string[];
  intro: string;
}) {
  return (
    <section className="grain relative overflow-hidden bg-ink pt-44 pb-24 text-white md:pb-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 right-0 size-[30rem] animate-blob rounded-full bg-brand-purple/40 blur-[110px]" />
        <div className="absolute bottom-0 -left-20 size-[24rem] animate-blob rounded-full bg-brand-red/30 blur-[100px] [animation-delay:-8s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_10%,transparent_70%)]" />
      </div>
      <div className="container-x relative">
        <Reveal>
          <p className="eyebrow text-brand-violet">{eyebrow}</p>
        </Reveal>
        <h1 className="mt-6 max-w-5xl font-display text-5xl leading-[1.04] font-medium tracking-tight md:text-7xl">
          <SplitText text={title} highlight={highlight} delay={0.1} />
        </h1>
        <Reveal delay={0.35}>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70">{intro}</p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------- Big CTA band ---------- */
export function CtaBand() {
  return (
    <section className="container-x py-24">
      <Reveal>
        <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-gradient px-8 py-16 text-white md:px-16 md:py-20">
          <div aria-hidden="true" className="absolute -top-24 -right-24 size-80 animate-spin-slow rounded-full border-[40px] border-white/10" />
          <div aria-hidden="true" className="absolute -bottom-32 left-1/3 size-72 rounded-full bg-white/10 blur-3xl" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_auto]">
            <div>
              <h2 className="font-display text-4xl leading-tight font-medium md:text-6xl">
                Call now to get your maximum tax benefit.
              </h2>
              <p className="mt-5 max-w-xl text-lg text-white/85">
                Book a consultation today. We&apos;ll review your situation and get back to you within 24 hours.
              </p>
            </div>
            <div className="flex flex-col gap-4 sm:flex-row lg:flex-col">
              <Magnetic>
                <Link
                  href="/contact/#quote"
                  className="group flex items-center justify-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-ink shadow-xl transition hover:shadow-2xl"
                >
                  Get a Free Quote
                  <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Magnetic>
              <a
                href="tel:+15875013198"
                className="flex items-center justify-center gap-3 rounded-full border-2 border-white/40 px-8 py-4 font-bold text-white transition hover:bg-white/10"
              >
                <Icon name="phone" className="size-4" />
                (587) 501-3198
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------- Image with reveal mask ---------- */
export function MaskedImage({
  src,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
}) {
  return (
    <Reveal y={60} className={`relative overflow-hidden rounded-[2rem] ${className}`}>
      <Image
        src={src}
        alt={alt}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 50vw, 100vw"
        className={`h-full w-full object-cover transition-transform duration-[1.2s] hover:scale-105 ${imgClassName}`}
      />
    </Reveal>
  );
}
