"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState, type FormEvent } from "react";
import { site, taxTypes } from "@/lib/site";
import { Icon } from "./icons";

/**
 * Quote request form. There is no server-side mail service yet, so on submit
 * it opens the visitor's email app with a pre-filled message to the business.
 * Swap `handleSubmit` for a Server Action / form service when one is available.
 */
export default function QuoteForm({ dark = false }: { dark?: boolean }) {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const subject = `Quote request: ${d.get("type")} | ${d.get("name")}`;
    const body = [
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      `Phone: ${d.get("phone")}`,
      `Tax type: ${d.get("type")}`,
      "",
      `${d.get("message") || ""}`,
    ].join("\n");
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  const field = `peer w-full rounded-2xl border px-5 pt-6 pb-2.5 outline-none transition focus:ring-4 ${
    dark
      ? "border-white/15 bg-white/5 text-white placeholder-transparent focus:border-brand-violet focus:ring-brand-purple/25"
      : "border-ink/12 bg-white text-ink placeholder-transparent focus:border-brand-purple focus:ring-brand-purple/15"
  }`;
  const label = `pointer-events-none absolute top-2 left-5 text-xs font-semibold transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:font-normal peer-focus:top-2 peer-focus:text-xs peer-focus:font-semibold ${
    dark ? "text-white/55" : "text-muted"
  }`;

  return (
    <div className="relative">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div
            key="sent"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`rounded-3xl p-10 text-center ${dark ? "bg-white/5 text-white" : "bg-white text-ink"}`}
            role="status"
          >
            <span className="mx-auto grid size-16 place-items-center rounded-full bg-brand-gradient text-white">
              <Icon name="check" className="size-8" />
            </span>
            <h3 className="mt-6 font-display text-3xl">Almost there!</h3>
            <p className={`mt-3 ${dark ? "text-white/65" : "text-muted"}`}>
              Your email app has opened with your request. Press send and we&apos;ll get back to you within 24 hours.
              Prefer to talk? Call{" "}
              <a href={site.phones[0].href} className="font-bold underline">
                {site.phones[0].label}
              </a>
              .
            </p>
            <button type="button" onClick={() => setSent(false)} className="mt-6 text-sm font-semibold text-brand-purple underline">
              Edit my request
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={handleSubmit} exit={{ opacity: 0 }} className="grid gap-4 sm:grid-cols-2">
            <div className="relative">
              <input id="q-name" name="name" required autoComplete="name" placeholder="Full name" className={field} />
              <label htmlFor="q-name" className={label}>Full name</label>
            </div>
            <div className="relative">
              <input id="q-phone" name="phone" type="tel" autoComplete="tel" placeholder="Phone" className={field} />
              <label htmlFor="q-phone" className={label}>Phone number</label>
            </div>
            <div className="relative sm:col-span-2">
              <input id="q-email" name="email" type="email" required autoComplete="email" placeholder="Email" className={field} />
              <label htmlFor="q-email" className={label}>Email address</label>
            </div>
            <div className="relative sm:col-span-2">
              <select id="q-type" name="type" defaultValue={taxTypes[0]} className={`${field} appearance-none`}>
                {taxTypes.map((t) => (
                  <option key={t} className="text-ink">{t}</option>
                ))}
              </select>
              <label htmlFor="q-type" className={label.replace(/peer-placeholder-shown:\S+/g, "")}>Personal tax type</label>
              <Icon name="arrow" className={`pointer-events-none absolute top-1/2 right-5 size-4 -translate-y-1/2 rotate-90 ${dark ? "text-white/50" : "text-muted"}`} />
            </div>
            <div className="relative sm:col-span-2">
              <textarea id="q-msg" name="message" rows={4} placeholder="Message" className={`${field} resize-none`} />
              <label htmlFor="q-msg" className={label}>Tell us about your situation (optional)</label>
            </div>
            <button
              type="submit"
              className="group flex items-center justify-center gap-3 rounded-full bg-brand-gradient px-8 py-4 font-bold text-white shadow-xl shadow-brand-red/25 transition hover:scale-[1.02] hover:shadow-brand-purple/40 sm:col-span-2"
            >
              Get My Free Quote
              <Icon name="arrow" className="size-4 transition-transform group-hover:translate-x-1" />
            </button>
            <p className={`text-center text-xs sm:col-span-2 ${dark ? "text-white/45" : "text-muted"}`}>
              We reply within 24 hours. Your information stays private.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
