import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

export default function ServicesPage() {
  return (
    <>
      <main className="w-full bg-surface">
        {/* Section 1: Hero */}
        <section className="w-full min-h-screen py-24 px-6 md:px-16 flex flex-col justify-center items-center bg-surface">
          <div className="w-full max-w-4xl mx-auto text-center">
            <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-3 block">
              Divine Offerings &amp; Community Care
            </span>
            <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 text-on-background drop-shadow-sm">
              Temple <span className="text-[#7d3c2b] italic font-['EB_Garamond']">Services</span>
            </h1>
            <p className="font-body-md text-lg md:text-xl text-on-surface-variant leading-relaxed max-w-2xl mx-auto mb-4">
              Experience spiritual upliftment and community connection through our diverse range of sacred services, designed to support both devotees and society.
            </p>
            <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed max-w-2xl mx-auto mb-8">
              Every initiative at Temple Sanctuary operates on non-commercial principles of selfless service (Seva), traditional Vedic hospitality, and direct social welfare for pilgrims and the surrounding region.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <a
                href="#annadanam"
                className="bg-[#7d3c2b] text-white font-label-caps text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full shadow hover:bg-[#4a2522] transition-colors"
              >
                Annadanam Seva
              </a>
              <a
                href="#vidyalaya"
                className="border border-[#7d3c2b] text-[#7d3c2b] font-label-caps text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full hover:bg-[#7d3c2b]/10 transition-colors"
              >
                Vedic Education
              </a>
            </div>
          </div>
        </section>

        {/* Section 2: Annadanam */}
        <section id="annadanam" className="w-full min-h-screen py-24 px-6 md:px-16 bg-[#faf8f5] flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#d35400] font-semibold mb-2">
                Sacred Food Distribution
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-on-background mb-4">
                Annadanam
              </h2>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                In Vedic culture, Annadanam is hailed as the supreme gift (Maha Dana). We believe no pilgrim should leave the sanctuary gates hungry.
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed mb-6">
                Our clean, steam-powered community kitchen serves nutritious hot vegetarian meals (rice, traditional sambar, rasam, seasonal vegetables, and payasam) to thousands of visitors every single afternoon without discrimination.
              </p>
              <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-200/60 flex gap-5 items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#fff0e6] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl text-[#d35400]">restaurant</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-lg text-xl text-on-background mb-1 font-semibold">Daily Mahaprasad Pavilion</h3>
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-1">
                    Served daily from 12:00 PM to 2:30 PM in the grand dining hall.
                  </p>
                  <p className="text-xs text-stone-500">Devotees may sponsor a complete day of Annadanam in commemoration of birthdays or anniversaries.</p>
                </div>
              </div>
              <Link
                href="/donate"
                className="self-start inline-flex items-center justify-center bg-[#d35400] text-white px-7 py-3 rounded-full font-label-caps uppercase tracking-wider text-xs font-semibold shadow hover:bg-[#b04500] transition-colors"
              >
                Sponsor Annadanam
              </Link>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_annadanam.jpg"
                  alt="Annadanam"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Medical Dispensary */}
        <section id="medical" className="w-full min-h-screen py-24 px-6 md:px-16 bg-surface flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#1abc9c] font-semibold mb-2">
                Compassionate Healthcare &amp; Healing
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-on-background mb-4">
                Free Medical <span className="italic font-['EB_Garamond'] text-[#1abc9c]">Care</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                Good health is essential for holistic wellbeing. Our on-campus seva dispensary provides essential medical triage, general physician consultations, and free generic medications to local villagers and traveling pilgrims.
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed mb-6">
                Specialized eye camps, dental checkups, and diabetic health screenings are conducted twice each month with the selfless cooperation of visiting volunteer physicians and nurses.
              </p>
              <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-200/60 flex gap-5 items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#e8f6f3] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl text-[#1abc9c]">medical_services</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-lg text-xl text-on-background mb-1 font-semibold">Weekly Diagnostic Camps</h3>
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-1">
                    Free vital checkups, blood pressure screenings, and basic pharmaceutical supplies.
                  </p>
                  <p className="text-xs text-stone-500">Emergency first-aid is accessible 24/7 at the temple administrative block.</p>
                </div>
              </div>
              <Link
                href="/contact"
                className="self-start inline-flex items-center justify-center bg-[#1abc9c] text-white px-7 py-3 rounded-full font-label-caps uppercase tracking-wider text-xs font-semibold shadow hover:bg-[#16a085] transition-colors"
              >
                Volunteer as Medical Doctor
              </Link>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_medical.jpg"
                  alt="Medical Camp"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Vedic Vidyalaya */}
        <section id="vidyalaya" className="w-full min-h-screen py-24 px-6 md:px-16 bg-[#faf8f5] flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#8e44ad] font-semibold mb-2">
                Ancient Heritage &amp; Scriptural Studies
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-on-background mb-4">
                Vedic <span className="italic font-['EB_Garamond'] text-[#8e44ad]">Vidyalaya</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                Preserving intangible cultural knowledge requires dedicated education. The temple&apos;s residential Vedic Gurukul provides traditional learning in Krishna Yajurveda, Rigveda samhita, and Sanskrit prosody.
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed mb-6">
                Students receive comprehensive character training, daily yoga, ethical philosophy, and contemporary basic schooling, ensuring they graduate as grounded cultural leaders and scholars.
              </p>
              <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-200/60 flex gap-5 items-start mb-6">
                <div className="w-14 h-14 rounded-2xl bg-[#f4ecf7] flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl text-[#8e44ad]">school</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-lg text-xl text-on-background mb-1 font-semibold">Free Gurukul Patronage</h3>
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-1">
                    Free boarding, lodging, traditional uniforms, and book supplies are completely sponsored.
                  </p>
                  <p className="text-xs text-stone-500">Devotees may sponsor student education funds on an annual or monthly basis.</p>
                </div>
              </div>
              <Link
                href="/donate"
                className="self-start inline-flex items-center justify-center bg-[#8e44ad] text-white px-7 py-3 rounded-full font-label-caps uppercase tracking-wider text-xs font-semibold shadow hover:bg-[#7d3c98] transition-colors"
              >
                Sponsor a Vedic Scholar
              </Link>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_vidyalaya.jpg"
                  alt="Vedic Vidyalaya"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 5: Volunteering */}
        <section id="volunteer" className="w-full min-h-screen py-24 px-6 md:px-16 bg-gradient-to-br from-[#4a2522] via-[#7d3c2b] to-[#a45437] text-white flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#ffdfba]/80 font-semibold mb-2">
                Join the Devotee Fellowship
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-white mb-4 drop-shadow-md">
                Volunteer <span className="italic font-['EB_Garamond'] text-[#ffdfba]">Seva</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-white/90 leading-relaxed mb-4">
                Selfless seva transforms the mind. Whether helping maintain temple flower gardens, serving meals in the dining hall, assisting elder devotees in queue lines, or coordinating major festival parking, your hands-on service is deeply appreciated.
              </p>
              <p className="font-body-md text-sm md:text-base text-white/80 leading-relaxed mb-8">
                We welcome volunteers of all ages, skill sets, and backgrounds. Flexible weekend, morning, and holiday schedules make it easy to participate alongside work and family life.
              </p>
              <Link
                href="/contact"
                className="self-start inline-flex items-center justify-center bg-white text-[#7d3c2b] font-label-caps text-xs md:text-sm uppercase tracking-wider font-semibold px-8 py-3.5 rounded-full shadow hover:bg-[#ffdfba] transition-colors"
              >
                Register as Temple Volunteer
              </Link>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_festival.jpg"
                  alt="Volunteering"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}