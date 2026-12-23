"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { steps } from "@/lib/site";
import { Icon } from "./icons";

/** "How it works": a vertical line fills as you scroll and each step lights up. */
export default function Steps() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <ol ref={ref} className="relative mx-auto max-w-3xl">
      <span aria-hidden="true" className="absolute top-2 bottom-2 left-7 w-px bg-white/15 md:left-1/2" />
      <motion.span
        aria-hidden="true"
        style={{ scaleY }}
        className="absolute top-2 bottom-2 left-7 w-[3px] -translate-x-px origin-top rounded-full bg-gradient-to-b from-brand-red to-brand-purple md:left-1/2"
      />
      {steps.map((s, i) => {
        const left = i % 2 === 0;
        return (
          <li key={s.title} className="relative grid grid-cols-[3.5rem_1fr] gap-6 pb-16 last:pb-0 md:grid-cols-2 md:gap-16">
            <motion.span
              initial={{ scale: 0.4, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, margin: "0px 0px -30% 0px" }}
              transition={{ type: "spring", stiffness: 260, damping: 18 }}
              className="relative z-10 grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white shadow-lg shadow-brand-purple/40 md:absolute md:left-1/2 md:-translate-x-1/2"
            >
              <Icon name={s.icon} className="size-6" />
            </motion.span>
            <motion.div
              initial={{ opacity: 0, x: left ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "0px 0px -25% 0px" }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={left ? "md:col-start-1 md:pr-4 md:text-right" : "md:col-start-2 md:pl-4"}
            >
              <span className="font-display text-sm font-semibold tracking-widest text-brand-violet">
                STEP 0{i + 1}
              </span>
              <h3 className="mt-2 text-2xl font-bold text-white">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-white/65">{s.text}</p>
            </motion.div>
          </li>
        );
      })}
    </ol>
  );
}
