"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

const stones = [
  {
    title: "Granite Pillars",
    desc: "Carved with celestial motifs, these hand-sculpted monolithic pillars symbolize unyielding devotion and endurance through generations.",
    detail: "Mined from ancient South Indian Deccan quarries, each granite pillar is chiselled with intricate narrative reliefs depicting traditional temple architecture and spiritual symbols.",
    image: "/images/granite.jpg",
    icon: "account_balance",
  },
  {
    title: "The Sanctum Sandstone",
    desc: "Sourced from sacred riverbeds, the warm, golden-hued sandstone captures the radiant glow of thousands of oil lamps.",
    detail: "The natural acoustic resonance of sandstone creates a chamber where ancient Vedic chanting vibrates clearly, offering seekers a deeply immersive meditative ambience.",
    image: "/images/sanctum.jpg",
    icon: "castle",
  },
  {
    title: "Lotus Marble Floor",
    desc: "Naturally cool to the barefoot touch, our pristine white marble parikrama walkways inspire inner stillness and purity.",
    detail: "Hand-inlaid with natural stone lotus medallions, the pathways guide pilgrims through sacred circumambulations that calm the senses after long journeys.",
    image: "/images/lotus.jpg",
    icon: "spa",
  },
];

const offerings = [
  {
    title: "Maha Annadanam",
    desc: "Daily sanctified vegetarian lunch served to hundreds of devotees and visiting pilgrims.",
    detail: "Prepared with traditional hygiene in our temple kitchen, blessed food distribution remains a cornerstone of our community dharma.",
    icon: "restaurant",
  },
  {
    title: "Daily Archana & Puja",
    desc: "Personalized ritual chanting with sacred Bilva leaves, flowers, and holy water.",
    detail: "Experienced temple priests perform sankalpam in your family's name for health, peace, prosperity, and gratitude.",
    icon: "local_fire_department",
  },
  {
    title: "Vedic Vidyadaanam",
    desc: "Comprehensive patronage for youngsters studying Sanskrit shlokas and scriptural texts.",
    detail: "Provides free accommodation, study materials, and spiritual mentorship under experienced acharyas.",
    icon: "menu_book",
  },
  {
    title: "Gau Samrakshana Seva",
    desc: "Dedicated care and nutritious feeding of indigenous temple cows at our sanctuary goshala.",
    detail: "Devotees can sponsor fresh green fodder, veterinary medical checks, and sacred goshala maintenance.",
    icon: "pets",
  },
];

