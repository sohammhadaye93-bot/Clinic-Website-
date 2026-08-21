import { useState, useEffect } from 'react';
import { Clock, Calendar, AlertTriangle, Phone, CheckCircle2, ArrowRight } from 'lucide-react';
import { CLINIC_INFO, CLINIC_TIMINGS, getClinicStatus } from '../data/clinicData';

interface OpeningHoursSectionProps {
  onOpenBooking: () => void;
}

export function OpeningHoursSection({ onOpenBooking }: OpeningHoursSectionProps) {
  const [status, setStatus] = useState(getClinicStatus());

  useEffect(() => {
    const timer = setInterval(() => {
      setStatus(getClinicStatus());
    }, 30000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hours" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-12">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              Consultation Schedule
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            Clinic Opening Hours
          </h2>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* Timetable Card Container */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-[#E5E0D8] shadow-sm overflow-hidden text-left">
          {/* Top Live Status Banner */}
          <div className="bg-[#1A3021] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#C5A572]/30">
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-white/10 flex items-center justify-center text-[#C5A572] shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className={`inline-block w-2.5 h-2.5 rounded-full ${status.isOpen ? 'bg-[#4ADE80] animate-pulse' : 'bg-[#FBBF24]'}`} />
                  <span className="font-bold text-sm sm:text-base text-white">
                    {status.statusText}
                  </span>
                </div>
                <p className="text-xs text-[#CBDCD2] mt-0.5 font-normal">
                  {status.nextSessionText} (Indian Standard Time)
                </p>
              </div>
            </div>

            <a
              href={`tel:${CLINIC_INFO.phone}`}
              className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#1A3021] hover:bg-[#FAF9F6] text-xs font-bold uppercase tracking-wider transition-all shadow-xs shrink-0"
              id="hours-call-now"
            >
              <Phone className="w-3.5 h-3.5 text-[#7A8C7A]" />
              <span>Call Before Visiting</span>
            </a>
          </div>

          {/* Timetable Content Grid */}
          <div className="p-6 sm:p-10 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Monday to Saturday */}
              <div className="p-6 rounded-3xl bg-[#FAF9F6] border border-[#E5E0D8] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif font-bold text-lg text-[#1A3021]">
                      Monday – Saturday
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#EBF0EB] text-[#1A3021] text-[10px] font-bold uppercase tracking-wider">
                      6 Days / Week
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start justify-between py-2.5 border-b border-[#E5E0D8]">
                      <div>
                        <span className="font-semibold text-xs text-[#1A3021] block">
                          Morning Consultation
                        </span>
                        <span className="text-[11px] text-[#7A8C7A]">Primary & General Assessment</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#1A3021] bg-white px-2.5 py-1 rounded-lg border border-[#E5E0D8]">
                        10:30 AM – 1:30 PM
                      </span>
                    </div>

                    <div className="flex items-start justify-between py-2.5">
                      <div>
                        <span className="font-semibold text-xs text-[#1A3021] block">
                          Evening Consultation
                        </span>
                        <span className="text-[11px] text-[#7A8C7A]">Consultation & Cosmetology</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#1A3021] bg-white px-2.5 py-1 rounded-lg border border-[#E5E0D8]">
                        6:30 PM – 9:30 PM
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E0D8] text-[11px] text-[#55635B] flex items-center gap-1.5 font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#7A8C7A]" />
                  <span>Dr. Pranesh Patil in attendance</span>
                </div>
              </div>

              {/* Sunday */}
              <div className="p-6 rounded-3xl bg-[#FAF9F6] border border-[#E5E0D8] flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif font-bold text-lg text-[#1A3021]">
                      Sunday
                    </span>
                    <span className="px-3 py-1 rounded-full bg-[#FBF5EC] text-[#8C6D38] text-[10px] font-bold uppercase tracking-wider">
                      Morning Only
                    </span>
                  </div>

                  <div className="space-y-3">
                    <div className="flex items-start justify-between py-2.5 border-b border-[#E5E0D8]">
                      <div>
                        <span className="font-semibold text-xs text-[#1A3021] block">
                          Morning Session
                        </span>
                        <span className="text-[11px] text-[#7A8C7A]">General Consultation</span>
                      </div>
                      <span className="font-mono text-xs font-bold text-[#1A3021] bg-white px-2.5 py-1 rounded-lg border border-[#E5E0D8]">
                        10:30 AM – 1:30 PM
                      </span>
                    </div>

                    <div className="flex items-start justify-between py-2.5 opacity-50">
                      <div>
                        <span className="font-semibold text-xs text-[#7A8C7A] block">
                          Evening Session
                        </span>
                        <span className="text-[11px] text-[#9CA3AF]">Closed for patient rest</span>
                      </div>
                      <span className="font-mono text-xs text-[#9CA3AF] bg-[#E5E0D8]/40 px-2.5 py-1 rounded-lg">
                        Closed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E5E0D8] text-[11px] text-[#8C6D38] flex items-center gap-1.5 font-semibold">
                  <span>Prior appointment recommended for Sunday</span>
                </div>
              </div>
            </div>

            {/* Mandatory Note: "Hours may change. Please call before visiting." */}
            <div className="p-4 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A] flex items-start gap-3 text-xs text-[#92400E]">
              <AlertTriangle className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
              <div className="leading-relaxed font-medium">
                <span className="font-bold">Important Notice: </span>
                Hours may change. Please call before visiting to confirm Dr. Pranesh Patil&apos;s availability.
              </div>
            </div>

            {/* Footer action */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4">
              <span className="text-xs text-[#55635B]">
                Phone: <strong className="text-[#1A3021]">8591573997</strong> • Near Dockyard Station
              </span>
              <button
                onClick={onOpenBooking}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A3021] hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs cursor-pointer"
                id="hours-book-btn"
              >
                <Calendar className="w-3.5 h-3.5 text-[#C5A572]" />
                <span>Reserve Appointment Slot</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
