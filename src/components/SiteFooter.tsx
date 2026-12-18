import Image from "next/image";
import seal from "@/assets/brand/cac-seal.webp";
import { about, contact, site, social } from "@/content/church";
import { navItems } from "./SiteHeader";

export function SiteFooter() {
  const { street, locality, region, postalCode } = contact.address;

  return (
    <footer className="bg-black text-cream/80">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-4">
            <Image src={seal} alt="" className="h-16 w-auto" sizes="80px" />
            <p className="font-display text-2xl leading-tight font-semibold text-cream">
              Christ Apostolic Church
              <span className="block text-tan italic">First in the Americas</span>
            </p>
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            “{site.motto}” — {site.mottoReference}
          </p>
          <p className="mt-4 max-w-sm text-xs leading-relaxed text-cream/60">
            {about.registration}
          </p>
        </div>

        <nav aria-label="Footer">
          <h2 className="eyebrow text-tan">On this page</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="hover:text-tan">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow text-tan">Church office</h2>
          <address className="mt-5 space-y-3 text-sm not-italic">
            <p>
              {street}
              <br />
              {locality}, {region} {postalCode}
            </p>
            <p>
              <a href={contact.phoneHref} className="hover:text-tan">
                {contact.phoneDisplay}
              </a>
            </p>
            <p>
              <a href={`mailto:${contact.email}`} className="[overflow-wrap:anywhere] hover:text-tan">
                {contact.email}
              </a>
            </p>
          </address>
          <ul className="mt-5 flex gap-3">
            {social.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-bold text-tan hover:text-cream"
                >
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-tan/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p>© {site.name}. All rights reserved.</p>
          <p>
            <span className="font-bold text-tan">Our new website is coming soon.</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
