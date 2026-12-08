import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

const timingsSchedule = [
  {
    name: "Suprabhata Seva & Morning Darshan",
    time: "6:00 AM – 12:00 PM",
    desc: "Early morning mangala vadyam, waking the deity, and continuous general devotee entry for morning peaceful contemplation.",
  },
  {
    name: "Maha Aarti & Archana",
    time: "12:00 PM – 12:30 PM",
    desc: "Grand midday camphor aarti accompanied by bell ringing, traditional Vedic chants, and distribution of morning teertham.",
  },
  {
    name: "Evening Darshan & Sandhya Deeparadhana",
    time: "4:00 PM – 8:30 PM",
    desc: "Reopening of the sanctum with sunset oil lamp lighting ceremonies and melodious bhajan singing in the mandapam.",
  },
  {
    name: "Shayan Aarti & Ekanta Seva",
    time: "8:30 PM – 9:00 PM",
    desc: "Night lullaby rituals and final closing prayers. Quiet blessings for all seeking peaceful rest.",
  },
];

const guidelines = [
  {
    title: "Queue Management & Token Counters",
    detail: "Free general darshan queues operate continuously. Digital kiosks at the northern entrance provide token distribution during weekend surges.",
  },
  {
    title: "Special Facilities for Seniors & Differently-Abled",
    detail: "Dedicated assisted ramps, complimentary battery-operated carts from the main car park, and priority entry are provided unconditionally.",
  },
  {
    title: "Prasadam & Teertham Distribution",
    detail: "Sacred Panchamritam and hot consecrated sweet prasadam are offered to every devotee at the conclusion of both morning and evening aartis.",
  },
];

export default function DarshanPage() {
  return (
    <>
      <main className="w-full bg-surface">
        {/* Section 1: Hero */}
        <section className="w-full min-h-screen py-24 px-6 md:px-16 flex flex-col justify-center items-center bg-surface">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
                The Auspicious Sight &amp; Communion
              </span>
              <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 text-on-background drop-shadow-sm">
                Holy <span className="text-[#7d3c2b] italic font-['EB_Garamond']">Darshan</span>
              </h1>
              <p className="font-body-md text-lg md:text-xl text-on-surface-variant leading-relaxed mb-4">
                Darshan is the auspicious beholding of the deity. In ancient Hindu thought, it is not merely seeing the divine, but being lovingly seen by the divine—an exchange of grace that dispels restlessness and kindles internal clarity.
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed mb-8">
                As the temple bells echo through the granite halls and the fragrance of freshly crushed sandalwood and camphor fills the air, visitors enter a meditative state untouched by worldly chaos.
              </p>
              <div className="flex gap-4">
                <a
                  href="#timings"
                  className="bg-[#7d3c2b] text-white font-label-caps text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full shadow hover:bg-[#4a2522] transition-colors"
                >
                  View Daily Schedule
                </a>
                <a
                  href="#special"
                  className="border border-[#7d3c2b] text-[#7d3c2b] font-label-caps text-xs uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full hover:bg-[#7d3c2b]/10 transition-colors"
                >
                  Special Access
                </a>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_deity.jpg"
                  alt="Divine Darshan"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Timings Table / Schedule Layout */}
        <section id="timings" className="w-full min-h-screen py-24 px-6 md:px-16 bg-gradient-to-br from-[#4a2522] via-[#7d3c2b] to-[#a45437] text-white flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-3/5 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#ffdfba]/80 font-semibold mb-2">
                Sacred Daily Timetable
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-white mb-4 drop-shadow-md">
                Temple <span className="italic font-['EB_Garamond'] text-[#ffdfba]">Timings</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-white/90 leading-relaxed mb-4">
                The sanctuary is open every day of the week to welcome all pilgrims. Morning and evening hours provide quiet space for individual meditation, while aarti intervals offer collective devotional joy.
              </p>
              <p className="font-body-md text-xs md:text-sm text-white/70 leading-relaxed mb-8">
                Please plan arrival at least 20 minutes prior to major aarti rituals to ensure unhurried sanctum entry.
              </p>
              
              <div className="w-full bg-white/10 backdrop-blur-md rounded-[2rem] shadow-xl border border-white/20 p-6 md:p-8 overflow-hidden">
                <div className="flex flex-col divide-y divide-white/15">
                  {timingsSchedule.map((item) => (
                    <div key={item.name} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="pr-4">
                        <h3 className="font-headline-sm font-semibold text-lg text-white">{item.name}</h3>
                        <p className="font-body-md text-xs text-white/70 leading-relaxed mt-0.5">{item.desc}</p>
                      </div>
                      <span className="font-body-md text-base text-[#ffdfba] font-semibold shrink-0 sm:text-right">
                        {item.time}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full lg:w-2/5 relative h-[40vh] lg:h-[60vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_festival.jpg"
                  alt="Aarti Timings"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 40vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Special Access & Devotee Services */}
        <section id="special" className="w-full min-h-screen py-24 px-6 md:px-16 bg-[#faf8f5] flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
                Care &amp; Dedicated Facilities
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-on-background mb-4">
                Special <span className="italic font-['EB_Garamond'] text-[#954a3e]">Seva &amp; Access</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                For special family Pujas, birth anniversaries, memorial shanti rituals, or elder assistance, the temple provides dedicated seva coordinators to assist your pilgrimage.
              </p>
              
              <div className="flex flex-col gap-4 mb-8">
                {guidelines.map((g) => (
                  <div key={g.title} className="bg-white p-5 rounded-2xl shadow-sm border border-stone-200/60">
                    <h3 className="font-headline-sm text-base text-on-background font-semibold mb-1 text-[#7d3c2b]">
                      {g.title}
                    </h3>
                    <p className="text-on-surface-variant font-body-md text-xs sm:text-sm leading-relaxed">
                      {g.detail}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/contact"
                className="self-start inline-flex items-center justify-center bg-[#7d3c2b] text-white px-8 py-3.5 rounded-full font-label-caps uppercase tracking-wider text-xs font-semibold shadow hover:bg-[#4a2522] transition-colors"
              >
                Inquire for Special Booking
              </Link>
            </div>
            
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_unique.jpg"
                  alt="Special Darshan"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}