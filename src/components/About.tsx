import Image from "next/image";
import sanctuary from "@/assets/photos/sanctuary-interior.webp";
import worship from "@/assets/photos/congregation-worship.webp";
import { about } from "@/content/church";

const facts = [
  { value: String(about.founded), label: "Founded in Brooklyn" },
  { value: "3", label: "Campuses in NY & NJ" },
  { value: "40+", label: "Years of ministry" },
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <div className="relative order-2 lg:order-1">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-xl shadow-burgundy/10">
            <Image
              src={sanctuary}
              alt="The sanctuary at 622 Cortelyou Road: rows of red pews beneath stained-glass windows and a vaulted wooden ceiling"
              fill
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 90vw"
              className="object-cover"
            />
          </div>
          <div className="absolute -right-3 -bottom-10 hidden w-[46%] overflow-hidden rounded-2xl border-[6px] border-cream shadow-2xl shadow-burgundy/20 sm:block lg:-right-8">
            <Image
              src={worship}
              alt="Members of the congregation lifting their hands in praise during a worship service"
              placeholder="blur"
              sizes="(min-width: 1024px) 20vw, 45vw"
              className="h-auto w-full"
            />
          </div>
        </div>

        <div className="order-1 lg:order-2">
          <p className="eyebrow ornament text-tan-deep">About us</p>
          <h2 id="about-title" className="section-title mt-5 text-burgundy">
            A house of faith, hope and prayer since {about.founded}
          </h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-ink-soft">
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          <figure className="mt-10 border-l-2 border-tan pl-6">
            <blockquote className="font-display text-2xl leading-snug text-burgundy italic">
              “{about.scripture.text}”
            </blockquote>
            <figcaption className="eyebrow mt-3 text-tan-deep">
              {about.scripture.reference}
            </figcaption>
          </figure>

          <dl className="mt-12 grid grid-cols-3 gap-4 border-t border-tan/40 pt-8">
            {facts.map((f) => (
              <div key={f.label} className="flex flex-col gap-1">
                <dt className="text-xs leading-snug font-bold tracking-wide text-ink-soft uppercase">
                  {f.label}
                </dt>
                <dd className="order-first font-display text-4xl font-semibold text-burgundy sm:text-5xl">
                  {f.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
