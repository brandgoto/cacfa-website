import { contact, giving } from "@/content/church";

export function Give() {
  return (
    <section
      id="give"
      aria-labelledby="give-title"
      className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-32"
    >
      <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-20">
        <div>
          <p className="eyebrow ornament text-tan-deep">Give</p>
          <h2 id="give-title" className="section-title mt-5 text-burgundy">
            Giving is an act of worship
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-ink-soft">
            {giving.scripture}
          </p>
          <p className="eyebrow mt-4 text-tan-deep">James 1:17 (NKJV)</p>
          <p className="mt-8 leading-relaxed text-ink-soft">
            You can always give during worship services. For questions about
            giving, call the church office at{" "}
            <a
              href={contact.phoneHref}
              className="font-bold text-burgundy underline decoration-tan underline-offset-4"
            >
              {contact.phoneDisplay}
            </a>{" "}
            or email{" "}
            <a
              href={`mailto:${contact.email}`}
              className="font-bold [overflow-wrap:anywhere] text-burgundy underline decoration-tan underline-offset-4"
            >
              {contact.email}
            </a>
            .
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <article className="flex flex-col rounded-3xl bg-burgundy p-8 text-cream shadow-xl shadow-burgundy/20">
            <h3 className="eyebrow text-tan">Give with Cash App</h3>
            <p className="mt-4 font-sans text-3xl font-black tracking-wider [font-variant-numeric:lining-nums]">
              <a
                href={giving.cashAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="underline decoration-tan/50 underline-offset-8 hover:decoration-tan"
              >
                {giving.cashApp}
                <span className="sr-only"> (opens Cash App in a new tab)</span>
              </a>
            </p>
            <p className="mt-6 text-sm text-cream/85">
              Please include in the notes:
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {giving.cashAppNotes.map((n) => (
                <li key={n} className="flex gap-2">
                  <span aria-hidden className="mt-2 h-1 w-1 shrink-0 rounded-full bg-tan" />
                  {n}
                </li>
              ))}
            </ul>
          </article>

          <article className="flex flex-col rounded-3xl border border-tan/50 bg-parchment p-8">
            <h3 className="eyebrow text-tan-deep">Give by mail</h3>
            <p className="mt-4 text-ink-soft">
              Make checks payable to{" "}
              <strong className="text-ink">“{giving.checkPayableTo}”</strong>{" "}
              and mail them to:
            </p>
            <address className="mt-5 leading-relaxed font-bold text-burgundy not-italic">
              {giving.mailingLines.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </article>
        </div>
      </div>
    </section>
  );
}
