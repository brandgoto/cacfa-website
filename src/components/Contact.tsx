import Image from "next/image";
import corner from "@/assets/photos/church-exterior-corner.webp";
import { contact, mapsHref, social } from "@/content/church";
import {
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "./icons";

export function Contact() {
  const { street, locality, region, postalCode } = contact.address;
  const cityLine = `${locality}, ${region} ${postalCode}`;

  const rows = [
    {
      icon: PinIcon,
      label: "Visit",
      content: (
        <a
          href={mapsHref(street, cityLine)}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-burgundy"
        >
          {street}
          <br />
          {cityLine}
          <span className="sr-only"> (opens Google Maps)</span>
        </a>
      ),
    },
    {
      icon: PhoneIcon,
      label: "Call",
      content: (
        <a href={contact.phoneHref} className="hover:text-burgundy">
          {contact.phoneDisplay}
        </a>
      ),
    },
    {
      icon: MailIcon,
      label: "Email",
      content: (
        <a href={`mailto:${contact.email}`} className="[overflow-wrap:anywhere] hover:text-burgundy">
          {contact.email}
        </a>
      ),
    },
    {
      icon: ClockIcon,
      label: "Office hours",
      content: <span>{contact.officeHours}</span>,
    },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="bg-parchment py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="eyebrow ornament text-tan-deep">Contact</p>
          <h2 id="contact-title" className="section-title mt-5 text-burgundy">
            We want to hear from you
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            Let us know if you have a question, a comment or a prayer request.
            The church office will be glad to help.
          </p>

          <dl className="mt-10 divide-y divide-tan/30 border-y border-tan/30">
            {rows.map(({ icon: Icon, label, content }) => (
              <div key={label} className="flex gap-5 py-5">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-burgundy text-cream">
                  <Icon />
                </span>
                <div>
                  <dt className="eyebrow text-tan-deep">{label}</dt>
                  <dd className="mt-1 text-lg font-bold text-ink">{content}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="eyebrow text-ink-soft">Follow us</span>
            {social.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-burgundy/30 px-4 py-2 font-bold text-burgundy transition-colors hover:bg-burgundy hover:text-cream"
              >
                <FacebookIcon />
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            ))}
          </div>
        </div>

        <div className="relative min-h-80 overflow-hidden rounded-[2rem] shadow-xl shadow-burgundy/10 lg:min-h-full">
          <Image
            src={corner}
            alt="The stone church at 622 Cortelyou Road on a winter day, with its Christ Apostolic Church sign behind a red iron fence"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
