import { Star } from "lucide-react"

const reviews = [
  {
    quote:
      "I’ve been using Ankit Services for my daily commute for the past six months and I couldn’t be happier. The drivers are always punctual and professional.",
    name: "Rahul Sharma",
    role: "Regular customer",
    initial: "R",
  },
  {
    quote:
      "We booked them for our family trip and it was a great experience. The vehicle was comfortable and the driver knew the routes and the good stops along the way.",
    name: "Priya Patel",
    role: "Family traveller",
    initial: "P",
  },
  {
    quote:
      "As a business traveller I need reliable transport. Their airport pickup has never let me down — prompt, courteous, and the car is always clean.",
    name: "Vikram Singh",
    role: "Business executive",
    initial: "V",
  },
]

export default function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-paper py-24 lg:py-32" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-shell px-5 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="eyebrow mb-6 text-signal-deep">04 / Testimonials</p>
            <h2
              id="testimonials-heading"
              className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-extrabold leading-[0.94] tracking-[-0.045em]"
            >
              Riders who
              <br />
              <span className="text-signal-deep">book again.</span>
            </h2>
          </div>
          <p className="max-w-xs text-[15px] leading-[1.7] text-muted-foreground">
            Most of our business comes from people who had one good ride and told someone about it.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-3">
          {reviews.map((review) => (
            <figure
              key={review.name}
              className="flex min-h-[19rem] flex-col justify-between rounded-2xl border border-ink/10 bg-white p-7 transition-shadow duration-300 hover:shadow-lift"
            >
              <div>
                <div className="flex gap-0.5 text-signal-deep" role="img" aria-label="Rated 5 out of 5">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} className="h-4 w-4 fill-current" strokeWidth={0} />
                  ))}
                </div>
                <blockquote className="mt-6 text-[16px] leading-[1.7] text-ink/85">“{review.quote}”</blockquote>
              </div>
              <figcaption className="mt-8 flex items-center gap-3 border-t border-ink/10 pt-5">
                <span
                  aria-hidden
                  className="font-display flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-paper-deep text-[15px] font-bold text-ink"
                >
                  {review.initial}
                </span>
                <span>
                  <span className="block text-[15px] font-bold">{review.name}</span>
                  <span className="mt-0.5 block text-[12px] uppercase tracking-[0.1em] text-muted-foreground">
                    {review.role}
                  </span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
