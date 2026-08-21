import { Phone, Navigation, Calendar } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

interface MobileBottomBarProps {
  onOpenBooking: () => void;
}

export function MobileBottomBar({ onOpenBooking }: MobileBottomBarProps) {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FAF9F6]/95 backdrop-blur-md border-t border-[#E5E0D8] p-2.5 px-3 shadow-2xl">
      <div className="grid grid-cols-3 gap-2 max-w-md mx-auto">
        {/* Call Button */}
        <a
          href={`tel:${CLINIC_INFO.phone}`}
          className="flex flex-col items-center justify-center min-h-[46px] rounded-2xl bg-white border border-[#E5E0D8] text-[#1A3021] active:bg-[#FAF9F6] transition-colors shadow-2xs"
          id="mobile-bar-call"
        >
          <Phone className="w-4 h-4 text-[#7A8C7A]" />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">Call</span>
        </a>

        {/* Directions Button */}
        <a
          href={CLINIC_INFO.mapsSearchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center min-h-[46px] rounded-2xl bg-white border border-[#E5E0D8] text-[#1A3021] active:bg-[#FAF9F6] transition-colors shadow-2xs"
          id="mobile-bar-directions"
        >
          <Navigation className="w-4 h-4 text-[#C5A572]" />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">Directions</span>
        </a>

        {/* Appointment Button (Highlighted) */}
        <button
          onClick={onOpenBooking}
          className="flex flex-col items-center justify-center min-h-[46px] rounded-2xl bg-[#1A3021] text-white active:opacity-80 transition-opacity shadow-xs cursor-pointer"
          id="mobile-bar-appointment"
        >
          <Calendar className="w-4 h-4 text-[#C5A572]" />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-0.5">Book Slot</span>
        </button>
      </div>
    </div>
  );
}
