import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Terms of Use | Temple Sanctuary",
  description:
    "Website terms of use, seva booking policies, and sanctuary visitor guidelines for Temple Sanctuary (eyeingta.in).",
  alternates: {
    canonical: "/terms",
  },
};

export default function TermsPage() {
  return (
    <>
      <main className="w-full min-h-screen bg-[#faf8f5] pt-32 pb-20 px-6 md:px-16">
        <div className="max-w-4xl mx-auto bg-white p-8 md:p-14 rounded-[2.5rem] shadow-sm border border-stone-200/60">
          <span className="font-label-caps text-xs tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold block mb-3">
            Sanctuary Guidelines &amp; Legal
          </span>
          <h1 className="font-display-lg text-4xl md:text-5xl text-on-background mb-6">
            Terms of <span className="italic font-['EB_Garamond'] text-[#7d3c2b]">Use</span>
          </h1>
          <p className="font-body-md text-base text-on-surface-variant leading-relaxed mb-8">
            Welcome to Temple Sanctuary (eyeingta.in). By accessing this website or submitting a seva, darshan, or donation inquiry, you agree to the following terms and visitor guidelines.
          </p>

          <div className="space-y-6 text-sm md:text-base text-stone-700 leading-relaxed">
            <section>
              <h2 className="font-headline-sm text-lg font-semibold text-on-background mb-2">
                1. Temple Timings &amp; Ritual Schedules
              </h2>
              <p>
                Daily darshan, Suprabhata, Abhishekam, and Maha Aarti schedules published on this site are maintained by the Temple Sanctuary Trust and may be adjusted during major festivals or lunar eclipses.
              </p>
            </section>

            <section>
              <h2 className="font-headline-sm text-lg font-semibold text-on-background mb-2">
                2. Seva Sponsorships &amp; Contributions
              </h2>
              <p>
                Donations and seva sponsorships support daily Annadanam, Vedic Vidyalaya education, Goshala maintenance, and temple upkeep. For assistance or corrections regarding any contribution, please contact{" "}
                <a href="mailto:info@templesanctuary.org" className="text-[#7d3c2b] underline">
                  info@templesanctuary.org
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="font-headline-sm text-lg font-semibold text-on-background mb-2">
                3. Sanctuary Etiquette
              </h2>
              <p>
                Visitors are requested to observe modest traditional attire, maintain silence within the garbhagriha premises, and refrain from unauthorized photography inside restricted sanctum areas.
              </p>
            </section>

            <section>
              <h2 className="font-headline-sm text-lg font-semibold text-on-background mb-2">
                4. Contact Information
              </h2>
              <p>
                Temple Sanctuary, 123 Sacred Path, Banjara Hills, Hyderabad, Telangana 500034. Helpline:{" "}
                <a href="tel:+919876543210" className="text-[#7d3c2b] underline">
                  +91 98765 43210
                </a>
                .
              </p>
            </section>
          </div>

          <div className="mt-10 pt-6 border-t border-stone-200 flex gap-6 text-sm">
            <Link href="/" className="text-[#7d3c2b] font-semibold hover:underline">
              Return Home
            </Link>
            <Link href="/contact" className="text-[#7d3c2b] font-semibold hover:underline">
              Contact Us
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
