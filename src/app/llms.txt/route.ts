import { NextResponse } from "next/server";

export function GET() {
  const body = `# Temple Sanctuary (eyeingta.in)

> A Sanctuary for the Soul — Traditional Hindu temple in Banjara Hills, Hyderabad offering daily darshan, Vedic rituals, Annadanam, Vedic Vidyalaya, and community seva.

## Key Pages
- [Home](https://eyeingta.in/): Overview of Temple Sanctuary, daily offerings, and sacred architecture.
- [About Us](https://eyeingta.in/about): History, architectural heritage, and Temple Trust governance.
- [Darshan Timings](https://eyeingta.in/darshan): Daily darshan schedule, Suprabhata, Abhishekam, and Maha Aarti timings.
- [Festivals & Events](https://eyeingta.in/events): Annual temple festivals, special pujas, and cultural celebrations.
- [Sacred Seva](https://eyeingta.in/services): Maha Annadanam, Daily Archana & Puja, Vedic Vidyadaanam, and Gau Samrakshana Seva.
- [Gallery](https://eyeingta.in/gallery): Visual archive of temple architecture, sanctum, and festivals.
- [Support Sanctuary](https://eyeingta.in/donate): Contributions and patronage for temple programs.
- [Contact](https://eyeingta.in/contact): Location, devotee helpline, email, and inquiry form.
- [Terms of Use](https://eyeingta.in/terms): Website terms of use and visitor guidelines.

## Contact & Hours
- **Address**: 123 Sacred Path, Banjara Hills, Hyderabad, Telangana 500034, India
- **Telephone**: +91 98765 43210 / +91 40 2345 6789
- **Email**: info@templesanctuary.org
- **Office Hours**: Morning 6:00 AM – 1:00 PM | Evening 3:30 PM – 9:00 PM (All 7 Days)
`;

  return new NextResponse(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
