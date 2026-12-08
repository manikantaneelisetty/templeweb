import Image from "next/image";

export default function AboutTempleSection() {
  return (
    <section id="about-temple" className="w-full min-h-screen py-24 px-6 md:px-16 flex flex-col justify-center items-center bg-surface">
      <div className="w-full max-w-4xl mx-auto text-center flex flex-col items-center mb-10">
        <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
          The Inner Sanctum &amp; Vedic Lineage
        </span>
        <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 text-on-background drop-shadow-sm">
          Awaken the <span className="text-[#7d3c2b] italic font-['EB_Garamond']">Divine</span> Within
        </h1>
        <p className="font-body-md text-lg md:text-xl text-on-surface-variant leading-relaxed mb-4 max-w-3xl mx-auto">
          At the very heart of the Temple Sanctuary lies the Garbhagriha (sanctum sanctorum), consecrated through ancient Vedic rituals to radiate unbroken tranquility and spiritual power.
        </p>
        <p className="font-body-md text-sm md:text-base text-stone-600 leading-relaxed max-w-2xl mx-auto">
          Our hereditary Pujaris and resident Vedic scholars preserve uninterrupted rituals passed down through centuries. Each morning begins with auspicious Suprabhata chants, followed by continuous recitation of the Upanishads and sacred Rudrabhishekam.
        </p>
      </div>

      <div className="w-full max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-8 h-auto md:h-[450px]">
          {/* Image 1: Left */}
          <div className="w-full md:w-1/3 h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden shadow-xl relative">
            <Image
              src="/images/gen_history.jpg"
              alt="Ancient Roots"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#4a2522]/80 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="font-['EB_Garamond'] italic text-3xl mb-1 text-[#ffdfba]">Ancient Roots</h3>
              <p className="font-label-caps text-xs tracking-widest uppercase opacity-90">Consecrated Sacred Soil</p>
            </div>
          </div>

          {/* Image 2: Center */}
          <div className="w-full md:w-1/3 h-[300px] md:h-[450px] rounded-[3rem] overflow-hidden shadow-2xl relative">
            <Image
              src="/images/gen_deity.jpg"
              alt="Pujaris"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-10 text-center w-full text-white">
              <h3 className="font-['EB_Garamond'] italic text-3xl">Living Devotion</h3>
              <p className="font-label-caps text-xs tracking-widest uppercase opacity-80">Continuous Daily Aarti</p>
            </div>
          </div>

          {/* Image 3: Right */}
          <div className="w-full md:w-1/3 h-[300px] md:h-[400px] rounded-[3rem] overflow-hidden shadow-xl relative">
            <Image
              src="/images/lotus.jpg"
              alt="Offerings"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 33vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
            <div className="absolute bottom-8 left-8 text-white">
              <h3 className="font-['EB_Garamond'] italic text-3xl mb-1 text-[#ffdfba]">Sacred Flowers</h3>
              <p className="font-label-caps text-xs tracking-widest uppercase opacity-90">Fresh Floral Offerings</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
