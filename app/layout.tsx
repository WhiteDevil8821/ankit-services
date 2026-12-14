import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Sans } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";

// Display face carries the signage character; body face stays plain enough for forms.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const body = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Bundled with the repo — used for meter-style numerals and route codes.
const mono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-mono",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "Ankit Services — Taxi & Cab Booking in Ranchi",
  description:
    "Ankit Services runs safe, on-time taxi rides across Ranchi: city trips, airport pickups and drops, outstation travel and group hire. Open 24/7, over 20 years on the road.",
  metadataBase: new URL("https://ankit-services.in"),
  alternates: { canonical: "/" },
  keywords: [
    "taxi in Ranchi",
    "cab booking Ranchi",
    "Ranchi airport taxi",
    "outstation cab Jharkhand",
  ],
  openGraph: {
    title: "Ankit Services — Taxi & Cab Booking in Ranchi",
    description: "Safe, reliable and affordable taxi rides in Ranchi and beyond. Available 24/7.",
    url: "https://ankit-services.in",
    siteName: "Ankit Services",
    locale: "en_IN",
    type: "website",
    images: [{ url: "/home.jpeg", width: 1792, height: 1024, alt: "Ankit Services taxi in Ranchi" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Ankit Services — Taxi & Cab Booking in Ranchi",
    description: "Safe, reliable and affordable taxi rides in Ranchi and beyond. Available 24/7.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#171a1b",
  width: "device-width",
  initialScale: 1,
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "TaxiService",
  name: "Ankit Services",
  url: "https://ankit-services.in",
  logo: "https://ankit-services.in/logo.png",
  image: "https://ankit-services.in/home.jpeg",
  description:
    "Taxi and cab booking service in Ranchi, Jharkhand — city rides, airport transfers, outstation travel and group hire, available 24/7.",
  telephone: "+91-93087-76501",
  email: "ankit.services2023@gmail.com",
  priceRange: "₹₹",
  sameAs: ["https://www.instagram.com/ankit_services/"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dhurwa",
    addressLocality: "Ranchi",
    addressRegion: "Jharkhand",
    postalCode: "834004",
    addressCountry: "IN",
  },
  geo: { "@type": "GeoCoordinates", latitude: 23.3211, longitude: 85.3063 },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  areaServed: [
    { "@type": "City", name: "Ranchi" },
    { "@type": "State", name: "Jharkhand" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="bg-background text-foreground">
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
