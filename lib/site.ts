// Single source of truth for business details and page copy.
// Content is taken from the original melgtaxservice.com website.

export const site = {
  name: "MelG Tax Services",
  legalName: "MeLG Tax Services",
  url: "https://melgtaxservice.com",
  tagline: "We Maximize Your Tax Refunds For Your Dreams!",
  description:
    "MelG Tax Services is a registered and licensed Canadian personal tax service based in Edmonton, Alberta. We file personal, self-employed, rental, crypto, military and Indigenous tax returns across all 10 provinces, remotely and for Canadians abroad.",
  founder: "Melanie Lisa-Rae Gaskin",
  email: "melgtaxservices@gmail.com",
  phones: [
    { label: "+1 (587) 501-3198", href: "tel:+15875013198" },
    { label: "+1 (780) 440-1084", href: "tel:+17804401084" },
  ],
  address: {
    street: "10407-164 Avenue NW",
    city: "Edmonton",
    region: "Alberta",
    regionCode: "AB",
    postalCode: "T5X 2J2",
    country: "Canada",
    countryCode: "CA",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=10407-164+Avenue+NW+Edmonton+AB+T5X+2J2",
  coverage: [
    "All 10 Canadian provinces",
    "Remote / online services",
    "Canadians living or working abroad",
    "Snowbirds (USA)",
  ],
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/about-us/", label: "About" },
  { href: "/services/", label: "Services" },
  { href: "/testimonials/", label: "Testimonials" },
  { href: "/contact/", label: "Contact" },
] as const;

export type IconName =
  | "briefcase"
  | "feather"
  | "home"
  | "key"
  | "family"
  | "shield"
  | "spark"
  | "check"
  | "target"
  | "trend"
  | "bolt"
  | "eye"
  | "compass"
  | "upload"
  | "search"
  | "file"
  | "wallet"
  | "globe"
  | "coin"
  | "users"
  | "scale"
  | "headset"
  | "award";

export const mainServices: {
  title: string;
  icon: IconName;
  text: string;
}[] = [
  {
    title: "Self-Employment Taxes",
    icon: "briefcase",
    text: "Income, business expenses and CRA compliance for freelancers, contractors and sole proprietors.",
  },
  {
    title: "Canadian Indigenous Taxes",
    icon: "feather",
    text: "Returns prepared with care for Indigenous clients, including the exemptions and credits that apply.",
  },
  {
    title: "Real Estate Taxes",
    icon: "home",
    text: "Property sales, commissions and capital gains reported correctly, so nothing is left on the table.",
  },
  {
    title: "Rental Taxes",
    icon: "key",
    text: "Rental income and eligible expenses organized and filed for landlords with one unit or many.",
  },
  {
    title: "Family Taxes",
    icon: "family",
    text: "Benefits, child credits and household deductions coordinated across the whole family.",
  },
  {
    title: "Military Taxes",
    icon: "shield",
    text: "Returns for Canadian Armed Forces members, prepared by people who understand service life.",
  },
];

export const otherServices = [
  "Low Income Family",
  "Student Taxes",
  "Seniors Taxes",
  "Remote Taxes",
  "Non-Resident Taxes",
  "Cryptocurrency Taxes",
  "Canadians Abroad",
  "Canadian Nationals Abroad Taxes",
  "Commission Income Taxes (Uber)",
  "Disability Tax Credit & Applications",
  "Back Taxes & Adjustments",
  "Canada Grocery Benefit",
  "Canadian Pensions Applications",
  "Canada Dental Application",
  "E-filing & Paper Filing",
  "GST Returns & GST Applications",
] as const;

export const features: { title: string; icon: IconName; text: string }[] = [
  {
    title: "Knowledgeable Tax Consulting",
    icon: "award",
    text: "Clear answers on Canadian tax rules, credits and deadlines.",
  },
  {
    title: "Trusted by Clients Across Canada",
    icon: "globe",
    text: "Serving all 10 provinces, online and abroad.",
  },
  {
    title: "Fair Pricing & Transparent Fees",
    icon: "scale",
    text: "You know the cost before we start. No surprises.",
  },
  {
    title: "Professional & Dedicated Support",
    icon: "headset",
    text: "A real person who knows your file, all year round.",
  },
];

export const whyChoose: { title: string; icon: IconName; text: string }[] = [
  { title: "Personalized Solutions", icon: "target", text: "Tailored strategies built around your situation." },
  { title: "Accurate & Compliant", icon: "check", text: "Error-free filing that stands up to CRA review." },
  { title: "Maximized Returns", icon: "trend", text: "Every deduction and credit you qualify for, so you keep more of what you earn." },
  { title: "Fast Turnaround", icon: "bolt", text: "On-time service, even at the peak of tax season." },
  { title: "Transparent Process", icon: "eye", text: "Clear communication at every step." },
  { title: "Expert Guidance", icon: "compass", text: "Professional support whenever you have questions." },
];

export const steps: { title: string; icon: IconName; text: string }[] = [
  {
    title: "Submit Your Tax Information",
    icon: "upload",
    text: "Share your slips and details securely online or by email, from anywhere.",
  },
  {
    title: "Review & Verification",
    icon: "search",
    text: "We check for accuracy, find your deductions and credits, and confirm CRA compliance.",
  },
  {
    title: "Tax Preparation & Filing",
    icon: "file",
    text: "Your return is professionally prepared and filed with the CRA.",
  },
  {
    title: "Refund or Confirmation",
    icon: "wallet",
    text: "Receive your refund or Notice of Assessment, with nothing left to chase.",
  },
];

export const testimonials = [
  {
    name: "Emmanuel Tolani",
    quote:
      "Mel made doing my taxes easy and far less stressful. She explained everything clearly, found deductions I didn't know about, and was always reachable during tax season.",
  },
  {
    name: "Fatih Cetin",
    quote:
      "Melanie is professional and gives advice tailored to my situation. She saved me money, was always available, and is very detail-oriented.",
  },
  {
    name: "Jonathan Kumbi",
    quote:
      "She handled both my personal and business taxes professionally and meticulously, and worked to get me the best possible return. I'll keep using MelG.",
  },
  {
    name: "Sebastian Albert",
    quote:
      "Good price, knowledgeable and professional. I recommend MelG Tax Services to anyone in the military.",
  },
] as const;

export const faqs = [
  {
    q: "What tax services do you offer?",
    a: "We offer personal Canadian tax services, including self-employment, real estate, rental, family, military, Indigenous, crypto, student, senior and non-resident returns. We also handle back taxes and adjustments, GST returns, and benefit applications such as the Disability Tax Credit and the Canada Dental Benefit.",
  },
  {
    q: "How do you maximize my tax refund?",
    a: "We review your full financial picture, identify every deduction and credit you are eligible for, and plan ahead so you are in a stronger position next year as well.",
  },
  {
    q: "Who can benefit from your services?",
    a: "Individuals, families, self-employed professionals, property owners and military members. We serve clients in all 10 provinces, remotely, as well as Canadians living or working abroad and snowbirds in the USA.",
  },
  {
    q: "Can you help with self-employment taxes?",
    a: "Yes. We report your business income, claim eligible expenses and keep you compliant with CRA requirements.",
  },
  {
    q: "Can I file with you if I don't live in Edmonton?",
    a: "Absolutely. Our process works fully online: you submit your information securely, we prepare and file your return, and you receive your refund or Notice of Assessment.",
  },
] as const;

export const taxTypes = [
  "Personal Taxes",
  "Rental Taxes",
  "Commission Taxes",
  "Self-Employed Taxes",
  "Crypto Taxes",
  "Other",
] as const;
