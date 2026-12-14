import { ArrowUpRight, Clock, Instagram, Mail, MapPin, Phone } from "lucide-react"

export default function ContactSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-signal py-16 text-ink lg:py-24" aria-labelledby="contact-heading">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full border-[3rem] border-ink/5"
      />
      <div className="relative mx-auto max-w-shell px-5 lg:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.95fr_1.05fr] lg:gap-20">
          <div>
            <p className="eyebrow mb-6 text-ink/55">06 / Contact</p>
            <h2
              id="contact-heading"
              className="font-display text-[clamp(2.6rem,6vw,5rem)] font-extrabold leading-[0.9] tracking-[-0.05em]"
            >
              Ready when
              <br />
              you are.
            </h2>
            <p className="mt-7 max-w-sm text-[16px] leading-[1.75] text-ink/70">
              A ride for tomorrow, a regular commute, or a full day out of town — call and we’ll sort it out in a
              couple of minutes.
            </p>

            <div className="mt-10 flex flex-wrap gap-3">
              <a
                href="tel:+919308776501"
                className="inline-flex h-12 items-center gap-2.5 rounded-full bg-ink px-7 py-3.5 text-[15px] font-bold text-paper transition-transform hover:-translate-y-0.5"
              >
                <Phone className="h-4 w-4 text-signal" />
                Call the dispatch line
              </a>
              <a
                href="https://www.instagram.com/ankit_services/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-[15px] font-semibold transition-colors hover:border-ink"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>
          </div>

          <div className="grid gap-px self-start overflow-hidden rounded-2xl border border-ink/15 bg-ink/15 sm:grid-cols-2">
            {[
              {
                icon: Phone,
                label: "Phone",
                value: "+91 93087 76501",
                href: "tel:+919308776501",
                note: "Fastest way to book",
              },
              {
                icon: Mail,
                label: "Email",
                value: "ankit.services2023@gmail.com",
                href: "mailto:ankit.services2023@gmail.com",
                note: "Quotes & invoices",
              },
              {
                icon: MapPin,
                label: "Location",
                value: "Dhurwa, Ranchi",
                note: "Jharkhand 834004",
              },
              {
                icon: Clock,
                label: "Hours",
                value: "Open 24/7",
                note: "Monday to Sunday",
              },
            ].map(({ icon: Icon, label, value, href, note }) => (
              <div key={label} className="bg-signal p-6 lg:p-7">
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4" strokeWidth={2} />
                  <span className="eyebrow text-ink/55">{label}</span>
                </div>
                {href ? (
                  <a
                    href={href}
                    className="group mt-5 flex items-start gap-2 break-words text-[17px] font-bold leading-snug underline-offset-4 hover:underline"
                  >
                    {value}
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                ) : (
                  <p className="mt-5 text-[17px] font-bold leading-snug">{value}</p>
                )}
                <p className="mt-1.5 text-[13px] text-ink/55">{note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
