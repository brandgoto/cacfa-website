import Image from "next/image";
import windows from "@/assets/photos/stained-glass-windows.webp";
import { about, headquartersServices, prayerLine } from "@/content/church";
import { PhoneIcon } from "./icons";

export function Worship() {
  return (
    <section
      id="worship"
      aria-labelledby="worship-title"
      className="relative isolate overflow-hidden bg-burgundy-deep text-cream"
    >
      <Image
        src={windows}
        alt=""
        fill
        placeholder="blur"
        sizes="100vw"
        className="-z-20 object-cover opacity-25"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,rgba(61,0,14,0.92),rgba(45,0,10,0.97))]"
      />

      <div className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <p className="eyebrow ornament text-tan">Worship with us</p>
            <h2 id="worship-title" className="section-title mt-5">
              Service times at our Brooklyn headquarters
            </h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-cream/85">
              Everyone is welcome. Join us in person at 622 Cortelyou Road for
              Sunday worship in English and Yoruba, and for prayer during the
              week.
            </p>
            <p className="mt-8 text-sm text-tan-light">
              Led by {about.leadPastor.name},{" "}
              <span className="whitespace-nowrap">{about.leadPastor.title}</span>
            </p>

            <aside
              aria-labelledby="prayer-line-title"
              className="mt-12 rounded-2xl border border-tan/30 bg-black/20 p-6 backdrop-blur-sm"
            >
              <p className="eyebrow text-tan">{prayerLine.schedule}</p>
              <h3
                id="prayer-line-title"
                className="mt-2 font-display text-2xl font-semibold"
              >
                {prayerLine.name}
              </h3>
              <dl className="mt-4 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
                <dt className="text-cream/70">Dial in</dt>
                <dd>
                  <a
                    href={prayerLine.dialInHref}
                    className="inline-flex items-center gap-1.5 font-bold underline decoration-tan/60 underline-offset-4 hover:decoration-tan"
                  >
                    <PhoneIcon width={16} height={16} />
                    {prayerLine.dialIn}
                  </a>
                </dd>
                <dt className="text-cream/70">Meeting ID</dt>
                <dd className="font-bold tabular-nums">{prayerLine.meetingId}</dd>
                <dt className="text-cream/70">Access code</dt>
                <dd className="font-bold tabular-nums">{prayerLine.accessCode}</dd>
              </dl>
            </aside>
          </div>

          <ol className="divide-y divide-cream/15 border-y border-cream/15">
            {headquartersServices.map((s) => (
              <li
                key={s.name}
                className="grid gap-1 py-6 sm:grid-cols-[1fr_auto] sm:items-baseline sm:gap-6"
              >
                <div>
                  <h3 className="font-display text-2xl font-semibold sm:text-3xl">
                    {s.name}
                  </h3>
                  {s.note ? (
                    <p className="mt-1 text-sm text-tan-light">{s.note}</p>
                  ) : null}
                </div>
                <p className="font-bold text-tan sm:text-right">{s.time}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
