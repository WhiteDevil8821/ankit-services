import { ArrowUpRight, Car, PlaneTakeoff, Users, Building2 } from "lucide-react"
import Link from "next/link"

const services = [
  {
    no: "01",
    icon: Car,
    title: "City rides in Ranchi",
    text: "Daily commutes, market runs, evening plans. Book ahead or call last-minute — the car arrives when we say it will.",
    meta: "Affordable fares",
  },
  {
    no: "02",
    icon: PlaneTakeoff,
    title: "Airport pickup & drop",
    text: "Transfers to and from Birsa Munda Airport, timed around your flight so you’re never left watching the clock.",
    meta: "Open 24/7",
  },
  {
    no: "03",
    icon: Building2,
    title: "Outstation travel",
    text: "Long-distance trips across Jharkhand and neighbouring states — comfortable cars, and drivers who know the highway.",
    meta: "One-way or round trip",
  },
  {
    no: "04",
    icon: Users,
    title: "Group & event hire",
    text: "Weddings, corporate offsites, temple tours and family functions, with spacious vehicles for the whole party.",
    meta: "Family & corporate",
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="bg-paper-deep py-24 lg:py-32" aria-labelledby="services-heading">
      <div className="mx-auto max-w-shell px-5 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6 text-signal-deep">02 / Services</p>
            <h2
              id="services-heading"
              className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.045em]"
            >
              Four ways we
              <br />
              <span className="text-signal-deep">get you there.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-[1.7] text-muted-foreground">
            Whatever the trip, you get one number to call, a driver who shows up and a fare we agree on beforehand.
          </p>
        </div>

        <div className="grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/12 sm:grid-cols-2">
          {services.map(({ no, icon: Icon, title, text, meta }) => (
            <article
              key={no}
              className="group relative flex min-h-[16rem] flex-col bg-paper p-7 transition-colors duration-300 hover:bg-white lg:p-9"
            >
              <div className="flex items-start justify-between">
                <span className="font-mono text-[11px] font-semibold tracking-[0.18em] text-signal-deep">{no}</span>
                <Icon
                  className="h-7 w-7 text-ink/45 transition-colors duration-300 group-hover:text-ink"
                  strokeWidth={1.5}
                />
              </div>
              <h3 className="font-display mt-10 text-[1.6rem] font-bold leading-tight tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-[1.7] text-muted-foreground">{text}</p>
              <div className="mt-auto flex items-center justify-between gap-4 pt-8">
                <span className="rounded-full bg-paper-deep px-3 py-1 text-[11px] font-semibold text-ink/70">
                  {meta}
                </span>
                <Link
                  href="#booking"
                  className="inline-flex items-center gap-1.5 text-[12px] font-bold uppercase tracking-[0.1em] text-ink opacity-0 transition-all duration-300 group-hover:opacity-100 focus-visible:opacity-100"
                >
                  Book
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
