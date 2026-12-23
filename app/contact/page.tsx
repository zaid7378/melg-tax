import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import QuoteForm from "@/components/QuoteForm";
import { Icon } from "@/components/icons";
import { Reveal, Stagger, StaggerItem } from "@/components/motion";
import { PageHero } from "@/components/sections";
import { breadcrumbJsonLd } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us | Get a Free Tax Quote",
  description:
    "Contact MelG Tax Services in Edmonton, Alberta. Call +1 (587) 501-3198, email melgtaxservices@gmail.com, or request a free quote online. Serving all of Canada and Canadians abroad.",
  alternates: { canonical: "/contact/" },
  openGraph: { url: "/contact/" },
};

const cards = [
  {
    icon: "phone" as const,
    title: "Call us",
    lines: site.phones.map((p) => ({ label: p.label, href: p.href })),
  },
  {
    icon: "mail" as const,
    title: "Email us",
    lines: [{ label: site.email, href: `mailto:${site.email}` }],
  },
  {
    icon: "pin" as const,
    title: "Visit us",
    lines: [
      {
        label: `${site.address.street}, ${site.address.city}, ${site.address.region} ${site.address.postalCode}`,
        href: site.mapUrl,
      },
    ],
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd("Contact", "/contact/")} />
      <PageHero
        eyebrow="Contact info"
        title="Let's simplify your taxes, together."
        highlight={["simplify", "together."]}
        intro="Have questions about your taxes? Need expert guidance or ready to get started? Reach out and we'll get back to you within 24 hours."
      />

      <section className="container-x relative z-10 -mt-14">
        <Stagger className="grid gap-5 md:grid-cols-3">
          {cards.map((c) => (
            <StaggerItem
              key={c.title}
              className="group rounded-3xl border border-ink/8 bg-white p-8 shadow-xl shadow-ink/5 transition-transform duration-500 hover:-translate-y-2"
            >
              <span className="grid size-14 place-items-center rounded-2xl bg-brand-gradient text-white transition-transform duration-500 group-hover:rotate-[-10deg]">
                <Icon name={c.icon} className="size-6" />
              </span>
              <h2 className="mt-6 text-xl font-bold">{c.title}</h2>
              <ul className="mt-2 space-y-1">
                {c.lines.map((l) => (
                  <li key={l.href}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener" } : {})}
                      className="break-words text-muted transition-colors hover:text-brand-purple"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="container-x py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.15fr]">
          <Reveal>
            <p className="eyebrow">Get a quote</p>
            <h2 className="mt-5 font-display text-4xl leading-tight font-medium md:text-5xl">
              Tell us about your taxes. <span className="text-gradient">We&apos;ll do the rest.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-muted">
              Fill out the form and we&apos;ll get back to you within 24 hours. We serve clients in all 10 Canadian
              provinces, remotely, as well as Canadians living or working abroad and snowbirds in the USA.
            </p>
            <ul className="mt-8 space-y-3">
              {site.coverage.map((c) => (
                <li key={c} className="flex items-center gap-3 font-semibold">
                  <span className="grid size-7 place-items-center rounded-full bg-brand-purple/10 text-brand-purple">
                    <Icon name="check" className="size-4" />
                  </span>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.15}>
            <div id="quote" className="scroll-mt-28 rounded-[2rem] border border-ink/8 bg-sand p-6 md:p-10">
              <QuoteForm />
            </div>
          </Reveal>
        </div>
      </section>

      <section className="container-x pb-24">
        <Reveal y={40} className="overflow-hidden rounded-[2rem] border border-ink/8">
          <iframe
            title="Map showing MelG Tax Services at 10407-164 Avenue NW, Edmonton"
            src="https://maps.google.com/maps?q=10407-164%20Avenue%20NW%2C%20Edmonton%2C%20AB%20T5X%202J2&z=15&output=embed"
            className="h-[420px] w-full grayscale-[40%]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </Reveal>
      </section>
    </>
  );
}
