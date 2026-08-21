import { Calendar, Phone, ShieldCheck, MapPin, Award, CheckCircle2, Stethoscope, UserCheck } from 'lucide-react';
import { CLINIC_INFO, DOCTOR_PROFILE } from '../data/clinicData';

interface HeroProps {
  onOpenBooking: () => void;
}

export function Hero({ onOpenBooking }: HeroProps) {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden bg-[#FAF9F6] border-b border-[#E5E0D8]"
    >
      {/* Decorative background subtle ambient elements */}
      <div className="absolute top-0 right-0 -mr-24 -mt-24 w-96 h-96 rounded-full bg-[#EBF0EB]/70 blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 rounded-full bg-[#F5F0E8]/50 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Headlines & CTAs */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Minimalist established eyebrow with thin accent line */}
            <div className="flex items-center gap-2.5">
              <span className="h-[1.5px] w-8 bg-[#7A8C7A]"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
                The Shree Clinic • Est. 2021 • Mumbai
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold text-[#1A3021] leading-[1.1] tracking-tight">
              Personalized <br className="hidden sm:inline" />
              Healthcare. <br />
              <span className="italic font-light text-[#1A3021]">Trusted Expertise.</span>
            </h1>

            {/* Supporting copy */}
            <p className="text-base sm:text-lg text-[#55635B] max-w-xl font-normal leading-relaxed">
              Compassionate medical care focused on your health, comfort and long-term wellbeing in the heart of Dockyard Road.
            </p>

            {/* Quick feature checklist */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-[#333E37]">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0" />
                <span>One-on-one doctor consultation</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0" />
                <span>General medicine & cosmetology care</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0" />
                <span>Dedicated, peaceful waiting lounge</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0" />
                <span>Near Dockyard Station, Mumbai</span>
              </div>
            </div>

            {/* CTA Group */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center justify-center gap-3 px-8 sm:px-10 py-4 rounded-full text-sm font-bold uppercase tracking-wider text-white bg-[#1A3021] hover:opacity-95 transition-all shadow-md hover:shadow-xl active:scale-98 cursor-pointer"
                id="hero-book-appointment-btn"
              >
                <Calendar className="w-4 h-4 text-[#C5A572]" />
                <span>Book Appointment</span>
              </button>

              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full text-sm font-bold text-[#1A3021] bg-white border border-[#E5E0D8] hover:bg-[#F5F5F0] transition-all shadow-2xs"
                id="hero-call-btn"
              >
                <Phone className="w-4 h-4 text-[#7A8C7A]" />
                <span>Call {CLINIC_INFO.phone}</span>
              </a>
            </div>

            {/* Doctor quick badge info */}
            <div className="pt-4 border-t border-[#E5E0D8] flex flex-wrap items-center gap-y-2 gap-x-6 text-xs text-[#55635B]">
              <div className="flex items-center gap-1.5">
                <UserCheck className="w-4 h-4 text-[#7A8C7A]" />
                <span className="font-semibold text-[#1A3021]">Dr. Pranesh Patil</span>
                <span>(MD-General Medicine)</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Award className="w-4 h-4 text-[#C5A572]" />
                <span>4+ Years Clinical Experience</span>
              </div>
              <div className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#7A8C7A]" />
                <span>MCIM Reg: 82225</span>
              </div>
            </div>
          </div>

          {/* Right Column: Visual consultation image + floating card */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none flex justify-center">
              {/* Main Image container with clean rounded luxury frame */}
              <div className="w-[360px] sm:w-[420px] h-[460px] sm:h-[500px] rounded-[48px] sm:rounded-[56px] overflow-hidden shadow-2xl relative border-4 border-white bg-white">
                <img
                  src={DOCTOR_PROFILE.image || "IMG_20260821_182912.jpg"}
                  alt="Dr. Pranesh Patil - The Shree Clinic Dockyard Road Mumbai"
                  className="w-full h-full object-cover object-top"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (!target.src.includes('unsplash')) {
                      target.src = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop";
                    }
                  }}
                  referrerPolicy="no-referrer"
                  loading="eager"
                />

                {/* Gentle image gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1A3021]/80 via-transparent to-transparent pointer-events-none" />

                {/* Bottom doctor credential overlay card */}
                <div className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md rounded-2xl p-5 shadow-xl border border-white text-left">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-[#1A3021] font-bold font-serif text-lg leading-tight">Dr. Pranesh Patil</p>
                      <p className="text-[10px] uppercase tracking-wider font-bold text-[#7A8C7A] mt-0.5">Consultant Physician & Cosmetologist</p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-[#E5E0D8] flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-[#55635B]">MD-General Medicine (Ay)</span>
                    <span className="font-bold text-[#1A3021] bg-[#F5F5F0] px-2.5 py-0.5 rounded-full">4+ Yrs Exp.</span>
                  </div>
                </div>
              </div>

              {/* Floating quality care badge */}
              <div className="absolute -top-3 -left-2 sm:-left-6 bg-white p-3.5 sm:p-4 rounded-2xl shadow-xl border border-[#E5E0D8] -rotate-2 hidden sm:block">
                <div className="flex items-center gap-3 text-left">
                  <div className="w-9 h-9 rounded-full bg-[#7A8C7A] flex items-center justify-center text-white shrink-0">
                    <Stethoscope className="w-4 h-4 text-white" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold text-[#1A3021]">Quality Care</p>
                    <p className="text-[9px] text-[#7A8C7A] font-semibold uppercase tracking-wider">Dockyard Road</p>
                  </div>
                </div>
              </div>

              {/* Fee banner badge */}
              <div className="absolute -bottom-3 -right-2 sm:-right-4 bg-[#1A3021] text-white p-3.5 rounded-2xl shadow-xl border border-[#C5A572]/40 text-left">
                <div className="text-[10px] uppercase font-semibold text-[#C5A572] tracking-wider">
                  Consultation Fee
                </div>
                <div className="text-base font-bold font-serif text-white">
                  ₹300 – ₹500
                </div>
                <div className="text-[9px] text-[#A5BDB0]">
                  Dockyard Road, Mumbai
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
