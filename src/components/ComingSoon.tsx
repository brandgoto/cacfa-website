import Image from "next/image";
import seal from "@/assets/brand/cac-seal.webp";
import { contact } from "@/content/church";
import { MailIcon, PhoneIcon } from "./icons";

export function AnnouncementBar() {
  return (
    <div id="top" className="bg-burgundy text-cream">
      <p className="mx-auto flex max-w-7xl items-center justify-center gap-2 px-5 py-2.5 text-center text-sm sm:px-8">
        <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-tan" />
        <span>
          <strong className="font-bold">Our new website is coming soon.</strong>{" "}
          <span className="hidden text-cream/80 sm:inline">
            Worship times and contact details are below.
          </span>
        </span>
      </p>
    </div>
  );
}

export function ComingSoon() {
  return (
    <section
      aria-labelledby="coming-soon-title"
      className="relative z-10 mx-auto -mt-10 max-w-6xl px-5 sm:-mt-14 sm:px-8"
    >
      <div className="relative overflow-hidden rounded-3xl border border-tan/50 bg-parchment shadow-2xl shadow-burgundy/15">
        <div
          aria-hidden
          className="absolute inset-0 bg-[radial-gradient(circle_at_90%_10%,rgba(197,158,127,0.35),transparent_55%)]"
        />
        <div className="relative grid items-center gap-8 p-8 sm:p-12 md:grid-cols-[auto_1fr_auto] md:gap-10">
          <Image
            src={seal}
            alt=""
            className="h-24 w-auto justify-self-start sm:h-28"
            sizes="128px"
          />
          <div>
            <p className="eyebrow text-tan-deep">A message to our church family</p>
            <h2
              id="coming-soon-title"
              className="mt-3 font-display text-4xl leading-tight font-semibold text-burgundy sm:text-5xl"
            >
              Our new website is coming soon.
            </h2>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
              We are building a new online home for Christ Apostolic Church,
              First in the Americas. Until it is ready, you will find our
              worship times, locations, giving details and how to reach the
              church office right here.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
            <a
              href={contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-burgundy px-6 py-3 font-bold whitespace-nowrap text-cream transition-colors hover:bg-burgundy-soft"
            >
              <PhoneIcon />
              Call the office
            </a>
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-burgundy/40 px-6 py-3 font-bold whitespace-nowrap text-burgundy transition-colors hover:border-burgundy hover:bg-burgundy/5"
            >
              <MailIcon />
              Email us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
