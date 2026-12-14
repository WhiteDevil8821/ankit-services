import { BadgeCheck, Clock4, HandCoins, Wrench } from "lucide-react"

const reasons = [
  {
    icon: Clock4,
    title: "On time, meaning it",
    text: "We confirm the pickup, then we’re there. For airport runs and office commutes we build in the buffer so a late car doesn’t cost you a flight.",
  },
  {
    icon: HandCoins,
    title: "The fare is the fare",
    text: "You get a clear quote before the trip starts and it doesn’t change halfway. No surprise charges for waiting, no negotiating at the gate.",
  },
  {
    icon: Wrench,
    title: "Cars kept properly",
    text: "Regular servicing, clean interiors, tyres and AC that actually work. A ride shouldn’t feel like a gamble on the condition of the car.",
  },
  {
    icon: BadgeCheck,
    title: "Drivers you can rely on",
    text: "Experienced, courteous, and local to Ranchi. They know the shortcuts, they drive sensibly at night, and they leave you at the right door.",
  },
]

export default function WhyChooseUsSection() {
  return (
    <section id="why-choose-us" className="grid-paper py-16 text-paper lg:py-24" aria-labelledby="why-heading">
      <div className="mx-auto max-w-shell px-5 lg:px-8">
        <div className="mb-16 grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="eyebrow mb-6 text-signal">03 / Why choose us</p>
            <h2
              id="why-heading"
              className="font-display max-w-2xl text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.045em]"
            >
              The difference is in
              <br />
              <span className="text-signal">the boring details.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-[1.7] text-paper/55">
            Anyone can promise a cheap cab. Reliability is the part that’s hard, and it’s the part we’ve spent twenty
            years on.
          </p>
        </div>

        <ol className="grid gap-px overflow-hidden rounded-2xl bg-paper/15 sm:grid-cols-2">
          {reasons.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="bg-ink p-7 lg:p-9">
              <div className="flex items-center justify-between">
                <Icon className="h-7 w-7 text-signal" strokeWidth={1.5} />
                <span className="font-mono text-[11px] tracking-[0.18em] text-paper/30">0{i + 1}</span>
              </div>
              <h3 className="font-display mt-9 text-[1.5rem] font-bold leading-tight tracking-[-0.03em]">{title}</h3>
              <p className="mt-3 max-w-sm text-[15px] leading-[1.7] text-paper/55">{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
