import Link from "next/link";
import { Icon } from "@/components/icons";

export default function NotFound() {
  return (
    <section className="grain relative grid min-h-svh place-items-center overflow-hidden bg-ink px-6 text-center text-white">
      <div aria-hidden="true" className="absolute top-1/4 left-1/2 size-[30rem] -translate-x-1/2 animate-blob rounded-full bg-brand-purple/40 blur-[120px]" />
      <div className="relative">
        <p className="font-display text-[9rem] leading-none font-semibold md:text-[14rem]">
          <span className="text-gradient">404</span>
        </p>
        <h1 className="mt-4 font-display text-3xl md:text-4xl">This page filed for an extension.</h1>
        <p className="mx-auto mt-4 max-w-md text-white/65">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex items-center gap-3 rounded-full bg-brand-gradient px-8 py-4 font-bold"
        >
          Back to home <Icon name="arrow" className="size-4" />
        </Link>
      </div>
    </section>
  );
}
