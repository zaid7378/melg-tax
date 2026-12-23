"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useSpring } from "motion/react";
import { useEffect, useState } from "react";
import { nav, site } from "@/lib/site";
import { Icon } from "./icons";

export default function Header() {
  const pathname = usePathname();
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 25 });
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => {
    const prev = scrollY.getPrevious() ?? 0;
    setScrolled(y > 40);
    setHidden(y > prev && y > 400);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: hidden && !open ? -110 : 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <div
          className={`transition-all duration-500 ${
            scrolled && !open
              ? "bg-white/80 shadow-[0_8px_30px_-12px_rgb(18_11_34/0.18)] backdrop-blur-xl"
              : "bg-transparent"
          }`}
        >
          <div className="container-x flex h-20 items-center justify-between gap-6">
            <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
              <span className="relative grid size-12 place-items-center rounded-full bg-white shadow-lg ring-1 ring-black/5 transition-transform duration-500 group-hover:rotate-[360deg]">
                <Image src="/images/logo.png" alt="" width={48} height={48} className="size-11" />
              </span>
              <span className={`leading-tight transition-colors ${scrolled && !open ? "text-ink" : "text-white"}`}>
                <span className="block font-display text-lg font-semibold tracking-tight">MelG Tax</span>
                <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.25em] opacity-70">
                  Services
                </span>
              </span>
            </Link>

            <nav aria-label="Main" className="hidden lg:block">
              <ul className={`flex items-center gap-1 rounded-full p-1.5 transition-colors ${scrolled ? "bg-ink/5" : "bg-white/10 backdrop-blur-md"}`}>
                {nav.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <li key={item.href} className="relative">
                      {active && (
                        <motion.span
                          layoutId="nav-pill"
                          className="absolute inset-0 rounded-full bg-brand-gradient"
                          transition={{ type: "spring", stiffness: 380, damping: 30 }}
                        />
                      )}
                      <Link
                        href={item.href}
                        className={`relative block rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                          active ? "text-white" : scrolled ? "text-ink/75 hover:text-ink" : "text-white/80 hover:text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="flex items-center gap-3">
              <a
                href={site.phones[0].href}
                className={`hidden items-center gap-2 text-sm font-semibold xl:flex ${scrolled ? "text-ink" : "text-white"}`}
              >
                <Icon name="phone" className="size-4" />
                {site.phones[0].label}
              </a>
              <Link
                href="/contact/#quote"
                className="hidden rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-bold text-white shadow-lg shadow-brand-red/25 transition hover:scale-[1.04] hover:shadow-brand-purple/40 sm:inline-block"
              >
                Get a Quote
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={`grid size-11 place-items-center rounded-full lg:hidden ${
                  scrolled && !open ? "bg-ink text-white" : "bg-white/15 text-white backdrop-blur-md"
                }`}
              >
                <Icon name={open ? "close" : "menu"} className="size-5" />
              </button>
            </div>
          </div>
        </div>
        <motion.div
          style={{ scaleX: progress }}
          className="h-[3px] origin-left bg-brand-gradient"
          aria-hidden="true"
        />
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="grain fixed inset-0 z-40 flex flex-col bg-ink px-6 pt-28 pb-10 text-white lg:hidden"
            data-lenis-prevent
          >
            <div className="pointer-events-none absolute -top-20 -right-20 size-80 rounded-full bg-brand-purple/40 blur-3xl" />
            <nav aria-label="Mobile" className="flex-1">
              <ul className="space-y-2">
                {nav.map((item, i) => (
                  <motion.li
                    key={item.href}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, duration: 0.5 }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between border-b border-white/10 py-4 font-display text-4xl ${
                        isActive(item.href) ? "text-gradient" : ""
                      }`}
                    >
                      {item.label}
                      <Icon name="arrow" className="size-6 text-white/40" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </nav>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55 }}
              className="space-y-3 text-white/70"
            >
              {site.phones.map((p) => (
                <a key={p.href} href={p.href} className="flex items-center gap-3">
                  <Icon name="phone" className="size-4" /> {p.label}
                </a>
              ))}
              <a href={`mailto:${site.email}`} className="flex items-center gap-3">
                <Icon name="mail" className="size-4" /> {site.email}
              </a>
              <Link
                href="/contact/#quote"
                onClick={() => setOpen(false)}
                className="mt-4 block rounded-full bg-brand-gradient py-4 text-center font-bold text-white"
              >
                Get a Free Quote
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
