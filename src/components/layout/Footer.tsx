import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full px-6 md:px-16 py-16 flex flex-col md:flex-row justify-between items-start gap-10 bg-surface-container-lowest border-t border-surface-variant">
      <div className="flex flex-col gap-3">
        <span className="font-headline-sm text-base text-on-background font-semibold">
          Temple Sanctuary
        </span>
        <p className="font-body-md text-sm text-on-surface-variant max-w-xs leading-relaxed">
          123 Sacred Path, Banjara Hills<br />
          Hyderabad, Telangana 500034<br />
          info@templesanctuary.org
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-8 sm:gap-16">
        <nav className="flex flex-col gap-3 font-label-caps text-sm uppercase tracking-wider">
          <Link href="/about" className="text-on-surface-variant hover:text-on-background transition-colors">
            About Us
          </Link>
          <Link href="/darshan" className="text-on-surface-variant hover:text-on-background transition-colors">
            Darshan Timings
          </Link>
          <Link href="/events" className="text-on-surface-variant hover:text-on-background transition-colors">
            Festivals
          </Link>
        </nav>
        <nav className="flex flex-col gap-3 font-label-caps text-sm uppercase tracking-wider">
          <Link href="/services" className="text-on-surface-variant hover:text-on-background transition-colors">
            Sacred Seva
          </Link>
          <Link href="/donate" className="text-on-surface-variant hover:text-on-background transition-colors">
            Support Sanctuary
          </Link>
          <Link href="/contact" className="text-on-surface-variant hover:text-on-background transition-colors">
            Contact
          </Link>
        </nav>
      </div>

      <p className="font-body-md text-sm text-on-surface-variant">
        © 2026 Temple Sanctuary. All Rights Reserved.
      </p>
    </footer>
  );
}
