/* eslint-disable react/no-unescaped-entities */
"use client"

import type React from "react"

import { useState, useRef } from "react"
import { ArrowRight, CheckCircle2, MessageCircle, Phone, Send, TriangleAlert } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { sendBookingEmail } from "@/app/actions"

type TripType = "one-way" | "two-way"

const steps = [
  { title: "Send the details", text: "Fill the form — it takes under a minute." },
  { title: "We call you back", text: "Usually within 15 minutes, day or night." },
  { title: "Confirm & ride", text: "Fare, vehicle and pickup time, locked in." },
]

export default function BookingFormSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [tripType, setTripType] = useState<TripType>("one-way")
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState<string | null>(null)
  const formRef = useRef<HTMLFormElement>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMessage(null)

    try {
      const formData = new FormData(e.currentTarget)
      const data = {
        name: formData.get("name") as string,
        email: formData.get("email") as string,
        phone: formData.get("phone") as string,
        travelers: formData.get("travelers") as string,
        tripType: tripType,
        pickupAddress: formData.get("pickupAddress") as string,
        dropAddress: tripType === "one-way" ? (formData.get("dropAddress") as string) : undefined,
        days: tripType === "two-way" ? (formData.get("days") as string) : undefined,
        travelDestination: tripType === "two-way" ? (formData.get("travelDestination") as string) : undefined,
      }

      const result = await sendBookingEmail(data)

      if (result.success) {
        setFormSubmitted(true)
        formRef.current?.reset()
      } else {
        setErrorMessage("Something went wrong sending your request. Please call us and we’ll sort it out right away.")
      }
    } catch (error) {
      console.error("Error submitting form:", error)
      setErrorMessage("We couldn’t reach our booking line just now. Please call +91 93087 76501 instead.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="booking" className="relative bg-paper py-16 lg:py-24" aria-labelledby="booking-heading">
      <div className="mx-auto max-w-shell px-5 lg:px-8">
        <div className="mb-12 max-w-2xl">
          <p className="eyebrow mb-5 text-signal-deep">05 / Book a ride</p>
          <h2 id="booking-heading" className="font-display text-5xl font-extrabold leading-[.92] tracking-[-.045em] md:text-7xl">
            Tell us where<br />
            <span className="text-signal-deep">you’re headed.</span>
          </h2>
          <p className="mt-6 max-w-lg text-base leading-7 text-muted-foreground">
            Share a few details and we’ll come back to you with a fare and a confirmed pickup. No account, no app, no
            surge pricing.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-[1.55fr_1fr] lg:gap-8">
          <Card className="overflow-hidden border-ink/10 bg-white shadow-lift">
            {/* Checker strip lifted from the cab livery in the logo. */}
            <div aria-hidden className="checker h-2.5 w-full text-ink" />

            <CardContent className="p-6 sm:p-8 lg:p-10">
              {formSubmitted ? (
                <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
                  <CheckCircle2 className="mb-6 h-14 w-14 text-signal-deep" strokeWidth={1.5} />
                  <h3 className="font-display text-3xl font-extrabold tracking-[-.03em]">Request received.</h3>
                  <p className="mt-4 max-w-sm leading-7 text-muted-foreground">
                    Thanks — we’ve got your details. Expect a call shortly to confirm the ride. If it’s urgent, ring us
                    now and we’ll pick up.
                  </p>
                  <div className="mt-8 flex flex-wrap justify-center gap-3">
                    <Button asChild variant="signal" size="lg">
                      <a href="tel:+919308776501">
                        <Phone className="h-4 w-4" /> Call now
                      </a>
                    </Button>
                    <Button variant="outline" size="lg" onClick={() => setFormSubmitted(false)}>
                      Book another ride
                    </Button>
                  </div>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-8">
                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm leading-6 text-destructive"
                    >
                      <TriangleAlert className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <fieldset className="space-y-3">
                    <legend className="eyebrow mb-3 text-muted-foreground">Type of trip</legend>
                    <RadioGroup
                      value={tripType}
                      onValueChange={(value) => setTripType(value as TripType)}
                      className="grid gap-3 sm:grid-cols-2"
                    >
                      <RadioGroupItem value="one-way">
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold">One-way trip</span>
                          <span className="mt-0.5 block text-[13px] leading-5 text-muted-foreground">
                            Point A to point B. City, airport or outstation.
                          </span>
                        </span>
                      </RadioGroupItem>
                      <RadioGroupItem value="two-way">
                        <span className="min-w-0">
                          <span className="block text-[15px] font-semibold">Round trip / hire</span>
                          <span className="mt-0.5 block text-[13px] leading-5 text-muted-foreground">
                            The cab stays with you for the days you need.
                          </span>
                        </span>
                      </RadioGroupItem>
                    </RadioGroup>
                  </fieldset>

                  <div className="section-rule" />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="name">Your name</Label>
                      <Input id="name" name="name" autoComplete="name" placeholder="Ankit Kumar" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Mobile number</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        placeholder="9XXXXXXXXX"
                        required
                      />
                    </div>
                    <div className="space-y-2 sm:col-span-2">
                      <Label htmlFor="email">
                        Email <span className="font-normal text-muted-foreground">(optional)</span>
                      </Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        inputMode="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="travelers">Passengers</Label>
                      <Input id="travelers" name="travelers" type="number" min="1" max="60" defaultValue="2" inputMode="numeric" required />
                      <p className="text-xs text-muted-foreground">Tell us the headcount so we send the right car.</p>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="days">
                        {tripType === "two-way" ? "Number of days" : "Pickup date"}
                      </Label>
                      {tripType === "two-way" ? (
                        <Input id="days" name="days" type="number" min="1" max="60" placeholder="3" inputMode="numeric" required />
                      ) : (
                        <Input id="days" name="days" type="date" />
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div className="space-y-2">
                      <Label htmlFor="pickupAddress">Pickup location</Label>
                      <Textarea
                        id="pickupAddress"
                        name="pickupAddress"
                        placeholder="Area, landmark or full address in Ranchi"
                        required
                      />
                    </div>
                    {tripType === "one-way" ? (
                      <div className="space-y-2">
                        <Label htmlFor="dropAddress">Drop location</Label>
                        <Textarea id="dropAddress" name="dropAddress" placeholder="Where should we drop you?" required />
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <Label htmlFor="travelDestination">Destination(s)</Label>
                        <Textarea
                          id="travelDestination"
                          name="travelDestination"
                          placeholder="e.g. Ranchi → Patna → Ranchi"
                          required
                        />
                      </div>
                    )}
                  </div>

                  <Button type="submit" variant="signal" size="lg" className="w-full" disabled={isSubmitting}>
                    {isSubmitting ? (
                      "Sending your request…"
                    ) : (
                      <>
                        Send booking request <ArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </Button>
                  <p className="-mt-4 text-center text-xs leading-5 text-muted-foreground">
                    Your details go straight to our booking desk. We never resell or share them.
                  </p>
                </form>
              )}
            </CardContent>
          </Card>

          <aside className="space-y-4 lg:sticky lg:top-28">
            <div className="rounded-2xl bg-ink p-7 text-white">
              <p className="eyebrow mb-6 text-signal">What happens next</p>
              <ol className="space-y-6">
                {steps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="font-display mt-px w-6 shrink-0 text-sm font-bold tabular-nums text-white/35">
                      0{i + 1}
                    </span>
                    <span>
                      <span className="block font-semibold">{step.title}</span>
                      <span className="mt-1 block text-sm leading-6 text-white/55">{step.text}</span>
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-ink/12 bg-white p-7">
              <p className="eyebrow mb-2 text-muted-foreground">In a hurry?</p>
              <p className="font-display text-2xl font-extrabold leading-tight tracking-[-.03em]">
                Skip the form.<br />Just call.
              </p>
              <Button asChild variant="outline" size="lg" className="mt-6 w-full border-ink/25 text-ink hover:bg-paper-deep">
                <a href="tel:+919308776501">
                  <Phone className="h-4 w-4" /> +91 93087 76501
                </a>
              </Button>
              <a
                href="https://wa.me/919308776501"
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 flex h-12 w-full items-center justify-center gap-2 rounded-full border border-ink/25 text-sm font-semibold text-ink transition-colors hover:bg-paper-deep"
              >
                <MessageCircle className="h-4 w-4" /> Message on WhatsApp
              </a>
            </div>

            <div className="flex items-start gap-3 rounded-2xl bg-paper-deep p-5 text-sm leading-6 text-muted-foreground">
              <Send className="mt-1 h-4 w-4 shrink-0 text-signal-deep" />
              <span>
                Outstation and multi-day hires are quoted by distance and vehicle type, so we’ll always confirm the fare
                before you travel.
              </span>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
