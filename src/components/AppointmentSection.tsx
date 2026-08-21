import { useState, type FormEvent } from 'react';
import { Calendar, Phone, Clock, AlertCircle, CheckCircle, Send, MessageSquare, Info } from 'lucide-react';
import { CLINIC_INFO, CLINIC_SERVICES, DOCTOR_PROFILE } from '../data/clinicData';
import { AppointmentFormData } from '../types';

interface AppointmentSectionProps {
  initialService?: string;
}

export function AppointmentSection({ initialService }: AppointmentSectionProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientName: '',
    phone: '',
    preferredDate: '',
    preferredTime: 'Morning (10:30 AM – 1:30 PM)',
    reasonForVisit: initialService || 'General Consultation',
    additionalNotes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate instant client submission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 600);
  };

  const handleWhatsAppBooking = () => {
    const text = encodeURIComponent(
      `Hello The Shree Clinic (Dr. Pranesh Patil),\nI would like to request a consultation appointment:\n\n• Name: ${formData.patientName || 'Patient'}\n• Phone: ${formData.phone || 'Provided'}\n• Preferred Date: ${formData.preferredDate || 'Earliest available'}\n• Preferred Slot: ${formData.preferredTime}\n• Reason/Service: ${formData.reasonForVisit}\n\nThank you!`
    );
    window.open(`https://wa.me/918591573997?text=${text}`, '_blank');
  };

  // Min date for appointment (today)
  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <section id="appointment" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Heading, Details & Pricing Info */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="flex items-center gap-2 mb-1">
              <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
              <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
                Consultation Booking
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] leading-tight">
              Take the First Step Towards Better Health
            </h2>

            <p className="text-base text-[#55635B] leading-relaxed font-normal">
              Schedule an in-person consultation with Dr. Pranesh Patil at The Shree Clinic in Dockyard Road.
            </p>

            {/* Prominent Fee Card */}
            <div className="bg-white p-6 rounded-3xl border border-[#E5E0D8] shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A]">
                  Standard Doctor Consultation
                </span>
                <span className="px-3 py-1 rounded-full bg-[#EBF0EB] text-[#1A3021] text-xs font-semibold">
                  Direct In-Clinic
                </span>
              </div>

              <div className="flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-serif font-bold text-[#1A3021]">
                  ₹300 – ₹500
                </span>
                <span className="text-xs text-[#7A8C7A]">/ consultation</span>
              </div>

              <div className="p-3.5 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] flex items-start gap-2.5 text-xs text-[#55635B] leading-relaxed">
                <Info className="w-4 h-4 text-[#C5A572] shrink-0 mt-0.5" />
                <p>
                  Consultation fee may vary. Please confirm the current fee when booking.
                </p>
              </div>
            </div>

            {/* Direct Call Secondary CTA */}
            <div className="p-6 rounded-3xl bg-[#1A3021] text-white space-y-3 border border-[#C5A572]/30 shadow-sm">
              <span className="text-[10px] uppercase tracking-widest text-[#C5A572] font-bold block">
                Prefer Booking By Phone?
              </span>
              <p className="text-xs text-[#CFDDD5] leading-relaxed">
                Speak directly with our clinic front desk or doctor during consultation hours.
              </p>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-white text-[#1A3021] hover:bg-[#FAF9F6] text-xs font-bold uppercase tracking-wider transition-colors shadow-xs"
                id="appointment-direct-call-btn"
              >
                <Phone className="w-3.5 h-3.5 text-[#7A8C7A]" />
                <span>Call {CLINIC_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Appointment Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E5E0D8] shadow-sm text-left">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5" id="appointment-form">
                  <div className="border-b border-[#E5E0D8] pb-4 mb-2">
                    <h3 className="text-xl font-serif font-bold text-[#1A3021]">
                      Request an Appointment
                    </h3>
                    <p className="text-xs text-[#7A8C7A] mt-1 font-medium">
                      Fill out the form below. We will confirm your preferred consultation slot.
                    </p>
                  </div>

                  {/* Patient Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                      Patient Full Name <span className="text-[#C53030]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.patientName}
                      onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                      id="input-patient-name"
                    />
                  </div>

                  {/* Phone Number */}
                  <div>
                    <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                      Phone Number <span className="text-[#C53030]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit Mobile Number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                      id="input-patient-phone"
                    />
                  </div>

                  {/* Date & Time Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                        Preferred Date <span className="text-[#C53030]">*</span>
                      </label>
                      <input
                        type="date"
                        required
                        min={todayStr}
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                        id="input-preferred-date"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                        Preferred Session Slot <span className="text-[#C53030]">*</span>
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                        id="select-preferred-slot"
                      >
                        <option value="Morning (10:30 AM – 1:30 PM)">
                          Morning: 10:30 AM – 1:30 PM
                        </option>
                        <option value="Evening (6:30 PM – 9:30 PM)">
                          Evening: 6:30 PM – 9:30 PM (Mon–Sat)
                        </option>
                        <option value="Flexible / Earliest Available">
                          Flexible / Earliest Available
                        </option>
                      </select>
                    </div>
                  </div>

                  {/* Reason for Visit */}
                  <div>
                    <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                      Reason for Visit <span className="text-[#C53030]">*</span>
                    </label>
                    <select
                      value={formData.reasonForVisit}
                      onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                      id="select-reason-for-visit"
                    >
                      {CLINIC_SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                      <option value="General Health Checkup">General Health Checkup</option>
                      <option value="Other Consultation">Other Consultation</option>
                    </select>
                  </div>

                  {/* Submit Button */}
                  <div className="pt-3">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#1A3021] hover:opacity-90 transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                      id="btn-submit-appointment"
                    >
                      {loading ? (
                        <span>Processing request...</span>
                      ) : (
                        <>
                          <Calendar className="w-4 h-4 text-[#C5A572]" />
                          <span>Submit Appointment Request</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-[#7A8C7A] text-center">
                    Your appointment request will be reviewed by The Shree Clinic team. No sensitive medical data is stored or shared.
                  </p>
                </form>
              ) : (
                <div className="py-8 text-center space-y-6 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center mx-auto border-2 border-[#7A8C7A]">
                    <CheckCircle className="w-9 h-9 text-[#7A8C7A]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif font-bold text-[#1A3021]">
                      Appointment Request Received
                    </h3>
                    <p className="text-sm text-[#55635B] max-w-md mx-auto">
                      Thank you, <span className="font-semibold text-[#1A3021]">{formData.patientName}</span>. We have recorded your consultation request for <span className="font-semibold text-[#1A3021]">{formData.reasonForVisit}</span>.
                    </p>
                  </div>

                  {/* Summary Box */}
                  <div className="bg-[#FAF9F6] p-5 rounded-2xl border border-[#E5E0D8] text-left text-xs space-y-2 max-w-md mx-auto">
                    <div className="flex justify-between py-1 border-b border-[#E5E0D8]">
                      <span className="text-[#7A8C7A]">Doctor:</span>
                      <span className="font-semibold text-[#1A3021]">{DOCTOR_PROFILE.name}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E5E0D8]">
                      <span className="text-[#7A8C7A]">Preferred Date:</span>
                      <span className="font-semibold text-[#1A3021]">{formData.preferredDate || 'As discussed'}</span>
                    </div>
                    <div className="flex justify-between py-1 border-b border-[#E5E0D8]">
                      <span className="text-[#7A8C7A]">Session Slot:</span>
                      <span className="font-semibold text-[#1A3021]">{formData.preferredTime}</span>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-[#7A8C7A]">Contact Number:</span>
                      <span className="font-semibold text-[#1A3021]">{formData.phone}</span>
                    </div>
                  </div>

                  {/* WhatsApp confirmation option */}
                  <div className="space-y-3 pt-2">
                    <button
                      onClick={handleWhatsAppBooking}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                      id="btn-whatsapp-confirm"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Send Quick Note on WhatsApp (8591573997)</span>
                    </button>

                    <div>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({
                            patientName: '',
                            phone: '',
                            preferredDate: '',
                            preferredTime: 'Morning (10:30 AM – 1:30 PM)',
                            reasonForVisit: 'General Consultation',
                            additionalNotes: '',
                          });
                        }}
                        className="text-xs text-[#7A8C7A] hover:text-[#1A3021] underline cursor-pointer"
                      >
                        Submit another appointment request
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
