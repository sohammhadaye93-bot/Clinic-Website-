import { Coffee, ShieldCheck, Sparkles, HeartHandshake, Eye, Clock } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function ClinicExperience() {
  const highlights = [
    {
      title: 'Dedicated Waiting Lounge',
      description: 'A quiet, well-ventilated, and clean waiting area arranged for patient comfort before consultation.',
      icon: Coffee,
    },
    {
      title: 'Hygienic & Clean Environment',
      description: 'Maintained with meticulous daily sanitization and orderly healthcare standards.',
      icon: ShieldCheck,
    },
    {
      title: 'Private Consultation Suite',
      description: 'A discreet and respectful setting for one-on-one medical diagnosis and discussion.',
      icon: Eye,
    },
    {
      title: 'Attentive Patient Flow',
      description: 'Scheduled slots designed to minimize waiting times and provide unhurried doctor attention.',
      icon: Clock,
    },
  ];

  return (
    <section id="clinic-experience" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              Clinic Ambiance
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            A Comfortable Space for Your Care
          </h2>
          <p className="text-base text-[#55635B] max-w-2xl mx-auto font-normal">
            Designed to offer a peaceful, dignified, and hygienic clinic experience for patients visiting in Dockyard Road.
          </p>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* 2-Column Visual & Detail Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Visual Gallery / Tasteful Healthcare Interior Frame */}
          <div className="lg:col-span-6 space-y-4">
            <div className="relative rounded-3xl overflow-hidden shadow-md border-4 border-white bg-white">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=1000&auto=format&fit=crop"
                alt="The Shree Clinic waiting lounge and serene clinic space"
                className="w-full h-80 sm:h-96 object-cover object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#1A3021]/90 backdrop-blur-md p-4 rounded-2xl border border-white/10 text-white flex items-center justify-between">
                <div>
                  <p className="font-semibold text-sm">Dedicated Waiting Lounge</p>
                  <p className="text-xs text-[#CBDCD2]">Clean, calm & comfortable seating</p>
                </div>
                <span className="text-[10px] font-bold text-[#C5A572] uppercase tracking-wider bg-white/10 px-3 py-1 rounded-full border border-white/10">
                  Dockyard Road
                </span>
              </div>
            </div>

            {/* Sub-card with secondary clinical setting detail */}
            <div className="bg-white p-5 rounded-2xl border border-[#E5E0D8] flex items-center justify-between text-xs text-[#55635B]">
              <span className="font-semibold text-[#1A3021]">
                Rangwala Building, D'Lima Street
              </span>
              <span className="text-[#7A8C7A] font-semibold">
                Established 2021
              </span>
            </div>
          </div>

          {/* Highlights List */}
          <div className="lg:col-span-6 space-y-4 text-left">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className="bg-white p-6 rounded-3xl border border-[#E5E0D8] shadow-2xs flex items-start gap-4 hover:border-[#7A8C7A]/40 transition-colors"
                >
                  <div className="w-11 h-11 rounded-2xl bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center shrink-0 border border-[#7A8C7A]/20">
                    <Icon className="w-5 h-5 text-[#7A8C7A]" />
                  </div>
                  <div>
                    <h3 className="text-base font-serif font-bold text-[#1A3021] mb-1">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#55635B] leading-relaxed font-normal">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
