import { useState } from 'react';
import {
  Stethoscope,
  Activity,
  HeartPulse,
  ShieldAlert,
  Thermometer,
  ShieldCheck,
  Sparkles,
  Layers,
  Sparkle,
  ArrowRight,
  CheckCircle2,
  PhoneCall,
  CalendarCheck
} from 'lucide-react';
import { CLINIC_SERVICES } from '../data/clinicData';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onSelectServiceForBooking: (serviceName: string) => void;
}

export function ServicesSection({ onSelectServiceForBooking }: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Stethoscope':
        return <Stethoscope className="w-5 h-5" />;
      case 'Activity':
        return <Activity className="w-5 h-5" />;
      case 'HeartPulse':
        return <HeartPulse className="w-5 h-5" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-5 h-5" />;
      case 'Thermometer':
        return <Thermometer className="w-5 h-5" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-5 h-5" />;
      case 'Sparkles':
        return <Sparkles className="w-5 h-5" />;
      case 'Layers':
        return <Layers className="w-5 h-5" />;
      case 'Sparkle':
        return <Sparkle className="w-5 h-5" />;
      default:
        return <Stethoscope className="w-5 h-5" />;
    }
  };

  const categories = [
    { id: 'all', label: 'All Services (9)' },
    { id: 'general', label: 'General Medicine & Illness' },
    { id: 'chronic', label: 'Hypertension & Diabetes' },
    { id: 'specialized', label: 'Skin & Trichology' },
    { id: 'cosmetic', label: 'Cosmetology' },
  ];

  const filteredServices = CLINIC_SERVICES.filter((s) => {
    if (activeCategory === 'all') return true;
    return s.category === activeCategory;
  });

  return (
    <section id="services" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-10">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              Clinical Offerings
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            Medical Care & Consultation
          </h2>
          <p className="text-base text-[#55635B] max-w-2xl mx-auto font-normal">
            Comprehensive primary consultations, medical management support, and specialized cosmetology guidance by Dr. Pranesh Patil.
          </p>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#1A3021] text-white shadow-xs'
                  : 'bg-white text-[#55635B] border border-[#E5E0D8] hover:bg-[#F5F5F0] hover:text-[#1A3021]'
              }`}
              id={`filter-service-${cat.id}`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 9 Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white p-7 rounded-3xl border border-[#E5E0D8] shadow-2xs hover:shadow-md hover:border-[#7A8C7A]/50 transition-all duration-300 flex flex-col justify-between group text-left relative overflow-hidden"
              id={`service-card-${service.id}`}
            >
              {/* Top ambient accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#FAF9F6] rounded-bl-full -z-0 pointer-events-none group-hover:scale-110 transition-transform duration-300" />

              <div className="relative z-10">
                {/* Icon badge */}
                <div className="w-12 h-12 rounded-2xl bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center mb-5 group-hover:bg-[#1A3021] group-hover:text-white transition-colors duration-300 border border-[#7A8C7A]/20">
                  {getIcon(service.iconName)}
                </div>

                {/* Service Title */}
                <h3 className="text-xl font-serif font-bold text-[#1A3021] mb-2.5">
                  {service.title}
                </h3>

                {/* Verified exact description */}
                <p className="text-sm text-[#55635B] leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* Service Action Link */}
              <div className="pt-4 border-t border-[#E5E0D8] flex items-center justify-between relative z-10">
                <button
                  onClick={() => onSelectServiceForBooking(service.title)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1A3021] hover:text-[#7A8C7A] group/btn cursor-pointer"
                >
                  <CalendarCheck className="w-3.5 h-3.5 text-[#C5A572]" />
                  <span>Book Consultation</span>
                  <ArrowRight className="w-3 h-3 group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <span className="text-[10px] text-[#7A8C7A] uppercase tracking-wider font-bold">
                  Dr. Patil
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Consultation note card below services */}
        <div className="mt-12 bg-white border border-[#E5E0D8] rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xs">
          <div className="space-y-1 text-center md:text-left">
            <h4 className="text-base sm:text-lg font-serif font-bold text-[#1A3021]">
              Need guidance on which consultation is appropriate for your condition?
            </h4>
            <p className="text-xs sm:text-sm text-[#55635B]">
              You can call the clinic directly to speak with Dr. Pranesh Patil during consultation hours.
            </p>
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="tel:8591573997"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3021] hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
            >
              <PhoneCall className="w-3.5 h-3.5 text-[#C5A572]" />
              <span>Call 8591573997</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
