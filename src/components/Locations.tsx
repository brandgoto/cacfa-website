import { campuses, districtChurches, mapsHref } from "@/content/church";
import { ArrowRightIcon, PinIcon } from "./icons";

export function Locations() {
  return (
    <section
      id="locations"
      aria-labelledby="locations-title"
      className="bg-parchment py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow ornament text-tan-deep">Our campuses</p>
          <h2 id="locations-title" className="section-title mt-5 text-burgundy">
            One church family in three communities
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            From our headquarters in Brooklyn, First in the Americas has
            planted campuses in Jamaica, Queens and Newark, New Jersey.
          </p>
        </div>

        <ul className="mt-14 grid gap-6 lg:grid-cols-3">
          {campuses.map((c) => (
            <li
              key={c.name}
              className="flex flex-col rounded-3xl border border-tan/40 bg-cream p-8 shadow-sm transition-shadow hover:shadow-xl hover:shadow-burgundy/10"
            >
              <p className="eyebrow text-tan-deep">{c.area}</p>
              <h3 className="mt-3 font-display text-3xl font-semibold text-burgundy">
                {c.name}
              </h3>
              <address className="mt-4 flex gap-2 text-ink-soft not-italic">
                <PinIcon className="mt-0.5 shrink-0 text-tan-deep" />
                <span>
                  {c.street}
                  <br />
                  {c.cityLine}
                </span>
              </address>

              {c.pastor ? (
                <p className="mt-4 text-sm text-ink-soft">
                  <span className="font-bold text-ink">{c.pastor.name}</span>
                  <br />
                  {c.pastor.title}
                </p>
              ) : null}

              <dl className="mt-6 space-y-2 border-t border-tan/30 pt-6 text-sm">
                {c.services.map((s) => (
                  <div key={s.name}>
                    <dt className="font-bold text-ink">{s.name}</dt>
                    <dd className="text-ink-soft">{s.time}</dd>
                  </div>
                ))}
              </dl>

              <a
                href={mapsHref(c.street, c.cityLine)}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-auto inline-flex items-center gap-2 pt-8 font-bold text-burgundy"
              >
                Get directions
                <span className="sr-only"> to {c.name} (opens Google Maps)</span>
                <ArrowRightIcon className="transition-transform group-hover:translate-x-1" />
              </a>
            </li>
          ))}
        </ul>

        <div className="mt-16 rounded-3xl border border-dashed border-tan/60 p-8 sm:p-10">
          <h3 className="font-display text-2xl font-semibold text-burgundy">
            District churches
          </h3>
          <ul className="mt-6 grid gap-6 sm:grid-cols-2">
            {districtChurches.map((d) => (
              <li key={d.name} className="flex gap-3">
                <PinIcon className="mt-1 shrink-0 text-tan-deep" />
                <div>
                  <p className="font-bold text-ink">{d.name}</p>
                  <address className="text-ink-soft not-italic">
                    {d.street}, {d.cityLine}
                  </address>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
