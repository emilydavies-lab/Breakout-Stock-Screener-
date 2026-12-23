import Link from "next/link";
import FundBand from "@/components/FundBand";

const INSIGHTS = [
  {
    date: "06.04.2026",
    title: "SpaceX IPO and Why We're Not Participating (Yet)",
    subtitle: "Featuring Teal Linde & Emily Davies",
    image: "/images/spacex.jpg",
  },
  {
    date: "06.01.2026",
    title: "Chart of the Month",
    subtitle: "SaaS Valuations and the Growth Disconnect",
    image: "/images/chart-of-the-month.png",
  },
  {
    date: "05.19.2026",
    title: "Our Investment in e.l.f. Beauty",
    subtitle: "Partnering with e.l.f. and why Rhode is critical to our thesis",
    image: "/images/rhode.png",
  },
];

const WHO_WE_WORK_WITH = [
  {
    type: "Physicians",
    description:
      "managing wealth through personal and professional accounts.",
    href: "/for-physicians",
  },
  {
    type: "Business Owners and Entrepreneurs",
    description: "ready to grow their wealth beyond the business.",
    href: "/for-business-owners",
  },
  {
    type: "Executives, Lawyers and Accountants",
    description: "who expect considered analysis and radical transparency.",
    href: "/for-professionals",
  },
];

const STRATEGY_POINTS = [
  "Superior business models, high returns on invested capital and large, untapped TAMs (total addressable markets).",
  "Position sizing: 1.5% to 7%, scaled to risk and conviction.",
  "Concentration: One concentrated fund of 30 to 40 of our best ideas.",
  "Market capitalization: Companies ranging from $500M to $1 trillion+.",
  "Founder-led teams with insider ownership are prioritized. Recent insider purchases get our attention.",
  "Geography and sector: Anywhere and everywhere.",
  "Relentlessly curious. Always looking at what's emerging, what's being built, and where the next exceptional opportunity might be.",
];

const PHILOSOPHY_STATS = [
  { value: "25+", label: "Years of investment experience" },
  { value: "30-40", label: "Carefully selected companies" },
  { value: "1", label: "Portfolio of our best ideas" },
];

