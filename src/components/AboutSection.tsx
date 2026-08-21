import { HeartHandshake, Award, Coffee, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function AboutSection() {
  const features = [
    {
      title: 'Personalized Care',
      description: "Individual attention and consultation focused on each patient's needs.",
      icon: HeartHandshake,
      badge: 'Individualized Attention',
    },
    {
      title: 'Experienced Medical Expertise',
      description: 'Professional consultation backed by medical education and clinical experience.',
      icon: Award,
      badge: 'Qualified Physician',
    },
    {
      title: 'Comfortable Environment',
      description: 'A welcoming clinic environment with a dedicated waiting lounge.',
      icon: Coffee,
      badge: 'Patient Comfort',
    },
  ];

  return (
    <section id="about" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              About The Shree Clinic
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            Healthcare Built Around You
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* Narrative Description Block */}
        <div className="mt-10 max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-3xl border border-[#E5E0D8] shadow-xs text-center space-y-6">
          <p className="text-base sm:text-lg text-[#333E37] leading-relaxed font-normal">
            The Shree Clinic is a premier healthcare practice located at Dockyard Road, Mumbai, providing personalized medical care with a focus on professional consultation, patient comfort and attentive healthcare. Established in 2021, the clinic is led by Dr. Pranesh Patil, Consultant Physician and Cosmetologist.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-[#E5E0D8] text-left">
            <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8]">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A]">
                Clinic Location
              </span>
              <span className="font-semibold text-sm text-[#1A3021] flex items-center gap-1.5 mt-1">
                <MapPin className="w-3.5 h-3.5 text-[#7A8C7A]" />
                Dockyard Road
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8]">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A]">
                Established
              </span>
              <span className="font-semibold text-sm text-[#1A3021] flex items-center gap-1.5 mt-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[#C5A572]" />
                Year 2021
              </span>
            </div>
            <div className="p-3.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] col-span-2 sm:col-span-1">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A]">
                Primary Physician
              </span>
              <span className="font-semibold text-sm text-[#1A3021] flex items-center gap-1.5 mt-1">
                <Award className="w-3.5 h-3.5 text-[#7A8C7A]" />
                Dr. Pranesh Patil
              </span>
            </div>
          </div>
        </div>

        {/* 3 Premium Feature Cards */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white p-8 rounded-3xl border border-[#E5E0D8] shadow-xs hover:shadow-md hover:border-[#7A8C7A]/50 transition-all duration-300 flex flex-col justify-between group text-left"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center mb-6 group-hover:bg-[#1A3021] group-hover:text-white transition-colors duration-300 border border-[#7A8C7A]/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="text-[10px] uppercase font-bold tracking-[0.15em] text-[#7A8C7A] mb-1.5">
                    {feature.badge}
                  </div>
                  <h3 className="text-xl font-serif font-bold text-[#1A3021] mb-2.5">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-[#55635B] leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#E5E0D8] flex items-center justify-between text-xs text-[#7A8C7A]">
                  <span>The Shree Clinic</span>
                  <span className="font-semibold text-[#1A3021]">Dockyard Road</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
