import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import { MotionProvider } from "@/components/motion";
import { mainServices, otherServices, site } from "@/lib/site";

const display = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["opsz", "SOFT"],
});

const sans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "MelG Tax Services | Personal Tax Filing in Edmonton & Across Canada",
    template: "%s | MelG Tax Services",
  },
  description: site.description,
  applicationName: site.name,
  keywords: [
    "tax services Edmonton",
    "Edmonton tax preparer",
    "Canadian personal tax return",
    "self-employed taxes Canada",
    "rental income tax Canada",
    "crypto tax Canada",
    "military tax return Canada",
    "Indigenous tax Canada",
    "non-resident tax Canada",
    "online tax filing Canada",
    "Disability Tax Credit application",
    "back taxes Canada",
  ],
  authors: [{ name: site.founder }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: site.url,
    siteName: site.name,
    title: "MelG Tax Services | We Maximize Your Tax Refunds",
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: "MelG Tax Services | We Maximize Your Tax Refunds",
    description: site.description,
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: true, email: true, address: true },
};

export const viewport: Viewport = {
  themeColor: "#120b22",
};

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "AccountingService",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: site.description,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  image: `${site.url}/images/blog-02.jpg`,
  email: site.email,
  telephone: ["+1-587-501-3198", "+1-780-440-1084"],
  founder: { "@type": "Person", name: site.founder },
  address: {
    "@type": "PostalAddress",
    streetAddress: site.address.street,
    addressLocality: site.address.city,
    addressRegion: site.address.regionCode,
    postalCode: site.address.postalCode,
    addressCountry: site.address.countryCode,
  },
  areaServed: [{ "@type": "Country", name: "Canada" }, "Canadians abroad", "Snowbirds (USA)"],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Personal Canadian Tax Services",
    itemListElement: [...mainServices.map((s) => s.title), ...otherServices].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-CA" className={`${display.variable} ${sans.variable} antialiased`}>
      <body className="min-h-svh">
        <JsonLd data={businessJsonLd} />
        <a
          href="#main"
          className="sr-only z-[100] rounded-full bg-white px-5 py-3 font-bold text-ink focus:not-sr-only focus:fixed focus:top-4 focus:left-4"
        >
          Skip to content
        </a>
        <MotionProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
