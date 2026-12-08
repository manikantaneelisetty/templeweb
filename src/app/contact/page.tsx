"use client";
import { useState } from "react";
import Footer from "@/components/layout/Footer";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      <main className="w-full bg-surface min-h-screen pt-24">
        {/* Contact Section - Full Viewport Width & Height */}
        <section className="w-full min-h-screen relative flex items-center justify-center bg-surface py-20 px-6 md:px-16">
          <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
            {/* Left Column: Details & Extra Context */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center">
              <span className="font-label-caps text-xs md:text-sm tracking-[0.25em] uppercase text-[#7d3c2b] font-semibold mb-2">
                Pilgrim Assistance &amp; Administration
              </span>
              <h1 className="font-display-lg text-5xl md:text-6xl lg:text-7xl leading-tight mb-4 text-on-background drop-shadow-sm">
                Contact <span className="text-[#7d3c2b] italic font-['EB_Garamond']">Us</span>
              </h1>
              <p className="font-body-md text-base md:text-lg text-on-surface-variant leading-relaxed mb-4">
                We welcome your inquiries regarding special puja sponsorships, accommodation assistance for traveling pilgrims, and volunteer enrollment.
              </p>
              <p className="font-body-md text-sm text-stone-600 leading-relaxed mb-8">
                Our reception office is situated directly adjacent to the temple&apos;s eastern Rajagopuram and operates from 6:00 AM to 9:00 PM daily.
              </p>

              <div className="flex flex-col gap-6 mb-8">
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-3xl text-[#7d3c2b]">location_on</span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-lg text-on-background font-semibold">Sanctuary Address</h2>
                    <p className="text-on-surface-variant text-sm">123 Sacred Path, Banjara Hills, Hyderabad, Telangana 500034</p>
                    <p className="text-xs text-stone-500 mt-0.5">Complimentary parking available for four-wheelers and buses.</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-3xl text-[#7d3c2b]">phone</span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-lg text-on-background font-semibold">Devotee Helpline</h2>
                    <p className="text-on-surface-variant text-sm">+91 98765 43210 / +91 40 2345 6789</p>
                    <p className="text-xs text-stone-500 mt-0.5">Assistance available in Telugu, Hindi, English, and Tamil.</p>
                  </div>
                </div>

                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-2xl bg-stone-100 flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-3xl text-[#7d3c2b]">mail</span>
                  </div>
                  <div>
                    <h2 className="font-headline-sm text-lg text-on-background font-semibold">Official Email</h2>
                    <p className="text-on-surface-variant text-sm">info@templesanctuary.org</p>
                    <p className="text-xs text-stone-500 mt-0.5">Responses typically dispatched within one business day.</p>
                  </div>
                </div>
              </div>

              <div className="p-5 rounded-2xl bg-[#faf8f5] border border-stone-200">
                <h3 className="font-headline-sm text-sm font-semibold text-[#7d3c2b] mb-1">Office Hours</h3>
                <p className="text-xs text-stone-600 leading-relaxed">
                  Morning: 6:00 AM – 1:00 PM | Evening: 3:30 PM – 9:00 PM (All 7 Days)
                </p>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="w-full lg:w-1/2 relative">
              <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-xl border border-stone-200/60">
                <h2 className="font-headline-lg text-2xl md:text-3xl text-on-background mb-2 font-semibold">
                  Send a Message
                </h2>
                <p className="text-xs text-stone-500 mb-6">
                  Please specify your preferred date and requirements if inquiring about wedding, anniversary, or private homam rituals.
                </p>

                {submitted ? (
                  <div className="p-8 rounded-2xl bg-stone-50 border border-stone-200 text-center">
                    <span className="material-symbols-outlined text-5xl text-[#7d3c2b] mb-2">check_circle</span>
                    <h3 className="font-headline-sm text-xl text-stone-800 font-semibold mb-2">Message Received</h3>
                    <p className="text-sm text-stone-600 mb-4">
                      Thank you for reaching out to Temple Sanctuary. Our seva coordinator will get in touch with you shortly.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="bg-[#7d3c2b] text-white px-6 py-2 rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-[#4a2522] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-name" className="font-label-caps uppercase tracking-wider text-xs font-semibold text-stone-600">
                        Devotee Full Name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:border-[#7d3c2b] focus:ring-1 focus:ring-[#7d3c2b] transition-colors"
                        placeholder="e.g. Ramesh Sharma"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-email" className="font-label-caps uppercase tracking-wider text-xs font-semibold text-stone-600">
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:border-[#7d3c2b] focus:ring-1 focus:ring-[#7d3c2b] transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label htmlFor="contact-message" className="font-label-caps uppercase tracking-wider text-xs font-semibold text-stone-600">
                        Ritual or Inquiry Details
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        required
                        className="w-full bg-stone-50 border border-stone-200 rounded-xl px-4 py-3 text-stone-800 focus:outline-none focus:border-[#7d3c2b] focus:ring-1 focus:ring-[#7d3c2b] transition-colors"
                        placeholder="How can our priests and administration assist your family?"
                      />
                    </div>

                    <button
                      type="submit"
                      className="mt-2 w-full bg-[#7d3c2b] text-white py-3.5 rounded-xl font-label-caps uppercase tracking-wider text-sm font-semibold shadow hover:bg-[#4a2522] transition-colors duration-300"
                    >
                      Submit Inquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}