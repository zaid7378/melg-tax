"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { site } from "@/lib/site";
import { Icon } from "./icons";
import { Magnetic, SplitText } from "./motion";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="grain relative overflow-hidden bg-ink pt-32 pb-20 text-white lg:min-h-svh lg:pt-40">
      {/* animated colour blobs */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-40 -left-32 size-[34rem] animate-blob rounded-full bg-brand-purple/45 blur-[110px]" />
        <div className="absolute top-1/3 -right-40 size-[30rem] animate-blob rounded-full bg-brand-red/35 blur-[110px] [animation-delay:-6s]" />
        <div className="absolute -bottom-40 left-1/3 size-[26rem] animate-blob rounded-full bg-fuchsia-500/20 blur-[100px] [animation-delay:-12s]" />
        <div className="absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_75%)]" />
      </div>

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div style={{ y: textY, opacity: fade }}>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease }}
            className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/5 py-1.5 pr-4 pl-1.5 text-sm text-white/80 backdrop-blur-md"
          >
            <span className="flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-xs font-bold text-ink">
              <Image src="/images/canada-flag.webp" alt="" width={20} height={10} className="h-2.5 w-5 rounded-[2px]" />
              CRA
            </span>
            Registered &amp; licensed Canadian tax experts
          </motion.p>

          <h1 className="font-display text-5xl leading-[1.02] font-medium tracking-tight sm:text-6xl lg:text-7xl xl:text-[5.4rem]">
            <SplitText text="We Maximize Your Tax Refunds For Your Dreams." delay={0.35} highlight={["Refunds", "Dreams"]} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9, ease }}
            className="mt-7 max-w-xl text-lg leading-relaxed text-white/70"
          >
            Accurate, stress-free personal tax filing for individuals, families and self-employed Canadians. Bigger
            lifestyle, better tax returns. We make both happen.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.05, ease }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <Link
                href="/contact/#quote"
                className="group inline-flex items-center gap-3 rounded-full bg-brand-gradient py-4 pr-4 pl-7 font-bold text-white shadow-2xl shadow-brand-red/30"
              >
                Get Your Free Quote
                <span className="grid size-9 place-items-center rounded-full bg-white/20 transition-transform group-hover:translate-x-1 group-hover:rotate-[-45deg]">
                  <Icon name="arrow" className="size-4" />
                </span>
              </Link>
            </Magnetic>
            <a
              href={site.phones[0].href}
              className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 font-semibold text-white transition hover:border-white/50 hover:bg-white/5"
            >
              <Icon name="phone" className="size-4" />
              Call {site.phones[0].label}
            </a>
          </motion.div>

          <motion.ul
            initial="hidden"
            animate="show"
            variants={{ show: { transition: { staggerChildren: 0.08, delayChildren: 1.25 } } }}
            className="mt-12 flex flex-wrap gap-2.5"
            aria-label="Who we serve"
          >
            {site.coverage.map((c) => (
              <motion.li
                key={c}
                variants={{ hidden: { opacity: 0, scale: 0.8 }, show: { opacity: 1, scale: 1 } }}
                className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-white/75"
              >
                <Icon name="check" className="size-3.5 text-brand-violet" />
                {c}
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-md lg:max-w-none"
        >
          <motion.div style={{ y: imgY }} className="relative">
            <div className="absolute -inset-4 rounded-t-full bg-brand-gradient opacity-60 blur-2xl" aria-hidden="true" />
            <div className="relative aspect-[773/965] overflow-hidden rounded-t-full rounded-b-[2.5rem] ring-1 ring-white/20">
              <Image
                src="/images/founder.png"
                alt="MelG Tax Services consultant smiling while meeting with a client"
                width={1024}
                height={1024}
                loading="eager"
                fetchPriority="high"
                sizes="(min-width: 1024px) 45vw, 90vw"
                className="absolute top-[-0.5%] left-[-17%] h-auto w-[134%] max-w-none"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink/70 to-transparent" />
            </div>
          </motion.div>

          {/* rotating badge */}
          <div className="absolute -top-4 -left-4 grid size-28 place-items-center rounded-full bg-white p-1 shadow-2xl sm:-left-10 sm:size-36">
            <Image
              src="/images/logo.png"
              alt="Business registered and licensed seal"
              width={144}
              height={144}
              className="size-full animate-spin-slow"
            />
          </div>

          {/* floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.3, duration: 0.8, ease }}
            className="absolute top-1/3 -right-2 sm:-right-8"
          >
            <div className="flex animate-float items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 text-ink shadow-2xl backdrop-blur">
              <span className="grid size-11 place-items-center rounded-xl bg-emerald-500/15 text-emerald-600">
                <Icon name="trend" className="size-5" />
              </span>
              <span>
                <span className="block text-xs text-muted">Refund status</span>
                <span className="block font-bold">Maximized ✓</span>
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.5, duration: 0.8, ease }}
            className="absolute bottom-10 -left-2 sm:-left-10"
          >
            <div className="flex animate-float items-center gap-3 rounded-2xl bg-white/95 p-3.5 pr-5 text-ink shadow-2xl backdrop-blur [animation-delay:-3s]">
              <span className="grid size-11 place-items-center rounded-xl bg-brand-gradient text-white">
                <Icon name="star" filled className="size-5" />
              </span>
              <span>
                <span className="block font-display text-2xl leading-none font-semibold">100%</span>
                <span className="block text-xs text-muted">Client satisfaction</span>
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>

      <motion.a
        href="#intro"
        aria-label="Scroll to content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 lg:block"
      >
        <span className="flex h-12 w-7 justify-center rounded-full border-2 border-white/30 pt-2">
          <motion.span
            animate={{ y: [0, 14, 0], opacity: [1, 0.2, 1] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="size-1.5 rounded-full bg-white"
          />
        </span>
      </motion.a>
    </section>
  );
}
