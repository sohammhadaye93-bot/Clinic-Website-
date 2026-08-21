import { useState, useEffect, type FormEvent } from 'react';
import { X, Calendar, Phone, CheckCircle, Info, MessageSquare } from 'lucide-react';
import { CLINIC_INFO, CLINIC_SERVICES, DOCTOR_PROFILE } from '../data/clinicData';
import { AppointmentFormData } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export function AppointmentModal({ isOpen, onClose, defaultService }: AppointmentModalProps) {
  const [formData, setFormData] = useState<AppointmentFormData>({
    patientName: '',
    phone: '',
    preferredDate: '',
    preferredTime: 'Morning (10:30 AM – 1:30 PM)',
    reasonForVisit: defaultService || 'General Consultation',
    additionalNotes: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (defaultService) {
      setFormData((prev) => ({ ...prev, reasonForVisit: defaultService }));
    }
  }, [defaultService]);

  if (!isOpen) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  const handleWhatsAppBooking = () => {
    const text = encodeURIComponent(
      `Hello Dr. Pranesh Patil / The Shree Clinic,\nI would like to book an appointment:\n\n• Name: ${formData.patientName}\n• Phone: ${formData.phone}\n• Date: ${formData.preferredDate || 'Earliest slot'}\n• Session: ${formData.preferredTime}\n• Reason: ${formData.reasonForVisit}`
    );
    window.open(`https://wa.me/918591573997?text=${text}`, '_blank');
  };

  const todayStr = new Date().toISOString().split('T')[0];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200">
      <div
        className="relative bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-[#E5E0D8] shadow-2xl overflow-hidden text-left"
        id="appointment-modal-container"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-[#7A8C7A] hover:text-[#1A3021] hover:bg-[#FAF9F6] transition-colors cursor-pointer"
          aria-label="Close appointment modal"
          id="modal-close-btn"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            {/* Modal Header */}
            <div className="border-b border-[#E5E0D8] pb-4 mb-5">
              <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-[#EBF0EB] text-[#1A3021] text-[10px] font-bold uppercase tracking-wider mb-2">
                Consultation Request
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#1A3021]">
                Book an Appointment
              </h3>
              <p className="text-xs text-[#55635B] mt-1 font-normal">
                Dr. Pranesh Patil • The Shree Clinic (Dockyard Road)
              </p>
            </div>

            {/* Fee Note Pill */}
            <div className="p-3.5 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] text-xs text-[#55635B] mb-5 flex items-center justify-between">
              <div>
                <span className="font-bold text-[#1A3021]">Fee: ₹300 – ₹500</span>
                <span className="text-[11px] block text-[#7A8C7A]">May vary based on consultation type</span>
              </div>
              <a
                href={`tel:${CLINIC_INFO.phone}`}
                className="text-[11px] font-bold text-[#7A8C7A] hover:text-[#1A3021]"
              >
                Call Clinic
              </a>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-1.5">
                  Patient Name <span className="text-[#C53030]">*</span>
                </label>
                <input
                  type="text"
                  required
                  placeholder="Full name"
                  value={formData.patientName}
                  onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white"
                  id="modal-patient-name"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-1.5">
                  Mobile Number <span className="text-[#C53030]">*</span>
                </label>
                <input
                  type="tel"
                  required
                  placeholder="10-digit mobile number"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white"
                  id="modal-patient-phone"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-1.5">
                    Date <span className="text-[#C53030]">*</span>
                  </label>
                  <input
                    type="date"
                    required
                    min={todayStr}
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white"
                    id="modal-preferred-date"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-1.5">
                    Session Slot <span className="text-[#C53030]">*</span>
                  </label>
                  <select
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white"
                    id="modal-preferred-slot"
                  >
                    <option value="Morning (10:30 AM – 1:30 PM)">
                      10:30 AM – 1:30 PM
                    </option>
                    <option value="Evening (6:30 PM – 9:30 PM)">
                      6:30 PM – 9:30 PM
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-1.5">
                  Reason for Visit <span className="text-[#C53030]">*</span>
                </label>
                <select
                  value={formData.reasonForVisit}
                  onChange={(e) => setFormData({ ...formData, reasonForVisit: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] focus:outline-none focus:border-[#1A3021] focus:bg-white"
                  id="modal-reason-visit"
                >
                  {CLINIC_SERVICES.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                  <option value="General Health Consultation">General Health Consultation</option>
                  <option value="Cosmetology Assessment">Cosmetology Assessment</option>
                </select>
              </div>

              <div className="pt-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#1A3021] hover:opacity-90 transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                  id="modal-submit-btn"
                >
                  {loading ? (
                    <span>Submitting request...</span>
                  ) : (
                    <>
                      <Calendar className="w-4 h-4 text-[#C5A572]" />
                      <span>Submit Appointment Request</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="py-6 text-center space-y-5 animate-in fade-in duration-300">
            <div className="w-14 h-14 rounded-full bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center mx-auto border-2 border-[#7A8C7A]">
              <CheckCircle className="w-8 h-8 text-[#7A8C7A]" />
            </div>

            <div className="space-y-1">
              <h3 className="text-xl font-serif font-bold text-[#1A3021]">
                Request Confirmed
              </h3>
              <p className="text-xs text-[#55635B]">
                Thank you, {formData.patientName}. We look forward to seeing you at The Shree Clinic.
              </p>
            </div>

            <div className="p-4 bg-[#FAF9F6] rounded-2xl border border-[#E5E0D8] text-xs text-left space-y-1.5 text-[#38433E]">
              <div><strong>Reason:</strong> {formData.reasonForVisit}</div>
              <div><strong>Slot:</strong> {formData.preferredDate || 'As available'} ({formData.preferredTime})</div>
              <div><strong>Address:</strong> Rangwala Building, D&apos;Lima Street, Dockyard Road</div>
            </div>

            <div className="space-y-2 pt-2">
              <button
                onClick={handleWhatsAppBooking}
                className="w-full py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Send Note via WhatsApp</span>
              </button>

              <button
                onClick={onClose}
                className="w-full py-3 rounded-full bg-[#FAF9F6] border border-[#E5E0D8] text-[#1A3021] text-xs font-bold uppercase tracking-wider hover:bg-[#F5F5F0] transition-colors cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
