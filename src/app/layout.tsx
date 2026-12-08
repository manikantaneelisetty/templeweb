import type { Metadata } from "next";
import { Geist, Geist_Mono, EB_Garamond, Libre_Caslon_Text } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import Preloader from "@/components/ui/Preloader";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const ebGaramond = EB_Garamond({
  variable: "--font-garamond",
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
});

const libreCaslon = Libre_Caslon_Text({
  variable: "--font-caslon",
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://eyeingta.in"),
  alternates: {
    canonical: "/",
  },
  title: "Temple Sanctuary | A Sanctuary for the Soul",
  description:
    "Experience divine tranquility, sacred rituals, daily darshan timings, seva bookings, and spiritual peace at Temple Sanctuary.",
  keywords: ["temple", "darshan", "sanctuary", "spiritual", "puja", "seva", "hindu temple", "tranquility"],
  openGraph: {
    title: "Temple Sanctuary | A Sanctuary for the Soul",
    description: "Where Tradition Meets Tranquility - Daily Darshan, Special Rituals & Community Blessings.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${ebGaramond.variable} ${libreCaslon.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@graph": [
                {
                  "@type": "WebSite",
                  "@id": "https://eyeingta.in/#website",
                  url: "https://eyeingta.in",
                  name: "Temple Sanctuary",
                  description:
                    "Experience divine tranquility, sacred rituals, daily darshan timings, seva bookings, and spiritual peace at Temple Sanctuary.",
                  inLanguage: "en",
                },
                {
                  "@type": ["Organization", "LocalBusiness", "HinduTemple"],
                  "@id": "https://eyeingta.in/#organization",
                  name: "Temple Sanctuary",
                  url: "https://eyeingta.in",
                  telephone: "+91-98765-43210",
                  email: "info@templesanctuary.org",
                  address: {
                    "@type": "PostalAddress",
                    streetAddress: "123 Sacred Path, Banjara Hills",
                    addressLocality: "Hyderabad",
                    addressRegion: "Telangana",
                    postalCode: "500034",
                    addressCountry: "IN",
                  },
                  openingHoursSpecification: [
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                      ],
                      opens: "06:00",
                      closes: "13:00",
                    },
                    {
                      "@type": "OpeningHoursSpecification",
                      dayOfWeek: [
                        "Monday",
                        "Tuesday",
                        "Wednesday",
                        "Thursday",
                        "Friday",
                        "Saturday",
                        "Sunday",
                      ],
                      opens: "15:30",
                      closes: "21:00",
                    },
                  ],
                  sameAs: [
                    "https://www.instagram.com/templesanctuary",
                    "https://www.youtube.com/@templesanctuary",
                    "https://www.facebook.com/templesanctuary",
                    "https://x.com/templesanctuary",
                  ],
                },
                {
                  "@type": "WebPage",
                  "@id": "https://eyeingta.in/#webpage",
                  url: "https://eyeingta.in",
                  name: "Temple Sanctuary | A Sanctuary for the Soul",
                  isPartOf: { "@id": "https://eyeingta.in/#website" },
                  about: { "@id": "https://eyeingta.in/#organization" },
                },
                {
                  "@type": "OfferCatalog",
                  "@id": "https://eyeingta.in/#offerings",
                  name: "Sacred Seva & Temple Offerings",
                  itemListElement: [
                    { "@type": "Offer", name: "Maha Annadanam" },
                    { "@type": "Offer", name: "Daily Archana & Puja" },
                    { "@type": "Offer", name: "Vedic Vidyadaanam" },
                    { "@type": "Offer", name: "Gau Samrakshana Seva" },
                  ],
                },
              ],
            }),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col font-sans">
        <Preloader />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
