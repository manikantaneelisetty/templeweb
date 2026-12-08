import Image from "next/image";

export default function TempleHistorySection() {
  return (
    <section id="temple-history" className="w-full min-h-screen py-24 px-6 md:px-16 bg-gradient-to-br from-[#4a2522] via-[#7d3c2b] to-[#a45437] text-white flex flex-col justify-center">
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row-reverse gap-12 lg:gap-16 items-center">
        <div className="w-full lg:w-1/2 flex flex-col justify-center">
          <span className="font-label-caps text-sm tracking-[0.25em] uppercase text-[#ffdfba]/80 font-semibold mb-2">
            The Sacred Origins
          </span>
          <h2 className="font-display-lg text-4xl md:text-5xl lg:text-6xl leading-tight text-white mb-4 drop-shadow-md">
            A Legacy of <span className="italic font-['EB_Garamond'] text-[#ffdfba]">Light &amp; Wisdom</span>
          </h2>
          <p className="font-body-md text-base md:text-lg text-white/90 leading-relaxed mb-4">
            Founded by enlightened sages centuries ago, this sanctuary was established to serve as an enduring refuge for inner balance, spiritual enlightenment, and social service.
          </p>
          <p className="font-body-md text-sm md:text-base text-white/80 leading-relaxed mb-6">
            Over the ages, kings, noble patrons, and humble pilgrims alike contributed their devotion and resources, ensuring the sanctum evolved into an architectural and spiritual wonder.
          </p>
          
          <div className="flex flex-col gap-6 text-white/90">
            <div>
              <h3 className="font-headline-lg text-2xl text-[#ffdfba] mb-2 font-semibold">
                The Spiritual Visionaries
              </h3>
              <p className="font-body-md text-base leading-relaxed text-white/90">
                Guided by deep meditation, the founding sages designed the energy coordinates of the sanctum to align with natural solar equinoxes. Ancient copper yantras placed beneath the main idol continue to focus cosmic vibrations into the prayer hall, creating an enduring sanctuary where pilgrims feel immediate inward calm.
              </p>
            </div>

            <div>
              <h3 className="font-headline-lg text-2xl text-[#ffdfba] mb-2 font-semibold">
                Centuries of Community Care
              </h3>
              <p className="font-body-md text-base leading-relaxed text-white/90">
                Beyond worship, the temple has stood as an open refuge during challenging historical times, distributing grain, hot sanctified meals, and medical relief to villagers and travelers. This spirit of selfless devotion remains our guiding compass in every charitable program we administer today.
              </p>
            </div>
          </div>
        </div>

        <div className="w-full lg:w-1/2 flex justify-start">
          <div className="w-full h-[45vh] lg:h-[65vh] max-w-[550px] rounded-[3rem] overflow-hidden shadow-2xl border border-white/10 relative">
            <Image
              src="/images/about_history.jpg"
              alt="Temple History"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
            <div className="absolute bottom-10 left-10 text-white">
              <h3 className="font-['EB_Garamond'] italic text-2xl md:text-3xl text-[#ffdfba] mb-1">Sacred Foundations</h3>
              <p className="font-label-caps text-xs tracking-widest uppercase opacity-80">Preserved Across Ages for Devotees</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
