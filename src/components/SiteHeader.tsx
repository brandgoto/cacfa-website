import Image from "next/image";
import logo from "@/assets/brand/cac-fita-logo-lockup.webp";
import { site } from "@/content/church";

export const navItems = [
  { href: "#about", label: "About" },
  { href: "#worship", label: "Worship" },
  { href: "#locations", label: "Locations" },
  { href: "#give", label: "Give" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-tan/30 bg-cream/90 backdrop-blur-md supports-[backdrop-filter]:bg-cream/80">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <a href="#top" className="shrink-0" aria-label={`${site.name}, back to top`}>
          <Image
            src={logo}
            alt=""
            className="h-12 w-auto sm:h-14"
            sizes="(min-width: 640px) 260px, 222px"
            loading="eager"
          />
        </a>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8 text-sm font-bold tracking-wide text-ink-soft">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="relative py-2 transition-colors hover:text-burgundy after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-burgundy after:transition-transform hover:after:scale-x-100"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#worship"
            className="hidden rounded-full bg-burgundy px-5 py-2.5 text-sm font-bold text-cream shadow-sm transition-colors hover:bg-burgundy-soft sm:inline-flex"
          >
            Service times
          </a>

          <details className="group relative lg:hidden">
            <summary className="flex h-11 w-11 cursor-pointer list-none items-center justify-center rounded-full border border-tan/60 text-burgundy [&::-webkit-details-marker]:hidden">
              <span className="sr-only">Open menu</span>
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                aria-hidden
              >
                <path className="group-open:hidden" d="M4 7h16M4 12h16M4 17h16" />
                <path className="hidden group-open:block" d="M6 6l12 12M18 6 6 18" />
              </svg>
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-tan/40 bg-cream shadow-xl shadow-burgundy/10"
            >
              <ul className="py-2">
                {navItems.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="block px-5 py-3 font-bold text-ink-soft hover:bg-parchment hover:text-burgundy"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
