import { MapPin, Navigation, Phone, Train, Compass, CheckCircle2, Copy, Check } from 'lucide-react';
import { useState } from 'react';
import { CLINIC_INFO } from '../data/clinicData';

export function LocationSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(CLINIC_INFO.fullAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="location" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              Clinic Accessibility
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            Visit The Shree Clinic
          </h2>
          <p className="text-base text-[#55635B] max-w-2xl mx-auto font-normal">
            Conveniently situated in Rangwala Building on D&apos;Lima Street, within comfortable walking distance from Dockyard Road Railway Station.
          </p>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* 2-Column Location & Interactive Map Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Address Card & Navigation Actions */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6 bg-white p-8 sm:p-10 rounded-3xl border border-[#E5E0D8] shadow-xs text-left">
            <div className="space-y-6">
              {/* Landmark Highlight Pill */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF9F6] border border-[#E5E0D8] text-xs font-semibold text-[#1A3021]">
                <Train className="w-3.5 h-3.5 text-[#C5A572]" />
                <span>Landmark: Near Dockyard Station</span>
              </div>

              {/* Complete Official Address */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                  Complete Address
                </span>
                <p className="font-serif text-xl sm:text-2xl font-bold text-[#1A3021] leading-snug">
                  S. No. 8, Rangwala Building,
                </p>
                <p className="text-base text-[#38433E] font-normal leading-relaxed">
                  D&apos;Lima Street, Dockyard Road,
                  <br />
                  Mumbai, Maharashtra 400010
                </p>
              </div>

              {/* Proximity / Landmark Points */}
              <div className="space-y-3 pt-2 text-xs text-[#55635B] border-t border-[#E5E0D8]">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0 mt-0.5" />
                  <span>2–3 minutes walk from Dockyard Road Harbour Line Station</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0 mt-0.5" />
                  <span>Located on D&apos;Lima Street in Rangwala Building</span>
                </div>
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#7A8C7A] shrink-0 mt-0.5" />
                  <span>Accessible from Mazgaon, Byculla and South Mumbai corridors</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4 border-t border-[#E5E0D8]">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={CLINIC_INFO.mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#1A3021] hover:opacity-90 transition-all shadow-xs"
                  id="btn-get-directions"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#C5A572]" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-full text-xs font-bold uppercase tracking-wider text-[#1A3021] bg-[#FAF9F6] border border-[#E5E0D8] hover:bg-[#F5F5F0] transition-all shadow-xs"
                  id="btn-call-clinic"
                >
                  <Phone className="w-3.5 h-3.5 text-[#7A8C7A]" />
                  <span>Call Clinic</span>
                </a>
              </div>

              <button
                onClick={handleCopyAddress}
                className="w-full py-2.5 rounded-full text-xs font-medium text-[#7A8C7A] hover:text-[#1A3021] hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                id="btn-copy-address"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#16A34A]" />
                    <span className="text-[#16A34A] font-semibold">Address copied to clipboard!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy full address text</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Embedded Interactive Google Map */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#E5E0D8] shadow-xs overflow-hidden flex flex-col">
            <div className="p-4 bg-[#FAF9F6] border-b border-[#E5E0D8] flex items-center justify-between text-xs text-[#55635B]">
              <div className="flex items-center gap-2 font-medium">
                <MapPin className="w-4 h-4 text-[#C5A572]" />
                <span className="font-semibold text-[#1A3021]">The Shree Clinic on Map (Dockyard Road)</span>
              </div>
              <a
                href={CLINIC_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#7A8C7A] hover:text-[#1A3021] font-bold text-xs flex items-center gap-1"
              >
                Open in Maps
              </a>
            </div>

            <div className="relative w-full h-[380px] sm:h-[450px] bg-[#FAF9F6]">
              <iframe
                title="The Shree Clinic Location Map - Rangwala Building, D'Lima Street, Dockyard Road Mumbai"
                src={CLINIC_INFO.mapsEmbedUrl}
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