export default function HomePage() {
  const [activeStoneIndex, setActiveStoneIndex] = useState(0);

  return (
    <>
      <main className="w-full bg-surface">
        {/* Hero Section - Full Viewport Width & Height */}
        <section className="w-full min-h-screen pt-28 pb-20 px-6 md:px-16 text-center relative flex flex-col justify-center items-center">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/gen_home_hero.jpg"
              alt="Temple Sanctuary Hero"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
          </div>
          
          <div className="max-w-4xl relative z-10 text-white flex flex-col items-center">
            <span className="font-label-caps text-xs md:text-sm uppercase tracking-[0.3em] text-[#ffdfba] font-semibold mb-4 block">
              Sacred Abode of Peace &amp; Heritage
            </span>
            <h1 className="font-['EB_Garamond'] text-5xl md:text-7xl lg:text-8xl font-semibold leading-tight mb-6 text-[#ffdfba] drop-shadow-md">
              A Sanctuary for the Soul
            </h1>
            <p className="font-body-lg text-lg md:text-2xl mb-4 max-w-2xl mx-auto text-white/95 font-medium">
              Where Tradition Meets Tranquility
            </p>
            <p className="font-body-md text-sm md:text-base mb-10 max-w-2xl mx-auto text-white/80 leading-relaxed">
              Step into an oasis of divine harmony, ancient Vedic rhythms, and sacred spiritual architecture designed to restore your inner balance and uplift the spirit.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link
                href="/darshan"
                className="bg-[#ffdfba] text-[#4a2522] font-label-caps text-xs md:text-sm uppercase tracking-wider font-bold px-8 py-4 rounded-full shadow-lg hover:bg-white transition-all duration-300"
              >
                Plan Your Visit
              </Link>
              <Link
                href="/services"
                className="bg-transparent text-white border border-white/40 hover:border-white font-label-caps text-xs md:text-sm uppercase tracking-wider font-semibold px-8 py-4 rounded-full hover:bg-white/10 transition-colors"
              >
                Explore Offerings
              </Link>
            </div>
          </div>
        </section>

        {/* Feature Cards Section - Compact Container with Prominent Cards */}
        <section className="w-full relative z-20 bg-gradient-to-br from-[#4a2522] via-[#7d3c2b] to-[#a45437] py-10 md:py-12 px-6 md:px-12 rounded-b-[2.5rem] md:rounded-b-[4rem] shadow-xl overflow-hidden -mt-1">
          <div className="w-full max-w-[1440px] mx-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
              <Link href="/darshan" className="group relative overflow-hidden rounded-[2rem] min-h-[380px] md:min-h-[440px] aspect-[3/4.2] shadow-2xl border border-white/10 block">
                <Image src="/images/gen_deity.jpg" alt="Daily Darshan" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/85" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                  <span className="font-label-caps text-xs tracking-[0.2em] uppercase text-white/80">Darshan</span>
                  <div>
                    <h3 className="font-headline-lg text-2xl leading-tight font-semibold group-hover:text-[#ffdfba] transition-colors mb-2">Daily Darshan</h3>
                    <p className="text-xs text-white/70 leading-relaxed">Experience the holy sanctum aartis, daily rituals, and serene divine presence.</p>
                  </div>
                </div>
              </Link>

              <Link href="/services" className="group relative overflow-hidden rounded-[2rem] min-h-[380px] md:min-h-[440px] aspect-[3/4.2] shadow-2xl border border-white/10 block">
                <Image src="/images/gen_vidyalaya.jpg" alt="Book Seva" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/85" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                  <span className="font-label-caps text-xs tracking-[0.2em] uppercase text-white/80">Worship</span>
                  <div>
                    <h3 className="font-headline-lg text-2xl leading-tight font-semibold group-hover:text-[#ffdfba] transition-colors mb-2">Book Seva</h3>
                    <p className="text-xs text-white/70 leading-relaxed">Book personalized archana, havans, and sankalpams for your family and loved ones.</p>
                  </div>
                </div>
              </Link>

              <Link href="/donate" className="group relative overflow-hidden rounded-[2rem] min-h-[380px] md:min-h-[440px] aspect-[3/4.2] shadow-2xl border border-white/10 block">
                <Image src="/images/gallery4.jpg" alt="Donate" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/85" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                  <span className="font-label-caps text-xs tracking-[0.2em] uppercase text-white/80">Give</span>
                  <div>
                    <h3 className="font-headline-lg text-2xl leading-tight font-semibold group-hover:text-[#ffdfba] transition-colors mb-2">Support &amp; Donate</h3>
                    <p className="text-xs text-white/70 leading-relaxed">Contribute to daily feeding of pilgrims, Vedic students, and architectural heritage care.</p>
                  </div>
                </div>
              </Link>

              <Link href="/services#volunteer" className="group relative overflow-hidden rounded-[2rem] min-h-[380px] md:min-h-[440px] aspect-[3/4.2] shadow-2xl border border-white/10 block">
                <Image src="/images/gen_history.jpg" alt="Volunteer" fill className="object-cover transition-transform duration-500 group-hover:scale-105" sizes="(max-width: 640px) 100vw, 25vw" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/85" />
                <div className="absolute inset-0 p-6 flex flex-col justify-between text-white z-10">
                  <span className="font-label-caps text-xs tracking-[0.2em] uppercase text-white/80">Community</span>
                  <div>
                    <h3 className="font-headline-lg text-2xl leading-tight font-semibold group-hover:text-[#ffdfba] transition-colors mb-2">Volunteer Seva</h3>
                    <p className="text-xs text-white/70 leading-relaxed">Offer hands-on service in temple upkeep, meal service, and festival arrangements.</p>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* About the Temple Section - Full Viewport Width & Height */}
        <section className="w-full min-h-screen py-20 px-6 md:px-16 bg-gradient-to-br from-[#954a3e] via-[#954a3e]/90 to-[#954a3e]/70 text-white flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2 relative flex justify-center">
              <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/20 aspect-[4/5] w-full max-w-[500px]">
                <Image src="/images/gen_festival.jpg" alt="Temple Architecture" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
              <div className="absolute -bottom-6 -right-2 md:right-4 bg-[#7a3c32] p-6 rounded-2xl shadow-xl border border-white/20 hidden md:block">
                <p className="font-['EB_Garamond'] text-2xl text-white mb-0.5">100+ Years</p>
                <p className="font-label-caps text-xs tracking-widest text-white/80 uppercase">Of Sacred Heritage</p>
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.2em] uppercase text-white/80 mb-2 font-semibold">
                About Our Sanctuary
              </span>
              <h2 className="font-display-lg text-3xl md:text-5xl leading-tight text-white mb-4">
                A Timeless Haven of Peace and Devotion
              </h2>
              <div className="h-0.5 w-20 bg-white/40 rounded-full mb-6" />
              <p className="font-body-lg text-base md:text-lg text-white/90 leading-relaxed mb-4">
                Nestled in the heart of our community, our temple stands as an enduring beacon of hope, spirituality, and ancient Vedic wisdom. For generations, seekers and pilgrims have walked these stone courtyards in pursuit of tranquility, quietude, and renewed purpose.
              </p>
              <p className="font-body-md text-sm md:text-base text-white/80 leading-relaxed mb-4">
                From hand-carved granite pillars and tranquil water pools to the continuous reverberation of morning mantras, every architectural element is mindfully crafted to encourage mindfulness and sacred contemplation.
              </p>
              <p className="font-body-md text-sm md:text-base text-white/80 leading-relaxed mb-8">
                We invite you, your family, and seekers from all walks of life to experience our open doors, partake in daily prasadam, and discover a serene refuge from everyday life.
              </p>
              <Link
                href="/about#origins-section"
                className="self-start inline-block bg-white/10 backdrop-blur-md text-white font-label-caps text-xs uppercase tracking-wider px-8 py-3.5 rounded-full border border-white/30 hover:bg-white hover:text-[#954a3e] transition-colors font-semibold"
              >
                Discover Our History
              </Link>
            </div>
          </div>
        </section>

        {/* The Divine Stones Section - Full Viewport Width & Height */}
        <section className="w-full min-h-screen py-20 px-6 md:px-16 bg-stone-50 border-y border-stone-200 flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            {/* Interactive Image */}
            <div className="w-full lg:w-1/2">
              <div className="w-full shadow-xl rounded-[2.5rem] overflow-hidden border border-stone-200 relative h-[420px] lg:h-[540px]">
                <Image
                  src={stones[activeStoneIndex].image}
                  alt={stones[activeStoneIndex].title}
                  fill
                  className="object-cover transition-opacity duration-300"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </div>
            </div>

            {/* List & Detailed Narrative */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.2em] uppercase text-[#7d3c2b] font-semibold mb-2">
                Sacred Architecture &amp; Geology
              </span>
              <h2 className="font-display-lg text-3xl md:text-4xl text-on-background font-semibold mb-4">
                The Divine Stones
              </h2>
              <p className="font-body-md text-base text-on-surface-variant mb-6 leading-relaxed">
                Every stone selected for the temple carries a unique spiritual resonance. Built adhering to traditional Shilpa Shastra guidelines, our complex blends raw elemental earth with spiritual intention.
              </p>

              <div className="flex flex-col gap-4">
                {stones.map((stone, idx) => (
                  <button
                    type="button"
                    key={stone.title}
                    onClick={() => setActiveStoneIndex(idx)}
                    className={`text-left p-5 rounded-2xl border transition-all ${
                      activeStoneIndex === idx
                        ? "bg-white border-[#7d3c2b] shadow-md ring-1 ring-[#7d3c2b]"
                        : "bg-white/60 border-stone-200 hover:border-stone-300"
                    }`}
                  >
                    <h3 className="font-headline-sm text-lg text-on-background font-semibold mb-1 flex items-center gap-2">
                      <span className="material-symbols-outlined text-xl text-[#7d3c2b]">{stone.icon}</span>
                      {stone.title}
                    </h3>
                    <p className="font-body-md text-sm text-on-surface-variant leading-relaxed pl-7 mb-2">{stone.desc}</p>
                    {activeStoneIndex === idx && (
                      <p className="font-body-md text-xs text-stone-600 pl-7 leading-relaxed border-t border-stone-100 pt-2">{stone.detail}</p>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Quote Banner - Full 100% Width and Half Viewport Height (50vh) */}
        <section className="w-full h-[50vh] min-h-[300px] relative overflow-hidden bg-[#0a0a0a]">
          <Image
            src="/images/shiva_quote.jpg"
            alt="Where stillness meets strength, transformation begins"
            fill
            className="w-full h-full object-cover object-center"
            priority
          />
        </section>

        {/* Sacred Offerings Section - Full Viewport Width & Height */}
        <section className="w-full min-h-screen py-20 px-6 md:px-16 bg-[#412726] text-white flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2 flex flex-col items-start">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.2em] uppercase text-white/80 font-bold mb-3">
                Sacred Offerings &amp; Community Care
              </span>
              <h2 className="font-display-lg text-3xl md:text-5xl leading-tight text-white mb-4">
                Spiritual Services
              </h2>
              <p className="font-body-md text-base text-white/90 leading-relaxed mb-4">
                Experience divine grace through our sacred seva programs. From daily feeding to traditional scriptural education, our offerings are designed to foster spiritual welfare and holistic community harmony.
              </p>
              <p className="font-body-md text-sm text-white/80 leading-relaxed mb-8">
                Each service is performed following Vedic rituals, invoking blessings of peace, health, and enlightenment for both the devotee and the broader society.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8 w-full">
                {offerings.map((item) => (
                  <div key={item.title} className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
                    <span className="material-symbols-outlined text-white text-2xl opacity-80 shrink-0">{item.icon}</span>
                    <div>
                      <h4 className="font-headline-sm text-white text-base font-semibold mb-1">{item.title}</h4>
                      <p className="font-body-md text-white/80 text-xs mb-1">{item.desc}</p>
                      <p className="font-body-md text-white/60 text-[11px] leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                href="/services"
                className="bg-white text-[#412726] font-label-caps text-xs uppercase tracking-wider font-bold px-7 py-3.5 rounded-full shadow hover:bg-[#ffdfba] transition-colors"
              >
                Explore All Services
              </Link>
            </div>

            <div className="w-full lg:w-1/2 relative h-[420px] lg:h-[540px]">
              <div className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl relative">
                <Image src="/images/services.jpg" alt="Spiritual Services" fill className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
              </div>
            </div>
          </div>
        </section>

        {/* Book a Seva Banner - Full Viewport Width & Height */}
        <section className="w-full min-h-screen py-20 px-6 md:px-16 overflow-hidden flex items-center justify-center relative">
          <div className="absolute inset-0 z-0">
            <Image src="/images/generated_god.jpg" alt="Book a Seva Deity" fill className="object-cover" />
            <div className="absolute inset-0 bg-[#412726]/80 mix-blend-multiply" />
            <div className="absolute inset-0 bg-[#412726]/75" />
          </div>

          <div className="relative z-10 max-w-3xl text-center text-white flex flex-col items-center">
            <span className="font-label-caps text-xs text-[#ffdfba] uppercase tracking-widest font-semibold mb-3">
              Sacred Divine Offering
            </span>
            <h2 className="font-display-lg text-4xl md:text-6xl font-bold mb-4">
              Book a Personal Seva
            </h2>
            <p className="font-body-md text-base md:text-lg mb-4 leading-relaxed text-white/90">
              Participating in sacred seva is a profound way to connect with the divine. Devotees around the globe can offer prayers remotely or in person to receive blessings, sanctified kumkum, and sacred prasadam delivered right to their doorstep.
            </p>
            <p className="font-body-md text-sm text-white/80 mb-8 max-w-xl leading-relaxed">
              Our temple priests perform special sankalpams on auspicious dates such as Ekadashi, Purnima, Pradosham, and festival muhurtams for personal wellbeing and spiritual growth.
            </p>
            <Link
              href="/contact"
              className="bg-[#ffdfba] text-[#4a2522] font-label-caps text-xs md:text-sm uppercase tracking-wider font-bold px-9 py-4 rounded-full shadow hover:bg-white transition-colors"
            >
              Initiate Seva Booking
            </Link>
          </div>
        </section>

        {/* Gallery Preview - Full Viewport Width & Height */}
        <section className="w-full min-h-screen py-20 px-6 md:px-16 bg-stone-100 flex flex-col justify-center">
          <div className="w-full max-w-7xl mx-auto text-center">
            <span className="font-label-caps text-xs md:text-sm uppercase tracking-widest text-[#7d3c2b] font-semibold mb-2 block">
              Sacred Visual Archive
            </span>
            <h2 className="font-display-lg text-3xl md:text-5xl text-on-background font-semibold mb-3">
              Glimpses of the Sanctuary
            </h2>
            <p className="font-body-md text-sm md:text-base text-on-surface-variant max-w-2xl mx-auto mb-6 leading-relaxed">
              Step into the visual beauty of our temple campus. From celebratory lamp processions to early morning pujas, explore reflections of heartfelt devotion.
            </p>
            <div className="h-0.5 w-16 bg-[#7d3c2b] mx-auto rounded-full mb-10" />

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
              {["gen_festival.jpg", "gen_unique.jpg", "gen_annadanam.jpg", "gallery4.jpg"].map((img, i) => (
                <div key={i} className="aspect-square relative rounded-2xl overflow-hidden shadow-sm bg-white">
                  <Image src={`/images/${img}`} alt={`Glimpse ${i + 1}`} fill className="object-cover" sizes="(max-width: 768px) 50vw, 25vw" />
                </div>
              ))}
            </div>

            <Link
              href="/gallery"
              className="inline-block border border-[#7d3c2b] text-[#7d3c2b] hover:bg-[#7d3c2b] hover:text-white font-label-caps text-xs uppercase tracking-wider px-8 py-3.5 rounded-full transition-colors font-semibold"
            >
              View Full Photo Gallery
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}