import Image from "next/image";
import exterior from "@/assets/photos/church-exterior-brooklyn.webp";
import { contact, mapsHref, site } from "@/content/church";
import { ArrowRightIcon, ClockIcon, PinIcon } from "./icons";

export function Hero() {
  const { street, locality, region, postalCode } = contact.address;

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-5rem)] items-end overflow-hidden bg-burgundy-deep text-cream"
    >
      <Image
        src={exterior}
        alt="The stone bell tower and red-trimmed windows of Christ Apostolic Church, First in the Americas, on Cortelyou Road in Brooklyn"
        fill
        preload
        fetchPriority="high"
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover object-[62%_40%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(100deg,rgba(45,0,10,0.94)_0%,rgba(61,0,14,0.82)_38%,rgba(61,0,14,0.35)_70%,rgba(29,20,18,0.15)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-burgundy-deep/80 to-transparent"
      />

      <div className="mx-auto w-full max-w-7xl px-5 pt-24 pb-24 sm:px-8 sm:pb-28 lg:pb-32">
        <div className="max-w-2xl">
          <p className="eyebrow ornament animate-rise text-tan">
            Brooklyn, New York · Since 1976
          </p>
          <h1
            id="hero-title"
            className="mt-6 font-display text-5xl leading-[0.95] font-semibold text-balance animate-rise [animation-delay:120ms] sm:text-6xl lg:text-7xl"
          >
            Christ Apostolic Church
            <span className="mt-2 block font-medium text-tan italic">
              First in the Americas
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-cream/90 animate-rise [animation-delay:240ms]">
            <span className="font-display text-2xl text-cream italic">
              “{site.motto}”
            </span>{" "}
            <span className="text-sm tracking-wide text-tan-light">
              {site.mottoReference}
            </span>
            <br />
            Proclaiming the gospel of Jesus Christ in Brooklyn for more than
            four decades, with campuses in Queens and Newark.
          </p>

          <div className="mt-10 flex flex-col gap-3 animate-rise [animation-delay:360ms] sm:flex-row sm:items-center">
            <a
              href="#worship"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-tan px-7 py-3.5 font-bold text-burgundy-deep shadow-lg shadow-black/20 transition-colors hover:bg-tan-light"
            >
              Worship with us
              <ArrowRightIcon className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href={mapsHref(street, `${locality}, ${region} ${postalCode}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/50 px-7 py-3.5 font-bold text-cream transition-colors hover:border-cream hover:bg-cream/10"
            >
              <PinIcon />
              Get directions
              <span className="sr-only">(opens Google Maps in a new tab)</span>
            </a>
          </div>
        </div>

        <dl className="mt-14 grid max-w-3xl gap-px overflow-hidden rounded-2xl border border-cream/15 bg-cream/15 text-sm backdrop-blur-sm animate-rise [animation-delay:480ms] sm:grid-cols-2">
          <div className="flex items-center gap-3 bg-burgundy-deep/60 px-5 py-4">
            <ClockIcon className="shrink-0 text-tan" />
            <div>
              <dt className="eyebrow text-tan-light">Sunday Worship</dt>
              <dd className="mt-1 font-bold">11:00 AM · English &amp; Yoruba</dd>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-burgundy-deep/60 px-5 py-4">
            <PinIcon className="shrink-0 text-tan" />
            <div>
              <dt className="eyebrow text-tan-light">Headquarters</dt>
              <dd className="mt-1 font-bold">
                {street}, {locality}, {region} {postalCode}
              </dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
