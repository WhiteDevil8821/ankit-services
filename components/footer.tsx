import Image from "next/image"
import Link from "next/link"
import { ArrowUp, Instagram, Mail, Phone } from "lucide-react"
import logo from "@/public/logo.png"

const columns = [
  {
    title: "Services",
    links: [
      { label: "City rides", href: "#services" },
      { label: "Airport transfers", href: "#services" },
      { label: "Outstation travel", href: "#services" },
      { label: "Group & event hire", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "#about" },
      { label: "Why choose us", href: "#why-choose-us" },
      { label: "Testimonials", href: "#testimonials" },
      { label: "Book a ride", href: "#booking" },
    ],
  },
]

export default function Footer() {
  return (
    <footer className="bg-ink text-paper" aria-labelledby="footer-heading">
      <div className="mx-auto max-w-shell px-5 py-12 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Image src={logo} alt="" width={46} height={46} className="h-11 w-11 object-contain" />
              <h3 id="footer-heading" className="font-display text-sm font-extrabold uppercase leading-[1.15] tracking-[0.16em]">
                Ankit
                <br />
                Services
              </h3>
            </div>
            <p className="mt-6 max-w-xs text-[15px] leading-[1.75] text-paper/50">
              Safe, affordable and on-time taxi rides across Ranchi and Jharkhand — 24/7, for over twenty years.
            </p>
            <a
              href="https://www.instagram.com/ankit_services/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ankit Services on Instagram"
              className="mt-7 inline-flex h-10 w-10 items-center justify-center rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-signal hover:text-signal"
            >
              <Instagram className="h-[18px] w-[18px]" />
            </a>
          </div>

          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title}>
              <p className="eyebrow mb-5 text-paper/40">{column.title}</p>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.label}>
                    <Link href={link.href} className="text-[15px] text-paper/70 transition-colors hover:text-signal">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div>
            <p className="eyebrow mb-5 text-paper/40">Get in touch</p>
            <ul className="space-y-4 text-[15px]">
              <li>
                <a href="tel:+919308776501" className="flex items-center gap-2.5 text-paper/70 transition-colors hover:text-signal">
                  <Phone className="h-4 w-4 shrink-0 text-signal" />
                  <span className="font-mono tracking-tight">+91 93087 76501</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:ankit.services2023@gmail.com"
                  className="flex items-start gap-2.5 break-all text-paper/70 transition-colors hover:text-signal"
                >
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-signal" />
                  ankit.services2023@gmail.com
                </a>
              </li>
              <li className="text-paper/70">
                Dhurwa, Ranchi
                <br />
                Jharkhand 834004
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col-reverse items-start justify-between gap-5 border-t border-paper/12 pt-7 sm:flex-row sm:items-center">
          <p className="text-[13px] text-paper/40">
            © {new Date().getFullYear()} Ankit Services, Ranchi. All rights reserved.
          </p>
          <Link
            href="#hero"
            className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-4 py-2 text-[12px] font-semibold uppercase tracking-[0.12em] text-paper/60 transition-colors hover:border-signal hover:text-signal"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </footer>
  )
}
