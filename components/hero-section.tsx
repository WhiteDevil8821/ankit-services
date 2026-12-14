import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Clock, MapPin, Phone } from "lucide-react"
import home from "@/public/hero-cab.jpg"

// Only claims already made in the site's own copy: 20+ years, 24/7, Dhurwa 834004.
// Only claims already made in the site's own copy: 20+ years, 24/7, Dhurwa 834004.
const facts = [
  { value: "20+", label: "years on the road" },
  { value: "24/7", label: "rides dispatched" },
  { value: "Ranchi", label: "Jharkhand" },
]

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden bg-ink text-paper">
      {/* Route-map wash: the yellow bleeds off the top-left like a lit street. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 -top-40 h-[34rem] w-[34rem] rounded-full bg-signal/12 blur-[110px]"
      />
      <div aria-hidden className="grid-paper pointer-events-none absolute inset-0 opacity-40" />

      <div className="relative mx-auto grid max-w-shell items-center gap-12 px-5 pb-14 pt-28 lg:grid-cols-[0.94fr_1.06fr] lg:gap-14 lg:px-8 lg:pb-20 lg:pt-32">
        <div>
          <div className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-paper/20 py-1.5 pl-1.5 pr-4 text-[12px] font-semibold">
            <span className="flex items-center gap-1.5 rounded-full bg-signal px-2.5 py-1 text-ink">
              <MapPin className="h-3.5 w-3.5" strokeWidth={2.5} />
              Ranchi
            </span>
            <span className="text-paper/70">Open 24 hours, every day</span>
          </div>

          <h1 className="font-display text-[clamp(2.4rem,9.5vw,5.6rem)] font-extrabold leading-[0.92] tracking-[-0.045em] sm:text-[clamp(2.9rem,7.6vw,5.6rem)]">
            Safe, on-time taxis
            <br />
            <span className="text-signal md:whitespace-nowrap">anywhere in Ranchi.</span>
          </h1>

          <p className="mt-7 max-w-xl text-[17px] leading-[1.75] text-paper/65">
            City rides, airport transfers, outstation trips and full-day hire — one number to call, a clean car at the
            gate, and a driver who already knows the road.
          </p>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Link
              href="#booking"
              className="group inline-flex h-14 items-center justify-center gap-2 rounded-full bg-signal px-8 text-base font-bold text-ink shadow-[0_3px_0_0_hsl(var(--signal-deep))] transition-all hover:-translate-y-px hover:shadow-[0_4px_0_0_hsl(var(--signal-deep))] active:translate-y-[3px] active:shadow-none"
            >
              Book your ride
              <ArrowUpRight className="h-[18px] w-[18px] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
            <a
              href="tel:+919308776501"
              className="inline-flex h-14 items-center justify-center gap-2.5 rounded-full border border-paper/25 px-7 text-base font-semibold text-paper transition-colors hover:border-signal hover:text-signal"
            >
              <Phone className="h-[18px] w-[18px]" />
              <span className="font-mono tracking-tight">+91 93087 76501</span>
            </a>
          </div>

          <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-paper/15 pt-7">
            {facts.map((fact) => (
              <div key={fact.label}>
                <dt className="sr-only">{fact.label}</dt>
                <dd>
                  <span className="font-display block text-3xl font-extrabold tracking-tight text-signal">
                    {fact.value}
                  </span>
                  <span className="mt-1 block text-[13px] leading-snug text-paper/50">{fact.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative">
          <div className="relative overflow-hidden rounded-[1.75rem] border border-paper/15 bg-ink shadow-2xl">
            <Image
              src={home}
              alt="Illustration of an Ankit Services taxi in front of the Ranchi city skyline"
              className="aspect-[4/3.5] h-auto w-full object-cover"
              priority
              sizes="(min-width: 1024px) 660px, 100vw"
            />
          </div>

          {/* Caption below the image — never overlaid on the artwork. */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-x-6 gap-y-2.5 rounded-xl border border-paper/12 bg-ink/70 px-5 py-3.5">
            <span className="flex items-center gap-2 text-[13px] font-semibold">
              <MapPin className="h-4 w-4 text-signal" />
              Dhurwa, Ranchi
            </span>
            <span className="flex items-center gap-2 text-[13px] font-semibold">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-signal opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-signal" />
              </span>
              Open now
            </span>
            <span className="font-mono text-[12px] uppercase tracking-wider text-paper/60">
              Fare confirmed before you ride
            </span>
          </div>
        </div>
      </div>

      {/* Fare-meter strip: a quiet nod to the cab itself. */}
      <div className="relative border-t border-paper/12 bg-ink/80">
        <div className="mx-auto flex max-w-shell flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-3.5 font-mono text-[11px] uppercase tracking-[0.14em] text-paper/45 lg:px-8">
          <span>City rides</span>
          <span className="text-signal/70">•</span>
          <span>Airport transfers</span>
          <span className="text-signal/70">•</span>
          <span>Outstation</span>
          <span className="text-signal/70">•</span>
          <span>Wedding &amp; group hire</span>
        </div>
      </div>
    </section>
  )
}
