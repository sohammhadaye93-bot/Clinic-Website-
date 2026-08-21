import { useState, useEffect } from 'react';
import { Phone, Calendar, Clock, Menu, X, MapPin } from 'lucide-react';
import { CLINIC_INFO, getClinicStatus } from '../data/clinicData';

interface NavbarProps {
  onOpenBooking: (serviceName?: string) => void;
}

export function Navbar({ onOpenBooking }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clinicStatus, setClinicStatus] = useState(getClinicStatus());

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    // Update status every minute
    const interval = setInterval(() => {
      setClinicStatus(getClinicStatus());
    }, 60000);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(interval);
    };
  }, []);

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

  const handleNavClick = (href: string) => {
    setMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/90 backdrop-blur-md shadow-xs border-b border-[#E5E0D8]'
          : 'bg-[#FAF9F6]/85 backdrop-blur-sm border-b border-[#E5E0D8]/60'
      }`}
    >
      {/* Top micro-bar for clinic hours & location note */}
      <div className="bg-[#1A3021] text-[#E8EFEA] text-xs py-1.5 px-4 hidden sm:block border-b border-[#2A4533]">
        <div className="max-w-7xl mx-auto flex justify-between items-center tracking-wide">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-2 font-medium">
              <span className={`inline-block w-2 h-2 rounded-full ${clinicStatus.isOpen ? 'bg-[#4ADE80] animate-pulse' : 'bg-[#E5A93C]'}`}></span>
              {clinicStatus.statusText} • <span className="text-[#A5BDB0]">{clinicStatus.nextSessionText}</span>
            </span>
            <span className="text-[#45634E]">|</span>
            <span className="flex items-center gap-1.5 text-[#CFDDD5]">
              <MapPin className="w-3 h-3 text-[#C5A572]" />
              Near Dockyard Station, Mumbai
            </span>
          </div>
          <div className="flex items-center gap-4">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              id="topbar-phone-link"
            >
              <Phone className="w-3 h-3 text-[#C5A572]" />
              <span>Call: 8591573997</span>
            </a>
            <span className="text-[#45634E]">|</span>
            <span className="text-[#C5A572] font-semibold tracking-wider text-[11px]">Est. 2021</span>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#home');
            }}
            className="flex items-center gap-3 group text-left"
            id="brand-logo"
          >
            <div className="w-10 h-10 rounded-full bg-[#1A3021] flex items-center justify-center text-[#FAF9F6] shadow-xs group-hover:opacity-90 transition-opacity border border-[#C5A572]/30">
              {/* Emblem icon */}
              <svg className="w-5 h-5 text-[#C5A572]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m-8-8h16M12 4c4 4 4 12 0 16M4 12c4-4 12-4 16 0" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#1A3021] leading-none">
                THE SHREE CLINIC
              </span>
              <span className="text-[9px] uppercase tracking-[0.2em] font-semibold text-[#7A8C7A] mt-1">
                Healthcare Built Around You
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8 text-sm font-medium text-[#1A3021]" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="hover:text-[#7A8C7A] transition-colors py-1 relative after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1.5px] after:bg-[#7A8C7A] hover:after:w-full after:transition-all"
                id={`nav-link-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Header Action Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold text-[#1A3021] bg-white border border-[#E5E0D8] hover:bg-[#F5F5F0] transition-all shadow-2xs"
              id="header-call-btn"
            >
              <Phone className="w-3.5 h-3.5 text-[#7A8C7A]" />
              <span>8591573997</span>
            </a>

            <button
              onClick={() => onOpenBooking()}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#1A3021] hover:opacity-90 transition-opacity shadow-xs active:scale-98 cursor-pointer"
              id="header-book-btn"
            >
              <Calendar className="w-3.5 h-3.5 text-[#C5A572]" />
              <span>Book Appointment</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 sm:hidden">
            <button
              onClick={() => onOpenBooking()}
              className="px-3.5 py-1.5 rounded-full text-xs font-bold text-white bg-[#1A3021]"
              id="mobile-quick-book-btn"
            >
              Book
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-full text-[#1A3021] hover:bg-[#E5E0D8]/40 transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
              id="mobile-menu-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="sm:hidden bg-[#FAF9F6] border-b border-[#E5E0D8] px-5 pt-3 pb-6 space-y-3 shadow-xl animate-in slide-in-from-top-2 duration-200">
          {/* Status badge in mobile menu */}
          <div className="py-2.5 px-3.5 bg-white rounded-2xl border border-[#E5E0D8] text-xs text-[#1A3021] flex items-center justify-between">
            <span className="flex items-center gap-2 font-medium">
              <span className={`w-2 h-2 rounded-full ${clinicStatus.isOpen ? 'bg-[#16A34A]' : 'bg-[#D97706]'}`}></span>
              {clinicStatus.statusText}
            </span>
            <span className="text-[11px] text-[#7A8C7A] font-semibold">{clinicStatus.nextSessionText}</span>
          </div>

          <div className="grid grid-cols-2 gap-1 py-2 border-b border-[#E5E0D8]">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-3 py-2.5 rounded-xl text-sm font-medium text-[#1A3021] hover:bg-[#F5F5F0] hover:text-[#7A8C7A] transition-colors"
                id={`mobile-nav-${link.name.toLowerCase()}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-2 space-y-2">
            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-semibold text-[#1A3021] bg-white border border-[#E5E0D8]"
              id="mobile-menu-call"
            >
              <Phone className="w-4 h-4 text-[#7A8C7A]" />
              Call Dr. Pranesh Patil (8591573997)
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-[#1A3021]"
              id="mobile-menu-appointment"
            >
              <Calendar className="w-4 h-4 text-[#C5A572]" />
              Book an Appointment
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
