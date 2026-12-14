import { ArrowUpRight, ShieldCheck, Clock, Route } from "lucide-react"
import Link from "next/link"

export default function AboutSection() {
  return (
    <section id="about" className="bg-paper py-24 lg:py-32" aria-labelledby="about-heading">
      <div className="mx-auto max-w-shell px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.78fr_1.22fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-6 text-signal-deep">01 / About us</p>
            <h2
              id="about-heading"
              className="font-display text-[clamp(2.4rem,4.6vw,3.9rem)] font-extrabold leading-[0.95] tracking-[-0.04em]"
            >
              Local roots,
              <br />
              <span className="text-signal-deep">long roads.</span>
            </h2>
            <div className="mt-8 hidden lg:block">
              <Link
                href="#services"
                className="group inline-flex items-center gap-2 border-b-2 border-ink pb-2 text-[13px] font-bold uppercase tracking-[0.12em] transition-colors hover:border-signal-deep hover:text-signal-deep"
              >
                See what we run
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </div>

          <div className="lg:pt-2">
            <p className="font-display max-w-2xl text-[clamp(1.4rem,2.4vw,1.85rem)] font-semibold leading-[1.35] tracking-[-0.02em]">
              Ankit Services is a Ranchi-based taxi company built on one plain promise: get you there safely, on time,
              for a fair fare.
            </p>

            <div className="mt-8 grid gap-6 text-[16px] leading-[1.8] text-muted-foreground sm:grid-cols-2">
              <p>
                We’ve spent over twenty years moving people around Jharkhand — office commutes, hospital runs, wedding
                parties, families heading out of town for the holidays. That kind of time teaches you which routes hold
                up at 5 a.m. and which ones don’t.
              </p>
              <p>
                Every vehicle we dispatch is serviced on schedule and driven by someone we’d put our own family in. You
                deal with a real person on the phone, and the fare you’re quoted is the fare you pay.
              </p>
            </div>

            <ul className="mt-12 grid gap-px overflow-hidden rounded-xl border border-ink/12 bg-ink/12 sm:grid-cols-3">
              {[
                { icon: ShieldCheck, title: "Maintained fleet", text: "Serviced, inspected, cleaned between rides." },
                { icon: Clock, title: "Punctual by default", text: "Early beats late. Airport runs, always on time." },
                { icon: Route, title: "Knows the map", text: "Ranchi and every highway out of it." },
              ].map(({ icon: Icon, title, text }) => (
                <li key={title} className="bg-paper p-5">
                  <Icon className="mb-4 h-5 w-5 text-signal-deep" strokeWidth={1.75} />
                  <p className="text-[15px] font-bold">{title}</p>
                  <p className="mt-1.5 text-[13px] leading-5 text-muted-foreground">{text}</p>
                </li>
              ))}
            </ul>

            <div className="mt-8 lg:hidden">
              <Link
                href="#services"
                className="group inline-flex items-center gap-2 border-b-2 border-ink pb-2 text-[13px] font-bold uppercase tracking-[0.12em]"
              >
                See what we run
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
