import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

export default function GalleryPage() {
  return (
    <>
      <main className="w-full bg-surface">
        {/* Section 1: Hero & Main Gallery */}
        <section className="w-full min-h-screen py-24 px-6 md:px-16 flex flex-col justify-center items-center bg-surface">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
                Sacred Visual Archive &amp; Memories
              </span>
              <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 text-on-background drop-shadow-sm">
                Temple <span className="text-[#7d3c2b] italic font-['EB_Garamond']">Gallery</span>
              </h1>
              <p className="font-body-md text-lg md:text-xl text-on-surface-variant leading-relaxed mb-4 max-w-2xl">
                Explore the divine presence through our collection of sacred photographs, capturing the serene architecture, sanctum rituals, and celebratory gatherings.
              </p>
              <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed mb-8 max-w-xl">
                Every image represents a timeless moment of worship, devotion, and collective celebration on our holy temple grounds.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  href="#unique-photos"
                  className="inline-flex items-center justify-center bg-[#7d3c2b] text-white font-label-caps text-xs md:text-sm uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full shadow hover:bg-[#4a2522] transition-colors"
                >
                  Architectural Perspectives
                </a>
                <a
                  href="#festivals"
                  className="inline-flex items-center justify-center bg-transparent text-on-background font-label-caps text-xs md:text-sm uppercase tracking-wider font-semibold px-7 py-3.5 rounded-full border border-stone-300 hover:border-[#7d3c2b] hover:text-[#7d3c2b] transition-colors"
                >
                  Utsavam Moments
                </a>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="grid grid-cols-2 gap-4 h-full">
                <div className="rounded-3xl overflow-hidden shadow-xl relative">
                  <Image
                    src="/images/gen_home_hero.jpg"
                    alt="Temple Sanctum"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-xl relative">
                  <Image
                    src="/images/gen_deity.jpg"
                    alt="Sacred Deities"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Unique Photos */}
        <section id="unique-photos" className="w-full min-h-screen py-24 px-6 md:px-16 bg-gradient-to-br from-[#4a2522] via-[#7d3c2b] to-[#a45437] text-white flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#ffdfba]/80 font-semibold mb-2">
                Unseen Angles &amp; Craftsmanship
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-white mb-4 drop-shadow-md">
                Unique <span className="italic font-['EB_Garamond'] text-[#ffdfba]">Perspectives</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-white/90 leading-relaxed mb-4">
                Discover the hidden geometry and sculptural precision of the temple&apos;s mandapams, carved by master artisans over centuries.
              </p>
              <p className="font-body-md text-sm text-white/80 leading-relaxed mb-8">
                From morning sunbeams striking the inner garbhagriha thresholds to intricate ceiling lotuses chiselled from solid stone, every viewpoint tells a story of faith.
              </p>
              <div className="bg-white/10 backdrop-blur-md p-6 md:p-8 rounded-[2rem] shadow-xl border border-white/20">
                <h3 className="font-headline-lg text-2xl text-[#ffdfba] mb-2 font-semibold">Architectural Marvels</h3>
                <p className="text-white/90 font-body-md text-base leading-relaxed mb-2">
                  Interlocking granite masonry constructed without synthetic binding agents, naturally aligned to withstand seismic shifts and temporal weathering.
                </p>
                <p className="text-white/70 font-body-md text-xs leading-relaxed">
                  Notice the micro-carvings on pillar capitals depicting sacred flora and fauna native to our spiritual heartland.
                </p>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_unique.jpg"
                  alt="Unique Photo"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Festival Times */}
        <section id="festivals" className="w-full min-h-screen py-24 px-6 md:px-16 bg-surface flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
                Celebration &amp; Utsavams
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-on-background mb-4">
                Festival <span className="italic font-['EB_Garamond'] text-[#7d3c2b]">Vibrance</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                Experience the palpable energy when thousands of devotees gather during major utsavams. The air vibrates with sacred chants, sounding cymbals, and joyful prayers.
              </p>
              <p className="font-body-md text-sm text-stone-600 leading-relaxed mb-8">
                From the grandeur of annual Brahmotsavams to the serene golden light of Kartika Deepam, these photographs capture the vibrant heart of collective community worship.
              </p>
              <div className="bg-white p-6 rounded-[2rem] shadow-sm border border-stone-200/60 flex gap-5 items-start">
                <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-3xl text-[#7d3c2b]">celebration</span>
                </div>
                <div className="flex flex-col">
                  <h3 className="font-headline-lg text-xl text-on-background mb-1 font-semibold">Grand Ratha Yatra &amp; Deepotsav</h3>
                  <p className="text-on-surface-variant font-body-md text-sm leading-relaxed mb-2">
                    Consecrated wooden chariots pulled by devotees through surrounding sanctum avenues in shared joy.
                  </p>
                  <Link href="/events" className="text-xs font-semibold uppercase tracking-wider text-[#7d3c2b] hover:underline">
                    View upcoming festival schedule &rarr;
                  </Link>
                </div>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="grid grid-rows-2 gap-4 h-full">
                <div className="rounded-3xl overflow-hidden shadow-md relative">
                  <Image
                    src="/images/gen_festival.jpg"
                    alt="Festival Day"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-md relative">
                  <Image
                    src="/images/gen_annadanam.jpg"
                    alt="Festival Night"
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 4: Past to Present */}
        <section id="past-present" className="w-full min-h-screen py-24 px-6 md:px-16 bg-[#faf8f5] flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-center">
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
                Living Heritage &amp; Conservation
              </span>
              <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-on-background mb-4">
                Past to <span className="italic font-['EB_Garamond'] text-[#954a3e]">Present</span>
              </h2>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                Documenting our living conservation journey. We believe safeguarding sacred heritage means respecting age-old masonry techniques while creating comfortable, modern facilities for elderly pilgrims.
              </p>
              <p className="font-body-md text-sm text-stone-600 leading-relaxed mb-8">
                Through non-invasive stone preservation, rain harvesting in the sacred temple pushkarini (pond), and solar lighting, the sanctuary honors ancient legacy with mindful modern stewardship.
              </p>
              <div className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm border border-stone-200/60">
                <ul className="space-y-4 font-body-md text-sm md:text-base text-on-surface-variant">
                  <li className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-[#7d3c2b] shrink-0 mt-0.5">history</span>
                    <div>
                      <strong className="block text-stone-900 font-semibold">Centuries of Unbroken Prayer</strong>
                      <span className="text-xs text-stone-500">Consecrated in ancient times, the sanctum flame has remained continuously tended.</span>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-[#7d3c2b] shrink-0 mt-0.5">architecture</span>
                    <div>
                      <strong className="block text-stone-900 font-semibold">Natural Hand-Carved Granite</strong>
                      <span className="text-xs text-stone-500">Every stone block follows traditional Agamic proportions for balanced sacred acoustics.</span>
                    </div>
                  </li>
                  <li className="flex gap-4 items-start">
                    <span className="material-symbols-outlined text-[#7d3c2b] shrink-0 mt-0.5">eco</span>
                    <div>
                      <strong className="block text-stone-900 font-semibold">Eco-Conscious Temple Grounds</strong>
                      <span className="text-xs text-stone-500">Zero plastic campus with decentralized composting for flower and leaf offerings.</span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
            <div className="w-full lg:w-1/2 relative h-[45vh] lg:h-[65vh]">
              <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl">
                <Image
                  src="/images/gen_history.jpg"
                  alt="Past to Present"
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