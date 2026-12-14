"use client"

import type React from "react"
import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, Phone, X } from "lucide-react"
import { cn } from "@/lib/utils"
import logo from "@/public/logo.png"

const links = [
  { href: "#about", label: "About" },
  { href: "#services", label: "Services" },
  { href: "#why-choose-us", label: "Why us" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,color] duration-300",
        scrolled || open
          ? "bg-paper/95 text-ink shadow-[inset_0_-1px_0_hsl(var(--border))] backdrop-blur-md"
          : "bg-transparent text-paper",
      )}
      style={
        {
          // Single line colour that flips with the nav state.
          "--nav-line": scrolled || open ? "hsl(var(--ink) / 0.22)" : "hsl(var(--paper) / 0.35)",
        } as React.CSSProperties
      }
    >
      <div className="mx-auto flex h-[76px] max-w-shell items-center justify-between gap-6 px-5 lg:px-8">
        <Link href="#hero" className="flex items-center gap-3" aria-label="Ankit Services — back to top">
          <Image src={logo} alt="" width={40} height={40} className="h-10 w-10 shrink-0 object-contain" priority />
          <span className="font-display text-[13px] font-extrabold uppercase leading-[1.05] tracking-[0.14em]">
            Ankit
            <br />
            Services
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-[13px] font-semibold tracking-wide opacity-70 transition-opacity hover:opacity-100"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="tel:+919308776501"
            className="hidden h-11 items-center gap-2 rounded-full border border-[color:var(--nav-line)] px-5 text-[13px] font-semibold transition-opacity hover:opacity-70 sm:flex"
          >
            <Phone className="h-4 w-4" />
            <span className="font-mono tracking-tight">93087 76501</span>
          </a>
          <Link
            href="#booking"
            className="hidden h-11 items-center rounded-full bg-signal px-6 text-[13px] font-bold text-ink shadow-[0_2px_0_0_hsl(var(--signal-deep))] transition-transform hover:-translate-y-px active:translate-y-0 active:shadow-none md:flex"
          >
            Book a ride
          </Link>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-[color:var(--nav-line)] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="border-t border-ink/10 bg-paper text-ink lg:hidden">
          <nav className="mx-auto flex max-w-shell flex-col px-5 py-4" aria-label="Mobile">
            {links.map((link, i) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 border-b border-ink/8 py-4 text-2xl font-semibold last:border-0"
              >
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                {link.label}
              </Link>
            ))}
            <div className="mt-4 grid grid-cols-2 gap-3 pb-4">
              <Link
                href="#booking"
                onClick={() => setOpen(false)}
                className="flex h-12 items-center justify-center rounded-full bg-signal text-sm font-bold text-ink"
              >
                Book a ride
              </Link>
              <a
                href="tel:+919308776501"
                className="flex h-12 items-center justify-center gap-2 rounded-full border border-ink/25 text-sm font-semibold"
              >
                <Phone className="h-4 w-4" /> Call
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
