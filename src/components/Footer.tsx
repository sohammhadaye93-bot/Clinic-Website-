import { Phone, MapPin, ShieldCheck, ArrowUp, Calendar, Heart } from 'lucide-react';
import { CLINIC_INFO, DOCTOR_PROFILE } from '../data/clinicData';

interface FooterProps {
  onOpenBooking: () => void;
}

export function Footer({ onOpenBooking }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Doctor', href: '#doctor' },
    { name: 'Services', href: '#services' },
    { name: 'Clinic Space', href: '#clinic-experience' },
    { name: 'Hours', href: '#hours' },
    { name: 'Location', href: '#location' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <footer className="bg-[#1A3021] text-[#E5ECE8] pt-16 pb-28 md:pb-16 border-t border-[#2A4533] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-[#2A4533]">
          {/* Col 1: Brand & Description (5 cols) */}
          <div className="lg:col-span-5 space-y-5 text-left">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-[#C5A572] border border-[#C5A572]/40">
                <svg className="w-5 h-5 text-[#C5A572]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 4c4 4 4 12 0 16M4 12c4-4 12-4 16 0" />
                </svg>
              </div>
              <div>
                <span className="font-serif text-2xl font-bold tracking-tight text-white block">
                  THE SHREE CLINIC
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#A3BEAF] font-bold block">
                  Dockyard Road • Mumbai
                </span>
              </div>
            </div>

            <p className="text-sm text-[#CBDCD2] max-w-sm leading-relaxed font-normal">
              Personalized healthcare and professional medical consultation in Dockyard Road, Mumbai.
            </p>

            <div className="space-y-1.5 text-xs text-[#A3BEAF] pt-2">
              <p>
                <strong className="text-white">Primary Doctor: </strong>
                {DOCTOR_PROFILE.name} ({DOCTOR_PROFILE.qualifications})
              </p>
              <p>
                <strong className="text-white">Specializations: </strong>
                {DOCTOR_PROFILE.titles.join(', ')}
              </p>
              <p>
                <strong className="text-white">Registration: </strong>
                {DOCTOR_PROFILE.registration}
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links (3 cols) */}
          <div className="lg:col-span-3 space-y-4 text-left">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-sm text-[#CBDCD2]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="hover:text-[#C5A572] transition-colors flex items-center gap-1.5"
                  >
                    <span className="text-[#C5A572]">•</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Contact & Address (4 cols) */}
          <div className="lg:col-span-4 space-y-4 text-left">
            <h4 className="font-serif text-lg font-bold text-white tracking-wide">
              Clinic Contact & Location
            </h4>

            <div className="space-y-3 text-sm text-[#CBDCD2]">
              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#A3BEAF] font-bold block">
                  Contact
                </span>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="text-base font-bold text-white hover:text-[#C5A572] transition-colors inline-block mt-0.5"
                >
                  {CLINIC_INFO.phone}
                </a>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-wider text-[#A3BEAF] font-bold block">
                  Address
                </span>
                <p className="text-xs text-[#CBDCD2] leading-relaxed mt-0.5">
                  D&apos;Lima Street, Near Dockyard Station,
                  <br />
                  Dockyard Road, Mumbai - 400010
                </p>
              </div>

              <div className="pt-2">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-3 px-4 rounded-full bg-white/10 hover:bg-white/15 text-white border border-[#C5A572]/40 text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5 text-[#C5A572]" />
                  <span>Book Consultation with Dr. Patil</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar: Copyright, Disclaimer & Back to Top */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-[#A3BEAF]">
          <div className="space-y-2 text-center md:text-left">
            <p className="font-medium text-white">
              © 2026 The Shree Clinic. All rights reserved.
            </p>
            {/* Required Disclaimer */}
            <p className="text-[11px] text-[#A3BEAF] max-w-2xl leading-normal">
              Information on this website is for general informational purposes and does not replace professional medical advice.
            </p>
          </div>

          <button
            onClick={scrollToTop}
            className="p-3 rounded-full bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-all shadow-xs cursor-pointer"
            aria-label="Scroll back to top"
            id="footer-back-to-top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
