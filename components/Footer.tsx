import Image from "next/image";
import Link from "next/link";
import { mainServices, nav, site } from "@/lib/site";
import { Icon } from "./icons";

export default function Footer() {
  return (
    <footer className="grain relative overflow-hidden bg-ink text-white/70">
      <div className="pointer-events-none absolute -bottom-40 left-1/2 h-80 w-[60rem] -translate-x-1/2 rounded-full bg-brand-purple/25 blur-[120px]" />

      <div className="container-x relative">
        <div className="grid gap-12 border-b border-white/10 py-20 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link href="/" className="flex items-center gap-3">
              <span className="grid size-14 place-items-center rounded-full bg-white">
                <Image src="/images/logo.png" alt={`${site.name} logo`} width={56} height={56} className="size-13" />
              </span>
              <span className="font-display text-2xl font-semibold text-white">{site.name}</span>
            </Link>
            <p className="mt-6 max-w-sm leading-relaxed">
              Registered and licensed Canadian tax services from Edmonton, Alberta. Personal, family and self-employed
              returns across all 10 provinces, online and abroad.
            </p>
          </div>

          <nav aria-label="Footer" className="lg:col-span-2">
            <h2 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">Quick Links</h2>
            <ul className="space-y-3">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="transition hover:text-white hover:underline underline-offset-4">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="lg:col-span-3">
            <h2 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">Services</h2>
            <ul className="space-y-3">
              {mainServices.map((s) => (
                <li key={s.title}>
                  <Link href="/services/" className="transition hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic lg:col-span-3">
            <h2 className="mb-5 text-sm font-bold uppercase tracking-widest text-white">Contact</h2>
            <ul className="space-y-4">
              <li>
                <a href={site.mapUrl} target="_blank" rel="noopener" className="flex gap-3 hover:text-white">
                  <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-brand-violet" />
                  <span>
                    {site.address.street}
                    <br />
                    {site.address.city}, {site.address.region} {site.address.postalCode}
                  </span>
                </a>
              </li>
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="flex gap-3 hover:text-white">
                    <Icon name="phone" className="size-5 shrink-0 text-brand-violet" />
                    {p.label}
                  </a>
                </li>
              ))}
              <li>
                <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-white">
                  <Icon name="mail" className="size-5 shrink-0 text-brand-violet" />
                  {site.email}
                </a>
              </li>
            </ul>
          </address>
        </div>

        <div aria-hidden="true" className="select-none overflow-hidden py-6">
          <p className="text-center font-display text-[14vw] leading-none font-semibold tracking-tighter text-white/[0.04]">
            MelG Tax
          </p>
        </div>

        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-center text-sm lg:flex-row">
          <p>© 2026 {site.legalName}. All rights reserved.</p>
          <p>
            Develop &amp; Marketing Team By{" "}
            <a
              href="https://digierapro.com"
              target="_blank"
              rel="noopener"
              className="font-bold text-white transition-colors hover:text-brand-violet"
            >
              DIGI ERA PRO
            </a>
          </p>
          <p className="flex items-center gap-2">
            <Image src="/images/canada-flag.webp" alt="" width={24} height={12} className="h-3 w-6 rounded-sm" />
            Proudly serving Canadians everywhere
          </p>
        </div>
      </div>
    </footer>
  );
}