const HOLDINGS = [
  { name: "Microsoft", logo: "/images/logos/microsoft.png" },
  { name: "HubSpot", logo: "/images/logos/hubspot.png" },
  { name: "Uber", logo: "/images/logos/uber.png" },
  { name: "Aritzia", logo: "/images/logos/aritzia.png" },
  { name: "Blue Owl", logo: "/images/logos/blue-owl.png" },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-paper">
        <div className="mx-auto flex max-w-6xl flex-col px-6 pt-20 pb-[18px] sm:px-10 sm:pt-24 sm:pb-3 lg:pt-[120px] lg:pb-9">
          <p className="mb-6 font-body text-sm uppercase text-ink">Est. 2000</p>
          <div className="flex flex-1 flex-col gap-10 md:flex-row md:items-center md:justify-between">
            <h1 className="font-display text-6xl font-medium leading-[1.1] tracking-tight md:shrink-0 md:text-5xl lg:text-[64px]">
              We invest in
              <br />
              exceptional companies
              <br />
              built to grow.
            </h1>
            <div className="max-w-[480px] self-end md:self-auto">
              <p className="mt-20 text-right font-body text-base leading-relaxed text-ink-soft md:mt-0 lg:text-lg">
                We built our firm around one portfolio of our best ideas.
              </p>
              <p className="mt-4 text-right font-body text-base leading-relaxed text-ink-soft lg:text-lg">
                For over two decades, we’ve helped our clients grow their
                wealth by being selective about what we own and unconstrained
                by where we invest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <FundBand />
        </div>
      </section>

      {/* Our Portfolio */}
      <section className="bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
            Our Portfolio
          </h2>
          <p className="mt-6 max-w-xl font-body text-xl leading-relaxed text-ink-soft">
            A few of the companies we own, defining what&rsquo;s next.
          </p>
          <div className="mt-12 flex flex-wrap items-center justify-between gap-y-8">
            {HOLDINGS.map(({ name, logo }) => (
              <img
                key={name}
                src={logo}
                alt={name}
                className="h-10 w-auto object-contain mix-blend-multiply"
                style={{ filter: "grayscale(100%)" }}
              />
            ))}
          </div>
          <Link
            href="/contact"
            className="mt-12 inline-block border-b border-ink pb-1 font-body text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            Contact Us for the full list of companies &rarr;
          </Link>
        </div>
      </section>

      {/* Our Investment Philosophy */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <p className="font-body text-sm uppercase text-ink">
            Our Investment Philosophy
          </p>
          <div className="mt-10 grid gap-10 sm:mt-14 md:grid-cols-12 md:gap-8">
            <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl md:col-span-6">
              Everything we
              <br />
              know about
              <br />
              investing.
            </h2>
            <div className="max-w-[480px] text-pretty font-body text-base leading-relaxed text-ink md:col-span-6 md:col-start-7 md:pt-3 lg:text-lg">
              <p>
                We invest with a long-term perspective, seeking businesses with
                the potential to compound capital for years to come. Decades of
                research, experience and independent thinking, distilled into a
                carefully constructed portfolio of 30–40 companies.
              </p>
              <p className="mt-5">
                Unconstrained by geography, sector or convention.
              </p>
              <Link
                href="/philosophy"
                className="mt-5 inline-block font-mono text-sm transition-opacity hover:opacity-60"
              >
                How we invest &rarr;
              </Link>
            </div>
          </div>
          <dl className="mt-14 flex flex-col gap-8 sm:mt-20 sm:flex-row sm:justify-between">
            {PHILOSOPHY_STATS.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse gap-1">
                <dt className="font-body text-base text-ink">{label}</dt>
                <dd className="font-display text-4xl font-medium leading-tight lining-nums text-ink">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How We Think */}
      <section className="bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
            How We Think
          </h2>
          <div className="mt-3 border-t border-ink-line">
            {INSIGHTS.map(({ date, title, subtitle, image }) => (
              <Link
                key={title}
                href="/insights"
                className="grid gap-6 border-b border-ink-line py-4 transition-opacity hover:opacity-70 sm:grid-cols-12 sm:items-center sm:gap-8"
              >
                <img
                  src={image}
                  alt={title}
                  className="aspect-[4/3] w-full object-cover sm:col-span-3"
                />
                <div className="sm:col-span-9">
                  <p className="font-mono text-sm text-ink-soft">{date}</p>
                  <p className="mt-3 font-display text-2xl font-medium leading-snug tracking-tight">
                    {title}
                  </p>
                  <p className="mt-2 font-body text-sm text-ink-soft">
                    &middot; {subtitle}
                  </p>
                  <p className="mt-4 font-mono text-sm text-ink-soft">
                    {"——→ "}Learn More
                  </p>
                </div>
              </Link>
            ))}
          </div>
          <Link
            href="/insights"
            className="mt-12 inline-block border-b border-ink pb-1 font-body text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            View More Insights &rarr;
          </Link>
        </div>
      </section>

      {/* Our Track Record */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <p className="font-body text-sm uppercase text-ink">
            Our Track Record
          </p>
          <div className="mt-10 grid gap-12 sm:mt-14 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-6">
              <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl md:text-5xl lg:text-6xl">
                Compounding
                <br />
                with conviction.
              </h2>
              <Link
                href="/performance"
                className="mt-8 inline-block border-b border-ink pb-1 font-body text-sm tracking-wide transition-opacity hover:opacity-60"
              >
                Explore our performance &rarr;
              </Link>
            </div>
            <div className="md:col-span-6 md:col-start-7">
              <p className="font-display text-5xl font-medium leading-tight tracking-tight lining-nums text-ink sm:text-6xl md:text-5xl lg:text-6xl">
                10.3%
              </p>
              <p className="mt-4 font-body text-base leading-relaxed text-ink lg:text-lg">
                Annualized net fund return since inception.
              </p>
              <p className="mt-1 font-body text-sm leading-relaxed text-ink-soft">
                As at September 30, 2026
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Work With */}
      <section className="bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
            Who We Work With
          </h2>
          <p className="mt-6 max-w-xl font-body text-xl leading-relaxed text-ink-soft">
            For investors who want their wealth managed with the same
            intentionality it took to build.
          </p>
          <ul className="mt-5 border-t border-ink-line font-body text-base leading-relaxed text-ink-soft">
            {WHO_WE_WORK_WITH.map(({ type, description, href }) => (
              <li key={type} className="border-b border-ink-line">
                <Link
                  href={href}
                  className="flex items-center justify-between gap-6 py-3 text-ink-soft transition-colors hover:text-ink"
                >
                  <span>
                    <span className="font-medium text-ink">{type}</span>{" "}
                    {description}
                  </span>
                  <span className="text-ink-soft">&rarr;</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Our Strategy */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
            Our Strategy
          </h2>
          <p className="mt-6 max-w-2xl font-body text-xl leading-relaxed text-ink-soft">
            Investing in innovation through public markets with responsible
            risk management.
          </p>
          <ul className="mt-12 space-y-4 font-mono text-base text-ink">
            {STRATEGY_POINTS.map((point) => (
              <li key={point}>{"// "}{point}</li>
            ))}
          </ul>
          <Link
            href="/philosophy"
            className="mt-12 inline-block border-b border-ink pb-1 font-body text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            Learn More about the structural benefits of investing in the
            Linde Equity Fund. &rarr;
          </Link>
        </div>
      </section>

      {/* The Linde Equity Fund */}
      <section className="bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
            The Linde Equity Fund <em className="italic">unique approach</em>
          </h2>
          <p className="mt-6 max-w-2xl font-body text-xl leading-relaxed text-ink-soft">
            A consistent track record, built over time.
          </p>
          <p className="mt-6 font-body text-lg leading-relaxed text-ink-soft">
            Through bull markets and bear markets, through volatility and
            uncertainty. We follow a disciplined approach that compounds
            wealth over the long term.
          </p>
          <Link
            href="/performance"
            className="mt-8 inline-block border-b border-ink pb-1 font-body text-sm tracking-wide transition-opacity hover:opacity-60"
          >
            View Performance &rarr;
          </Link>
        </div>
      </section>
    </>
  );
}
