"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

interface SubItem {
  label: string;
  href: string;
}

interface NavSection {
  label: string;
  href: string;
  items: SubItem[];
}

const navSections: NavSection[] = [
  {
    label: "About",
    href: "/about",
    items: [
      { label: "About Temple", href: "/about#about-temple" },
      { label: "Temple History", href: "/about#temple-history" },
      { label: "Architecture", href: "/about#architecture" },
      { label: "About Trust", href: "/about#about-trust" },
    ],
  },
  {
    label: "Darshan",
    href: "/darshan",
    items: [
      { label: "Temple Timings", href: "/darshan#timings" },
      { label: "Special Darshan", href: "/darshan#special" },
    ],
  },
  {
    label: "Gallery",
    href: "/gallery",
    items: [
      { label: "Sacred Photos", href: "/gallery#unique-photos" },
      { label: "Heritage Chronicle", href: "/gallery#past-present" },
    ],
  },
  {
    label: "Services",
    href: "/services",
    items: [
      { label: "Annadanam Seva", href: "/services#annadanam" },
      { label: "Healthcare Seva", href: "/services#medical" },
      { label: "Vedic Gurukul", href: "/services#vidyalaya" },
    ],
  },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const isLinkActive = (path: string) => pathname === path;

  return (
    <nav className="fixed top-0 left-0 w-full z-[100] bg-gradient-to-r from-[#4a2522] via-[#7d3c2b] to-[#4a2522] border-b border-white/20 shadow-xl backdrop-blur-md">
      <div className="flex justify-between items-center px-6 md:px-16 py-5">
        <Link
          href="/"
          onClick={() => setIsMobileOpen(false)}
          className="font-headline-md text-xl md:text-2xl text-[#ffdfba] hover:text-white transition-colors duration-150 uppercase tracking-widest flex items-center gap-2"
        >
          <span className="material-symbols-outlined text-3xl">temple_hindu</span>
          Temple Sanctuary
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-label-caps text-base uppercase tracking-wider">
          <Link
            href="/"
            className={`py-2 transition-colors duration-150 ${
              isLinkActive("/")
                ? "text-[#ffdfba] font-bold"
                : "text-white/80 hover:text-[#ffdfba]"
            }`}
          >
            Home
          </Link>

          {navSections.map((section) => (
            <div key={section.label} className="relative group py-2">
              <Link
                href={section.href}
                className={`transition-colors duration-150 flex items-center cursor-pointer ${
                  isLinkActive(section.href)
                    ? "text-[#ffdfba] font-bold"
                    : "text-white/80 hover:text-[#ffdfba]"
                }`}
              >
                {section.label}
              </Link>

              {/* Single dropdown card with clean item spacing */}
              <div className="absolute top-full left-0 mt-2 w-72 bg-white border border-stone-200 shadow-2xl rounded-2xl p-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-150 flex flex-col gap-2.5 z-[110]">
                {section.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-stone-800 hover:text-[#8b0000] hover:underline underline-offset-4 decoration-2 decoration-[#8b0000] text-sm uppercase tracking-wider py-1.5 transition-colors duration-150 font-medium"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}

          <Link
            href="/events"
            className={`py-2 transition-colors duration-150 ${
              isLinkActive("/events")
                ? "text-[#ffdfba] font-bold"
                : "text-white/80 hover:text-[#ffdfba]"
            }`}
          >
            Festivals
          </Link>

          <Link
            href="/contact"
            className={`py-2 transition-colors duration-150 ${
              isLinkActive("/contact")
                ? "text-[#ffdfba] font-bold"
                : "text-white/80 hover:text-[#ffdfba]"
            }`}
          >
            Contact
          </Link>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/donate"
            className="hidden md:inline-flex items-center justify-center bg-[#ffdfba] text-[#4a2522] font-label-caps text-xs uppercase tracking-wider px-6 py-2.5 rounded-full shadow hover:bg-white transition-all font-bold"
          >
            Donate
          </Link>
          <button
            aria-label="Menu"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="md:hidden text-[#ffdfba] hover:text-white transition-colors duration-300"
          >
            <span className="material-symbols-outlined text-3xl">
              {isMobileOpen ? "close" : "menu"}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      {isMobileOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[#3a1d1b] shadow-2xl border-t border-white/10 flex flex-col py-4 max-h-[80vh] overflow-y-auto">
          <Link
            href="/"
            onClick={() => setIsMobileOpen(false)}
            className="text-white/80 hover:text-[#ffdfba] pl-4 py-2 text-base uppercase tracking-wider block font-label-caps"
          >
            Home
          </Link>

          {navSections.map((section) => (
            <div key={section.label} className="py-2 border-t border-white/5">
              <span className="text-[#ffdfba]/50 text-xs px-4 font-label-caps uppercase tracking-widest mb-1 block">
                {section.label}
              </span>
              <Link
                href={section.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-white/80 hover:text-[#ffdfba] pl-6 py-1.5 text-sm uppercase tracking-wider block font-label-caps"
              >
                Overview
              </Link>
              {section.items.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="text-white/70 hover:text-[#ffdfba] pl-6 py-1.5 text-sm uppercase tracking-wider block font-label-caps transition-colors duration-150"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          ))}

          <Link
            href="/events"
            onClick={() => setIsMobileOpen(false)}
            className="text-white/80 hover:text-[#ffdfba] pl-4 py-2 text-base uppercase tracking-wider block font-label-caps border-t border-white/5"
          >
            Festivals & Events
          </Link>

          <Link
            href="/contact"
            onClick={() => setIsMobileOpen(false)}
            className="text-white/80 hover:text-[#ffdfba] pl-4 py-2 text-base uppercase tracking-wider block font-label-caps border-t border-white/5"
          >
            Contact
          </Link>

          <div className="p-4 mt-2 border-t border-white/10 flex justify-center">
            <Link
              href="/donate"
              onClick={() => setIsMobileOpen(false)}
              className="inline-flex w-full items-center justify-center bg-[#ffdfba] text-[#4a2522] font-label-caps text-xs uppercase tracking-wider py-3 rounded-full shadow font-bold"
            >
              Support Us
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
