import { NextRequest, NextResponse } from "next/server";

const LINK_HEADER = [
  '<https://eyeingta.in/llms.txt>; rel="alternate"; type="text/plain"',
  '<https://eyeingta.in/?format=markdown>; rel="alternate"; type="text/markdown"',
  '<https://eyeingta.in/sitemap.xml>; rel="sitemap"; type="application/xml"',
].join(", ");

const PAGE_MARKDOWN: Record<string, string> = {
  "/": `# Temple Sanctuary — A Sanctuary for the Soul

**Where Tradition Meets Tranquility**

Step into an oasis of divine harmony, ancient Vedic rhythms, and sacred spiritual architecture designed to restore your inner balance and uplift the spirit.

## Quick Links
- [Plan Your Visit / Darshan Timings](https://eyeingta.in/darshan)
- [Explore Offerings / Sacred Seva](https://eyeingta.in/services)
- [About Us](https://eyeingta.in/about)
- [Festivals & Events](https://eyeingta.in/events)
- [Gallery](https://eyeingta.in/gallery)
- [Support Sanctuary](https://eyeingta.in/donate)
- [Contact Us](https://eyeingta.in/contact)
- [Terms of Use](https://eyeingta.in/terms)

## Sacred Architecture
- **Granite Pillars**: Hand-sculpted monolithic pillars from South Indian Deccan quarries.
- **The Sanctum Sandstone**: Golden-hued sandstone with natural acoustic resonance for Vedic chanting.
- **Lotus Marble Floor**: Pristine white marble parikrama walkways inlaid with stone lotus medallions.

## Key Offerings
- **Maha Annadanam**: Daily sanctified vegetarian lunch served to devotees and visiting pilgrims.
- **Daily Archana & Puja**: Personalized ritual chanting with Bilva leaves, flowers, and holy water.
- **Vedic Vidyadaanam**: Free accommodation, study materials, and mentorship for Sanskrit and Vedic students.
- **Gau Samrakshana Seva**: Dedicated care and feeding of indigenous temple cows at the sanctuary goshala.

## Contact & Timings
- **Address**: 123 Sacred Path, Banjara Hills, Hyderabad, Telangana 500034, India
- **Telephone**: [+91 98765 43210](tel:+919876543210)
- **Email**: [info@templesanctuary.org](mailto:info@templesanctuary.org)
- **Office Hours**: Morning 6:00 AM – 1:00 PM | Evening 3:30 PM – 9:00 PM (All 7 Days)
`,
  "/about": `# About Temple Sanctuary

Learn about the history, sacred architecture, and Temple Trust governance of Temple Sanctuary in Banjara Hills, Hyderabad.

- [Back to Home](https://eyeingta.in/)
`,
  "/darshan": `# Daily Darshan Timings

Morning: 6:00 AM – 1:00 PM | Evening: 3:30 PM – 9:00 PM (All 7 Days).

- [Back to Home](https://eyeingta.in/)
`,
  "/events": `# Festivals & Events

Annual temple festivals, special pujas, and cultural celebrations at Temple Sanctuary.

- [Back to Home](https://eyeingta.in/)
`,
  "/services": `# Sacred Seva & Offerings

- **Maha Annadanam**
- **Daily Archana & Puja**
- **Vedic Vidyadaanam**
- **Gau Samrakshana Seva**

- [Back to Home](https://eyeingta.in/)
`,
  "/gallery": `# Sanctuary Gallery

Visual archive of Temple Sanctuary architecture, sanctum, and festivals.

- [Back to Home](https://eyeingta.in/)
`,
  "/donate": `# Support Temple Sanctuary

Contribute toward daily Annadanam, Vedic Vidyalaya, Goshala care, and sanctuary preservation.

- [Back to Home](https://eyeingta.in/)
`,
  "/contact": `# Contact Temple Sanctuary

- **Address**: 123 Sacred Path, Banjara Hills, Hyderabad, Telangana 500034
- **Telephone**: +91 98765 43210 / +91 40 2345 6789
- **Email**: info@templesanctuary.org
- **Office Hours**: Morning 6:00 AM – 1:00 PM | Evening 3:30 PM – 9:00 PM (All 7 Days)
`,
  "/terms": `# Terms of Use — Temple Sanctuary

Website terms of use, seva sponsorship guidelines, and sanctuary etiquette for Temple Sanctuary (eyeingta.in).

- [Back to Home](https://eyeingta.in/)
`,
};

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;
  const accept = request.headers.get("accept") || "";
  const wantsMarkdown =
    accept.includes("text/markdown") ||
    searchParams.get("format") === "markdown";

  if (wantsMarkdown) {
    const markdown =
      PAGE_MARKDOWN[pathname] ??
      `# Temple Sanctuary (eyeingta.in)\n\nSee [llms.txt](https://eyeingta.in/llms.txt) or [Home](https://eyeingta.in/).\n`;

    return new NextResponse(markdown, {
      status: 200,
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        Link: LINK_HEADER,
        Vary: "Accept",
        "Cache-Control": "public, max-age=300",
      },
    });
  }

  const response = NextResponse.next();
  response.headers.set("Link", LINK_HEADER);
  response.headers.set("Vary", "Accept");
  return response;
}

export const config = {
  matcher: [
    "/((?!_next/|images/|favicon.ico|robots.txt|sitemap.xml|llms.txt|\\.well-known/|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js|map)$).*)",
  ],
};
