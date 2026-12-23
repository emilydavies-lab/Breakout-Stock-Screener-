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

// Widths balance the optical size of each logo, so they are not equal.
const HOLDINGS = [
  { name: "Microsoft", logo: "/images/logos/microsoft.svg", width: 138 },
  { name: "HubSpot", logo: "/images/logos/hubspot.svg", width: 118 },
  { name: "Uber", logo: "/images/logos/uber.svg", width: 78 },
  { name: "Aritzia", logo: "/images/logos/aritzia.png", width: 124 },
  { name: "Blue Owl", logo: "/images/logos/blue-owl.png", width: 168 },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-14 pb-2 sm:px-10 sm:pt-16 sm:pb-0 lg:pt-20 lg:pb-1">
          <div className="grid gap-8 lg:grid-cols-[65fr_35fr] lg:items-end lg:gap-12">
            <div>
              <p className="mb-6 font-body text-sm uppercase text-ink">
                Est. 2000
              </p>
              <h1 className="font-display text-6xl font-medium leading-[1.1] tracking-tight md:text-[68px] xl:text-[76px]">
                We invest in
                <br />
                exceptional companies
                <br />
                built to grow.
              </h1>
            </div>
            <div className="max-w-[480px] lg:mb-2.5 lg:max-w-none xl:-mr-11">
              <p className="text-balance font-body text-lg font-medium leading-snug text-ink">
                We built our firm around one portfolio of our best ideas.
              </p>
              <p className="mt-3 text-balance font-body text-base leading-relaxed text-ink/70">
                For over two decades, we’ve helped our clients grow their
                wealth by being selective about what we own and unconstrained
                by where we invest.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-6 pt-20 pb-[72px] sm:px-10 sm:pt-[108px] sm:pb-24 lg:pt-[124px] lg:pb-[120px]">
          <FundBand variant="hero" />
        </div>
      </section>

      {/* Our Portfolio */}
      <section className="bg-[#f7f7f7]">
        <div className="mx-auto max-w-6xl px-6 pt-[62px] pb-[62px] sm:px-10 sm:pt-[84px] sm:pb-[84px]">
          <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl">
            Our Portfolio
          </h2>
          <p className="mt-6 max-w-xl font-body text-xl leading-relaxed text-ink-soft">
            A selection of the businesses we invest in.
          </p>
          <div className="mt-12 grid grid-cols-2 items-center justify-items-start gap-x-8 gap-y-10 sm:mt-14 sm:grid-cols-3 lg:flex lg:justify-between">
            {HOLDINGS.map(({ name, logo, width }) => (
              <img
                key={name}
                src={logo}
                alt={name}
                width={width}
                className="h-auto max-w-full"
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
        <div className="mx-auto max-w-6xl px-6 text-center py-20 sm:px-10 sm:py-28">
          <p className="font-body text-[13px] leading-5 uppercase tracking-[0.06em] text-ink/70">
            Our Investment Philosophy
          </p>
          <div className="mt-6 flex flex-col items-center gap-5 sm:mt-8 sm:gap-[22px]">
            <h2 className="font-display text-[40px] font-medium leading-tight tracking-tight sm:text-6xl">
              <span className="block text-balance">We search broadly.</span>{" "}
              <span className="block text-balance">We invest selectively.</span>
            </h2>
            <div className="max-w-[600px] text-balance font-body text-base leading-relaxed text-ink lg:text-lg">
              <p>
                Unconstrained by geography, sector or convention, we are
                continually searching for exceptional investment opportunities.
              </p>
              <p className="mt-5">
                <span className="block">What makes a business exceptional?</span>{" "}
                <span className="block">How much room does it have to grow?</span>{" "}
                <span className="block text-balance">
                  And what are we paying for that opportunity?
                </span>
              </p>
              <Link
                href="/philosophy"
                className="mt-5 inline-block font-body text-sm transition-opacity hover:opacity-60"
              >
                How we invest &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Our Track Record */}
      <section className="bg-ink text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28 lg:py-32">
          <p className="font-body text-[13px] leading-5 uppercase tracking-[0.06em] text-white/60">
            Our Track Record
          </p>
          <div className="mt-8 grid gap-y-12 sm:mt-12 md:grid-cols-2 md:grid-rows-[auto_1fr] md:gap-x-8 md:gap-y-8">
            <h2 className="font-display text-5xl font-medium leading-tight tracking-tight sm:text-6xl md:text-5xl lg:text-6xl">
              Compounding
              <br />
              with conviction.
            </h2>
            <div className="md:col-start-2 md:row-span-2 md:row-start-1">
              <p className="-ml-[0.05em] font-display text-[112px] font-medium leading-[0.8] tracking-tight lining-nums sm:text-[140px] md:text-[126px] lg:text-[180px]">
                10.3%
              </p>
              <p className="mt-6 text-balance font-body text-[15px] leading-6 lg:mt-7 lg:text-lg lg:leading-7">
                Annualized return since inception, net of fees
              </p>
              <p className="mt-1 font-body text-[13px] leading-6 text-white/60 lg:text-sm/6">
                October 2016 &ndash; September 30, 2026
              </p>
            </div>
            <Link
              href="/performance"
              className="justify-self-start self-end border-b border-white md:-mb-0.5 pb-1 font-body text-sm tracking-wide transition-opacity hover:opacity-60"
            >
              Explore our performance &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* How We Think */}
      <section className="bg-paper">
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
    </>
  );
}
