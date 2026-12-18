import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import seal from "@/assets/brand/cac-seal.webp";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <main className="flex min-h-svh flex-col items-center justify-center bg-cream px-6 text-center">
      <Image src={seal} alt="" className="h-28 w-auto" sizes="128px" />
      <p className="eyebrow mt-8 text-tan-deep">Page not found</p>
      <h1 className="mt-3 font-display text-4xl font-semibold text-burgundy sm:text-5xl">
        Our new website is coming soon.
      </h1>
      <p className="mt-5 max-w-md text-lg text-ink-soft">
        The page you were looking for is not available while we rebuild. You
        can find our service times and contact details on the home page.
      </p>
      <Link
        href="/"
        className="mt-10 rounded-full bg-burgundy px-7 py-3.5 font-bold text-cream hover:bg-burgundy-soft"
      >
        Go to the home page
      </Link>
    </main>
  );
}
