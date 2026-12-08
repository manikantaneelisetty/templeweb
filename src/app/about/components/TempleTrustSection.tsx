import Image from "next/image";
import Link from "next/link";

export default function TempleTrustSection() {
  return (
    <section id="about-trust" className="w-full py-24 px-6 md:px-16 bg-white border-t border-stone-200">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-16">
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="font-label-caps text-xs md:text-sm uppercase tracking-[0.25em] text-[#7d3c2b] font-semibold block mb-2">
            Governance &amp; Stewardship
          </span>
          <h2 className="font-display-lg text-3xl md:text-5xl text-on-background leading-tight mb-4">
            The Temple Sanctuary Trust
          </h2>
          <p className="font-body-md text-base md:text-lg text-stone-600 leading-relaxed">
            Registered as a public non-profit charitable trust, our institution is governed by an honorary board of spiritual custodians, retired jurists, and community elders who serve without personal compensation.
          </p>
        </div>

        {/* Split Editorial Layout: Living Seva Prose + 2-Photo Living Mosaic */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Flowing Seva Stories */}
          <div className="lg:col-span-7 flex flex-col gap-8 font-body-md text-stone-700 leading-relaxed">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-[#fff0e6] text-[#7d3c2b] px-3 py-1 rounded-full text-xs font-label-caps uppercase tracking-wider font-bold">
                  2,500+ Meals Daily
                </span>
                <h3 className="font-headline-lg text-xl text-on-background font-semibold">
                  Nitya Annadanam
                </h3>
              </div>
              <p className="text-sm md:text-base">
                Guided by the ancient principle of &ldquo;Manava Seva is Madhava Seva,&rdquo; the temple operates an eco-friendly steam kitchen preparing wholesome, balanced vegetarian meals for pilgrims, sadhus, and families every day of the year without charging a single rupee.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-[#e8f6f3] text-[#16a085] px-3 py-1 rounded-full text-xs font-label-caps uppercase tracking-wider font-bold">
                  60+ Resident Scholars
                </span>
                <h3 className="font-headline-lg text-xl text-on-background font-semibold">
                  Vedic Gurukul Vidyalaya
                </h3>
              </div>
              <p className="text-sm md:text-base">
                To preserve unbroken oral traditions, the residential Vidyalaya provides full boarding, traditional chanting instruction, Sanskrit grammar, and state-accredited high school education to young scholars free of charge.
              </p>
            </div>

            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="bg-[#f5eef8] text-[#8e44ad] px-3 py-1 rounded-full text-xs font-label-caps uppercase tracking-wider font-bold">
                  1,000+ Patients Monthly
                </span>
                <h3 className="font-headline-lg text-xl text-on-background font-semibold">
                  Arogya Seva Dispensary
                </h3>
              </div>
              <p className="text-sm md:text-base">
                Dedicated volunteer medical practitioners staff our weekend outpatient clinics, providing complimentary health screenings, diagnostic consultations, and essential medicines to elderly pilgrims and neighboring rural communities.
              </p>
            </div>
          </div>

          {/* Right Column: 2-Photo Living Mosaic */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="relative h-[240px] md:h-[280px] w-full rounded-3xl overflow-hidden shadow-lg border border-stone-200">
              <Image
                src="/images/gen_vidyalaya.jpg"
                alt="Students studying at the residential Vedic Gurukul"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-['EB_Garamond'] text-lg font-semibold">Preserving Vedic Heritage</p>
                <p className="text-xs text-white/80">Oral Chanting &amp; Academic Learning</p>
              </div>
            </div>

            <div className="relative h-[200px] md:h-[240px] w-full rounded-3xl overflow-hidden shadow-lg border border-stone-200">
              <Image
                src="/images/gen_annadanam.jpg"
                alt="Devotees partaking in daily Annadanam"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="font-['EB_Garamond'] text-lg font-semibold">Sacred Meal Distribution</p>
                <p className="text-xs text-white/80">Continuous Daily Feeding Service</p>
              </div>
            </div>
          </div>
        </div>

        {/* Official Governance & Compliance Charter Strip */}
        <div className="bg-[#faf8f5] rounded-3xl p-8 border border-stone-200/80 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-3">
            <h4 className="font-headline-md text-base font-semibold text-[#7d3c2b] uppercase tracking-wide">
              Official Compliance &amp; Accountability Charter
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-xs text-stone-600">
              <div className="flex items-center gap-2">
                <span className="text-[#7d3c2b] font-bold">✓</span>
                <span>Registered Public Trust: Reg. No. TR-1964/BLR</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#7d3c2b] font-bold">✓</span>
                <span>Section 80G Tax Exemption Certified</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#7d3c2b] font-bold">✓</span>
                <span>Annual Audits by Independent Chartered Accountants</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[#7d3c2b] font-bold">✓</span>
                <span>100% Digital Receipts &amp; Ledger Transparency</span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/donate"
              className="bg-[#7d3c2b] text-white hover:bg-[#602e21] font-label-caps text-xs uppercase tracking-wider font-bold py-3.5 px-6 rounded-full transition-colors duration-150 shadow"
            >
              Support the Trust
            </Link>
            <Link
              href="/contact"
              className="border border-[#7d3c2b] text-[#7d3c2b] hover:bg-[#7d3c2b]/10 font-label-caps text-xs uppercase tracking-wider font-semibold py-3.5 px-6 rounded-full transition-colors duration-150"
            >
              Contact Trustees
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
