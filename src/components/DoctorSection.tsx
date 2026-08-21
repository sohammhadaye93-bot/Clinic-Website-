import { GraduationCap, Award, Languages, FileCheck, Stethoscope, Sparkles, CheckCircle, Calendar, Phone } from 'lucide-react';
import { DOCTOR_PROFILE, CLINIC_INFO } from '../data/clinicData';

interface DoctorSectionProps {
  onOpenBooking: () => void;
}

export function DoctorSection({ onOpenBooking }: DoctorSectionProps) {
  return (
    <section id="doctor" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              Medical Leadership
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            Meet Your Doctor
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* Doctor Card Profile Layout */}
        <div className="bg-white rounded-3xl border border-[#E5E0D8] shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Col: Doctor Portrait & Representative Clinical Photo */}
            <div className="lg:col-span-5 bg-[#FAF9F6] p-8 sm:p-10 flex flex-col items-center justify-between border-b lg:border-b-0 lg:border-r border-[#E5E0D8]">
              <div className="w-full space-y-6">
                {/* Professional Doctor Portrait Frame */}
                <div className="relative mx-auto max-w-xs sm:max-w-sm rounded-3xl overflow-hidden shadow-md border-4 border-white bg-[#FAF9F6]">
                  <img
                    src={DOCTOR_PROFILE.image || "IMG_20260821_182912.jpg"}
                    alt="Dr. Pranesh Patil - Consultant Physician & Cosmetologist"
                    className="w-full h-80 sm:h-96 object-cover object-top"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.src.includes('unsplash')) {
                        target.src = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop";
                      }
                    }}
                    referrerPolicy="no-referrer"
                  />
                  {/* Verified Practitioner Badge */}
                  <div className="absolute top-3 left-3 bg-[#1A3021]/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-medium tracking-wide flex items-center gap-1.5 border border-white/10 shadow-xs">
                    <FileCheck className="w-3 h-3 text-[#C5A572]" />
                    Verified Practitioner
                  </div>

                  <div className="absolute bottom-3 left-3 right-3 bg-white/95 backdrop-blur-sm p-3 rounded-2xl border border-[#E5E0D8] text-center shadow-xs">
                    <span className="text-xs font-bold text-[#1A3021] block">
                      Dr. Pranesh Patil
                    </span>
                    <span className="text-[10px] text-[#7A8C7A] font-semibold block mt-0.5">
                      The Shree Clinic • Dockyard Road
                    </span>
                  </div>
                </div>

                {/* Quick Doctor Summary Block */}
                <div className="text-center space-y-1">
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1A3021]">
                    {DOCTOR_PROFILE.name}
                  </h3>
                  <p className="text-sm font-semibold text-[#7A8C7A]">
                    {DOCTOR_PROFILE.qualifications}
                  </p>
                  <p className="text-xs text-[#55635B] font-medium">
                    Consultant Physician & Cosmetologist
                  </p>
                </div>
              </div>

              {/* Action Button inside portrait column */}
              <div className="w-full pt-6">
                <button
                  onClick={onOpenBooking}
                  className="w-full py-4 px-6 rounded-full bg-[#1A3021] hover:opacity-90 text-white font-bold text-xs uppercase tracking-wider transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
                  id="doctor-consult-btn"
                >
                  <Stethoscope className="w-4 h-4 text-[#C5A572]" />
                  <span>Consult Dr. Pranesh Patil</span>
                </button>
              </div>
            </div>

            {/* Right Col: Verified Credentials & Details */}
            <div className="lg:col-span-7 p-8 sm:p-12 space-y-8 flex flex-col justify-between text-left">
              <div className="space-y-6">
                {/* Titles / Roles badge strip */}
                <div className="flex flex-wrap gap-2">
                  <span className="px-3.5 py-1.5 rounded-full bg-[#FAF9F6] text-[#1A3021] text-xs font-semibold border border-[#E5E0D8]">
                    MD-General Medicine (Ay)
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#EBF0EB] text-[#1A3021] text-xs font-semibold border border-[#7A8C7A]/30">
                    Consultant Physician
                  </span>
                  <span className="px-3.5 py-1.5 rounded-full bg-[#FBF5EC] text-[#8C6D38] text-xs font-semibold border border-[#E8DCC8]">
                    Cosmetologist
                  </span>
                </div>

                {/* Bio text */}
                <p className="text-base text-[#38433E] leading-relaxed font-normal">
                  {DOCTOR_PROFILE.bio}
                </p>

                {/* 4 Key Credential Blocks (Exact verified information) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {/* Experience */}
                  <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#EBF0EB] text-[#1A3021] shrink-0 border border-[#7A8C7A]/20">
                      <Award className="w-5 h-5 text-[#7A8C7A]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                        Experience
                      </span>
                      <span className="text-sm font-bold text-[#1A3021] block mt-0.5">
                        {DOCTOR_PROFILE.experience}
                      </span>
                      <span className="text-xs text-[#55635B]">
                        Active Clinical Practice
                      </span>
                    </div>
                  </div>

                  {/* Education */}
                  <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#EBF0EB] text-[#1A3021] shrink-0 border border-[#7A8C7A]/20">
                      <GraduationCap className="w-5 h-5 text-[#7A8C7A]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                        Medical Education
                      </span>
                      <span className="text-sm font-bold text-[#1A3021] block mt-0.5 leading-snug">
                        Maharashtra University of Health Sciences (MUHS)
                      </span>
                      <span className="text-xs text-[#55635B]">
                        Nashik, Maharashtra
                      </span>
                    </div>
                  </div>

                  {/* Council Registration */}
                  <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#EBF0EB] text-[#1A3021] shrink-0 border border-[#7A8C7A]/20">
                      <FileCheck className="w-5 h-5 text-[#7A8C7A]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                        Medical Registration
                      </span>
                      <span className="text-sm font-bold text-[#1A3021] block mt-0.5">
                        {DOCTOR_PROFILE.registration}
                      </span>
                      <span className="text-xs text-[#55635B]">
                        Maharashtra Council of Indian Medicine
                      </span>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="p-4 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#EBF0EB] text-[#1A3021] shrink-0 border border-[#7A8C7A]/20">
                      <Languages className="w-5 h-5 text-[#7A8C7A]" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                        Consultation Languages
                      </span>
                      <span className="text-sm font-bold text-[#1A3021] block mt-0.5">
                        {DOCTOR_PROFILE.languages.join(' • ')}
                      </span>
                      <span className="text-xs text-[#55635B]">
                        Fluent Patient Communication
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Consultation availability footnote & Contact link */}
              <div className="pt-6 border-t border-[#E5E0D8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#55635B]">
                  <span className="font-semibold text-[#1A3021]">Timings: </span>
                  Mon–Sat (10:30 AM–1:30 PM & 6:30 PM–9:30 PM) | Sun (10:30 AM–1:30 PM)
                </div>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center gap-2 text-xs font-bold text-[#1A3021] hover:text-[#7A8C7A] transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A572]" />
                  <span>Call 8591573997</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
