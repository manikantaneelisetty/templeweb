import Image from "next/image";

export default function TempleArchitectureSection() {
  const specs = [
    { label: "Canon", value: "Dravidian Shilpa Shastra" },
    { label: "Material", value: "Monolithic Chiseled Granite" },
    { label: "Vimana Elevation", value: "108 Feet (7 Tiers)" },
    { label: "Assembly Columns", value: "64 Carved Granite Pillars" },
    { label: "Mortar Usage", value: "0% (Precision Interlocking)" },
    { label: "Solar Alignment", value: "East-Facing Equinox Axis" },
  ];

  return (
    <section id="architecture" className="w-full py-24 px-6 md:px-16 bg-[#f7f5f0] text-stone-800">
      <div className="w-full max-w-6xl mx-auto flex flex-col gap-16">
        {/* Section Heading & Architectural Inscription */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-stone-300 pb-8">
          <div className="max-w-2xl">
            <span className="font-label-caps text-xs md:text-sm uppercase tracking-[0.25em] text-[#7d3c2b] font-semibold block mb-2">
              Sacred Craftsmanship
            </span>
            <h2 className="font-display-lg text-3xl md:text-5xl text-on-background leading-tight">
              Cosmic Geometry &amp; Dry-Stone Architecture
            </h2>
          </div>
          <p className="font-['EB_Garamond'] italic text-base md:text-lg text-[#7d3c2b] max-w-md leading-relaxed">
            &ldquo;According to the Agamic canon, every stone joint is an alignment with the cosmos, and the temple itself is the divine form manifested in stone.&rdquo;
          </p>
        </div>

        {/* Dual-Column Architectural Study */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Architectural Photo Showcase */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="relative aspect-[3/4] w-full rounded-[2.5rem] overflow-hidden shadow-xl border border-stone-300">
              <Image
                src="/images/granite.jpg"
                alt="Monolithic hand-chiseled granite pillars"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 text-white">
                <span className="font-label-caps text-xs text-[#ffdfba] uppercase tracking-widest block mb-1">
                  Mahamandapa Masonry
                </span>
                <p className="font-['EB_Garamond'] text-xl font-semibold">
                  Hand-Chiseled Monolithic Columns
                </p>
                <p className="text-xs text-white/80 mt-1">
                  Precision tongue-and-groove joints allow the structure to endure seismic tremors without mortar.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Architectural Explorations in Pure Prose */}
          <div className="lg:col-span-7 flex flex-col gap-8 font-body-md text-stone-700 leading-relaxed">
            <div>
              <h3 className="font-headline-lg text-xl text-on-background font-semibold mb-2 flex items-center gap-3">
                <span className="text-[#7d3c2b] font-['EB_Garamond'] text-2xl font-bold">01.</span>
                Manduka Mandala Blueprint
              </h3>
              <p className="text-sm md:text-base">
                The temple&apos;s ground plan is drafted on the 64-square Manduka mandala, representing the cosmic human being in meditative dhyana. The entrance Gopuram signifies the feet, the pradakshina corridors symbolize the limbs, and the Garbhagriha occupies the exact spiritual heart chakra.
              </p>
            </div>

            <div>
              <h3 className="font-headline-lg text-xl text-on-background font-semibold mb-2 flex items-center gap-3">
                <span className="text-[#7d3c2b] font-['EB_Garamond'] text-2xl font-bold">02.</span>
                Monolithic Dry-Stone Joinery
              </h3>
              <p className="text-sm md:text-base">
                Over four thousand tons of black and grey granite were assembled entirely without binding cement mortar. Master sthapatis utilized precision tongue-and-groove interlocking joinery, allowing the massive stones to distribute pressure evenly and endure centuries of weathering.
              </p>
            </div>

            <div>
              <h3 className="font-headline-lg text-xl text-on-background font-semibold mb-2 flex items-center gap-3">
                <span className="text-[#7d3c2b] font-['EB_Garamond'] text-2xl font-bold">03.</span>
                Equinox Solar Alignment
              </h3>
              <p className="text-sm md:text-base">
                Oriented strictly on an east-west cardinal axis, on the mornings of the vernal and autumnal equinoxes, the rising sun travels directly through the main gateway and pillared mandapa, illuminating the feet of the inner deity with golden dawn light.
              </p>
            </div>

            <div>
              <h3 className="font-headline-lg text-xl text-on-background font-semibold mb-2 flex items-center gap-3">
                <span className="text-[#7d3c2b] font-['EB_Garamond'] text-2xl font-bold">04.</span>
                Acoustic Resonance &amp; Microclimate
              </h3>
              <p className="text-sm md:text-base">
                Three-foot thick granite perimeter walls maintain an interior temperature up to eight degrees cooler than the external heat. High-vaulted ceilings and fluted pillar contours naturally reverberate Vedic chanting at the sacred 136.1 Hz frequency.
              </p>
            </div>
          </div>
        </div>

        {/* Horizontal Architectural Specifications Ledger */}
        <div className="pt-8 border-t border-stone-300">
          <span className="font-label-caps text-xs uppercase tracking-widest text-stone-500 font-semibold block mb-4">
            Architectural Specifications Ledger
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6">
            {specs.map((item) => (
              <div key={item.label} className="flex flex-col">
                <span className="text-xs text-stone-500 font-label-caps uppercase tracking-wider mb-1">
                  {item.label}
                </span>
                <span className="font-semibold text-sm text-stone-800">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
