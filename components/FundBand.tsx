import Link from "next/link";

export default function FundBand({
  variant = "default",
}: {
  variant?: "default" | "hero" | "cta";
}) {
  if (variant === "cta") {
    return (
      <section className="bg-ink">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-10">
          <p className="font-mono text-sm font-medium uppercase tracking-[0.1em] text-white">
            Interested in investing in the Fund?
          </p>
          <div className="flex flex-wrap gap-4">
            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-white px-6 py-2 font-body text-sm text-white transition-opacity hover:opacity-70"
            >
              Download Materials
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-full border border-white px-6 py-2 font-body text-sm text-white transition-opacity hover:opacity-70"
            >
              Contact Linde Equity &rarr;
            </Link>
          </div>
        </div>
      </section>
    );
  }

  // Spans the full page container so its padding matches the page grid and the
  // text and button line up with the logo and nav button above.
  if (variant === "hero") {
    return (
      <div className="mx-auto flex max-w-6xl flex-col items-start gap-6 bg-ink px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10">
        <div>
          <p className="font-mono text-base font-bold uppercase tracking-[0.1em] text-white">
            Linde Equity Fund
          </p>
          <p className="mt-2 font-mono text-sm text-white/70">
            30-40 companies. One portfolio.
          </p>
        </div>
        <Link
          href="/performance"
          className="inline-flex items-center justify-center whitespace-nowrap border border-white px-6 py-2 font-body text-sm text-white transition-opacity hover:opacity-70"
        >
          Explore the fund &rarr;
        </Link>
      </div>
    );
  }

  return (
    <div className="flex w-full flex-col gap-4 bg-ink px-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-10 sm:py-8">
      <p className="font-mono text-sm font-bold uppercase tracking-[0.1em] text-white">
        Linde Equity Fund
      </p>
      <p className="font-mono text-sm text-white/60">
        30-40 companies. One portfolio.
      </p>
      <Link
        href="/performance"
        className="inline-flex items-center justify-center whitespace-nowrap border border-white px-6 py-2 font-body text-sm text-white transition-opacity hover:opacity-70"
      >
        Explore the fund &rarr;
      </Link>
    </div>
  );
}
