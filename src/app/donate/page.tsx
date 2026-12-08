"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Footer from "@/components/layout/Footer";

const causes = [
  { id: "general", label: "General Seva", desc: "Temple sanctuary maintenance, daily puja flowers, and incense." },
  { id: "vidyalaya", label: "Vidyalaya", desc: "Sponsor books, lodging, and traditional education for young Vedic scholars." },
  { id: "annadanam", label: "Annadanam", desc: "Hot, sanctified vegetarian meals served to thousands of visiting pilgrims daily." },
  { id: "restoration", label: "Restoration", desc: "Conserving century-old granite stone pillars and traditional Agamic structures." },
];

const amounts = ["500", "1000", "2500", "5000"];

export default function DonatePage() {
  const [selectedCause, setSelectedCause] = useState("annadanam");
  const [selectedAmount, setSelectedAmount] = useState("1000");
  const [customAmount, setCustomAmount] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [donated, setDonated] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDonated(true);
  };

  return (
    <>
      <main className="w-full min-h-screen bg-surface">
        {/* Hero Section */}
        <section className="w-full min-h-[60vh] flex items-center justify-center relative overflow-hidden px-6 md:px-16 bg-[#4a2522] pt-24 pb-16">
          <div className="absolute inset-0 z-0">
            <Image
              src="/images/gen_home_hero.jpg"
              alt="Temple Sanctuary"
              fill
              priority
              className="object-cover opacity-25"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#4a2522]/80 via-[#4a2522]/90 to-surface" />
          </div>
          <div className="relative z-10 max-w-4xl mx-auto text-center py-8">
            <span className="block font-label-caps text-xs md:text-sm text-[#ffdfba] font-semibold uppercase tracking-widest mb-3">
              Sacred Patronage &amp; Support
            </span>
            <h1 className="font-['EB_Garamond'] text-4xl md:text-6xl lg:text-7xl text-white font-semibold mb-4 leading-tight">
              Nurturing the Spirit,<br />Sustaining the Sanctuary.
            </h1>
            <p className="font-body-md text-base md:text-lg text-white/90 max-w-2xl mx-auto leading-relaxed mb-4">
              Your heartfelt contribution fuels continuous daily Annadanam, preserves rare ancient temple carvings, and supports full scholarships for students at our residential Vedic Gurukul.
            </p>
            <p className="font-body-md text-xs md:text-sm text-white/70 max-w-xl mx-auto leading-relaxed">
              Every donation is handled as a sacred trust, directly dedicated to spiritual seva and community welfare under transparent audits.
            </p>
          </div>
        </section>

        {/* Donation Interface Section */}
        <section className="w-full min-h-screen max-w-7xl mx-auto px-6 md:px-16 py-16 flex flex-col justify-center">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Donation Form */}
            <div className="lg:col-span-7">
              <div className="bg-white p-8 md:p-12 border border-stone-200 rounded-[2.5rem] shadow-sm">
                <div className="mb-8">
                  <h2 className="font-headline-md text-2xl md:text-3xl mb-2 text-on-background font-semibold">
                    Make a Sacred Contribution
                  </h2>
                  <p className="text-on-surface-variant font-body-md text-sm md:text-base leading-relaxed">
                    Select a cause and an amount. You may contribute in memory of family members or in celebration of personal milestones.
                  </p>
                </div>

                {donated ? (
                  <div className="p-8 rounded-2xl bg-stone-50 border border-stone-200 text-center">
                    <span className="material-symbols-outlined text-5xl text-[#7d3c2b] mb-2">volunteer_activism</span>
                    <h3 className="font-headline-sm text-xl text-stone-800 font-semibold mb-2">Blessings &amp; Gratitude</h3>
                    <p className="text-stone-600 mb-2">
                      Thank you, <span className="font-semibold text-stone-900">{name || "Devotee"}</span>, for supporting{" "}
                      <span className="font-semibold text-[#7d3c2b]">{causes.find((c) => c.id === selectedCause)?.label}</span> with ₹{customAmount || selectedAmount}.
                    </p>
                    <p className="text-xs text-stone-500 mb-6">
                      An official digital receipt and confirmation has been dispatched. Sacred prasadam will be arranged accordingly.
                    </p>
                    <button
                      onClick={() => setDonated(false)}
                      className="bg-[#7d3c2b] text-white px-7 py-3 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#4a2522] transition-colors"
                    >
                      Make Another Seva Offering
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit}>
                    {/* Cause Selection */}
                    <div className="mb-8">
                      <label className="block font-label-caps text-xs uppercase tracking-wider font-semibold mb-3 text-stone-700">
                        1. Select Seva Cause
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3">
                        {causes.map((c) => (
                          <button
                            type="button"
                            key={c.id}
                            onClick={() => setSelectedCause(c.id)}
                            className={`p-4 border rounded-2xl text-left transition-colors ${
                              selectedCause === c.id
                                ? "bg-[#7d3c2b] text-white border-[#7d3c2b] shadow-sm"
                                : "border-stone-200 hover:bg-stone-50 text-stone-800"
                            }`}
                          >
                            <span className="font-headline-sm text-sm font-semibold block mb-0.5">{c.label}</span>
                            <span className={`text-[11px] leading-relaxed block ${selectedCause === c.id ? "text-white/80" : "text-stone-500"}`}>
                              {c.desc}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Amount Selection */}
                    <div className="mb-8">
                      <label className="block font-label-caps text-xs uppercase tracking-wider font-semibold mb-3 text-stone-700">
                        2. Select Offering Amount (INR)
                      </label>
                      <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                        {amounts.map((amt) => (
                          <button
                            type="button"
                            key={amt}
                            onClick={() => {
                              setSelectedAmount(amt);
                              setCustomAmount("");
                            }}
                            className={`py-3 px-2 border rounded-xl text-center font-body-md text-base transition-colors ${
                              selectedAmount === amt && !customAmount
                                ? "bg-[#f0e4d8] border-[#7d3c2b] text-[#7d3c2b] font-bold ring-1 ring-[#7d3c2b]"
                                : "border-stone-200 hover:bg-stone-50 text-stone-800"
                            }`}
                          >
                            ₹{amt}
                          </button>
                        ))}
                        <div className="col-span-3 md:col-span-1">
                          <input
                            type="number"
                            min="1"
                            value={customAmount}
                            onChange={(e) => {
                              setCustomAmount(e.target.value);
                              setSelectedAmount("");
                            }}
                            className="w-full py-3 px-3 border border-stone-200 rounded-xl bg-stone-50 focus:outline-none focus:border-[#7d3c2b] font-body-md text-sm transition-colors placeholder:text-stone-400"
                            placeholder="Custom"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Personal Details */}
                    <div className="mb-8 space-y-4">
                      <label className="block font-label-caps text-xs uppercase tracking-wider font-semibold text-stone-700">
                        3. Devotee Information
                      </label>
                      <div>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full py-3 px-4 border border-stone-200 rounded-xl bg-stone-50 focus:outline-none focus:border-[#7d3c2b] font-body-md text-sm transition-colors"
                          placeholder="Devotee / Family Name"
                        />
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full py-3 px-4 border border-stone-200 rounded-xl bg-stone-50 focus:outline-none focus:border-[#7d3c2b] font-body-md text-sm transition-colors"
                            placeholder="devotee@example.com"
                          />
                        </div>
                        <div>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full py-3 px-4 border border-stone-200 rounded-xl bg-stone-50 focus:outline-none focus:border-[#7d3c2b] font-body-md text-sm transition-colors"
                            placeholder="+91 Phone (for SMS updates)"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      className="w-full bg-[#7d3c2b] text-white py-4 font-label-caps text-xs md:text-sm uppercase tracking-widest font-semibold rounded-xl hover:bg-[#4a2522] transition-colors flex items-center justify-center gap-2 shadow"
                    >
                      <span>Proceed with Contribution of ₹{customAmount || selectedAmount}</span>
                      <span className="material-symbols-outlined text-sm">arrow_forward</span>
                    </button>
                  </form>
                )}
              </div>
            </div>

            {/* Impact & Transparency Sidebar */}
            <div className="lg:col-span-5 space-y-8 flex flex-col justify-center">
              <div>
                <h3 className="font-headline-sm text-xl mb-4 border-b border-stone-200 pb-3 text-on-background font-semibold">
                  Where Your Contribution Goes
                </h3>
                <p className="font-body-md text-xs text-stone-500 mb-6 leading-relaxed">
                  Every rupee received is managed under our registered charitable sanctuary trust, ensuring that non-profit spiritual and humanitarian goals are fulfilled faithfully.
                </p>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="bg-stone-100 p-3 rounded-2xl flex-shrink-0 text-[#7d3c2b]">
                      <span className="material-symbols-outlined text-2xl">school</span>
                    </div>
                    <div>
                      <h4 className="font-label-caps text-xs uppercase tracking-wider font-semibold mb-1 text-stone-800">
                        Vedic Gurukul Fund
                      </h4>
                      <p className="text-on-surface-variant font-body-md text-xs leading-relaxed">
                        Funds residential study, Sanskrit palm-leaf manuscript preservation, and lodging for scholars.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-stone-100 p-3 rounded-2xl flex-shrink-0 text-[#7d3c2b]">
                      <span className="material-symbols-outlined text-2xl">restaurant</span>
                    </div>
                    <div>
                      <h4 className="font-label-caps text-xs uppercase tracking-wider font-semibold mb-1 text-stone-800">
                        Maha Annadanam Kitchen
                      </h4>
                      <p className="text-on-surface-variant font-body-md text-xs leading-relaxed">
                        Supports pure ingredients, clean fuel, and fresh vegetables for free daily lunch distributions to pilgrims.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="bg-stone-100 p-3 rounded-2xl flex-shrink-0 text-[#7d3c2b]">
                      <span className="material-symbols-outlined text-2xl">architecture</span>
                    </div>
                    <div>
                      <h4 className="font-label-caps text-xs uppercase tracking-wider font-semibold mb-1 text-stone-800">
                        Heritage Masonry Care
                      </h4>
                      <p className="text-on-surface-variant font-body-md text-xs leading-relaxed">
                        Provides specialized natural lime mortar restoration for centuries-old granite gopurams.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-stone-50 p-6 md:p-8 rounded-[2rem] border border-stone-200/60">
                <div className="flex items-center gap-3 mb-3 text-[#7d3c2b]">
                  <span className="material-symbols-outlined text-2xl">verified_user</span>
                  <h4 className="font-headline-sm text-lg text-on-background font-semibold">
                    Devotional Trust &amp; Transparency
                  </h4>
                </div>
                <p className="font-body-md text-xs text-on-surface-variant leading-relaxed mb-4">
                  Financial statements and seva expense audits are reviewed annually and made accessible to contributing devotees upon inquiry.
                </p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 font-label-caps text-xs font-semibold text-[#7d3c2b] uppercase tracking-wider hover:underline"
                >
                  Inquire with Trust Administration
                  <span className="material-symbols-outlined text-sm">arrow_outward</span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
