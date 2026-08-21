import { useState, type FormEvent } from 'react';
import { Phone, MapPin, Send, MessageSquare, CheckCircle, Mail, Clock } from 'lucide-react';
import { CLINIC_INFO, DOCTOR_PROFILE } from '../data/clinicData';
import { ContactFormData } from '../types';

export function ContactSection() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    phone: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 500);
  };

  const handleWhatsAppEnquiry = () => {
    const text = encodeURIComponent(
      `Hello The Shree Clinic,\n\nName: ${formData.name || 'Patient'}\nPhone: ${formData.phone || 'Provided'}\nMessage: ${formData.message || 'I have an inquiry regarding clinic consultation.'}`
    );
    window.open(`https://wa.me/918591573997?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-20 bg-[#FAF9F6] border-t border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-3 mb-14">
          <div className="flex items-center justify-center gap-2 mb-1">
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
            <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8C7A]">
              Direct Assistance
            </span>
            <span className="h-[1px] w-6 bg-[#7A8C7A]"></span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-[#1A3021] tracking-tight">
            We&apos;re Here to Help
          </h2>
          <p className="text-base text-[#55635B] max-w-2xl mx-auto font-normal">
            Have a question about consultation timings, general medicine services, or cosmetology appointments? Contact us directly.
          </p>
          <div className="w-12 h-0.5 bg-[#C5A572] mx-auto rounded-full mt-2" />
        </div>

        {/* 2-Column Contact Info & Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Phone & Address Highlights */}
          <div className="lg:col-span-5 space-y-6 text-left">
            {/* Phone Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E0D8] shadow-xs space-y-4">
              <div className="w-11 h-11 rounded-2xl bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center border border-[#7A8C7A]/20">
                <Phone className="w-5 h-5 text-[#7A8C7A]" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                  Clinic Phone Number
                </span>
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="font-serif text-2xl sm:text-3xl font-bold text-[#1A3021] hover:text-[#7A8C7A] transition-colors block mt-1"
                  id="contact-phone-direct"
                >
                  8591573997
                </a>
                <p className="text-xs text-[#55635B] mt-1">
                  Click to dial directly from your mobile device
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`tel:${CLINIC_INFO.phone}`}
                  className="inline-flex items-center justify-center gap-2 w-full py-3.5 rounded-full bg-[#1A3021] hover:opacity-90 text-white text-xs font-bold uppercase tracking-wider transition-all shadow-xs"
                >
                  <Phone className="w-3.5 h-3.5 text-[#C5A572]" />
                  <span>Call 8591573997 Now</span>
                </a>
              </div>
            </div>

            {/* Address Card */}
            <div className="bg-white p-6 sm:p-8 rounded-3xl border border-[#E5E0D8] shadow-xs space-y-3">
              <div className="w-11 h-11 rounded-2xl bg-[#FBF5EC] text-[#8C6D38] flex items-center justify-center border border-[#E8DCC8]">
                <MapPin className="w-5 h-5 text-[#8C6D38]" />
              </div>
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#7A8C7A] block">
                  Clinic Location
                </span>
                <p className="text-sm font-bold text-[#1A3021] mt-1">
                  {CLINIC_INFO.name}
                </p>
                <p className="text-xs text-[#55635B] leading-relaxed mt-1">
                  {CLINIC_INFO.fullAddress}
                </p>
              </div>

              <div className="pt-1 text-[11px] text-[#7A8C7A] font-semibold flex items-center gap-1.5">
                <span>Near Dockyard Road Station • Mumbai 400010</span>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-8 sm:p-10 border border-[#E5E0D8] shadow-sm text-left">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-5" id="clinic-contact-form">
                  <div className="border-b border-[#E5E0D8] pb-4 mb-2">
                    <h3 className="text-xl font-serif font-bold text-[#1A3021]">
                      Send an Enquiry
                    </h3>
                    <p className="text-xs text-[#7A8C7A] mt-1 font-medium">
                      Leave your message and we will respond promptly during clinic working hours.
                    </p>
                  </div>

                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                      Your Name <span className="text-[#C53030]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                      id="contact-input-name"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                      Phone Number <span className="text-[#C53030]">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Your 10-digit phone number"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors"
                      id="contact-input-phone"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-bold text-[#1A3021] uppercase tracking-wider mb-2">
                      Message / Question <span className="text-[#C53030]">*</span>
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="How can Dr. Pranesh Patil and The Shree Clinic assist you?"
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-2xl bg-[#FAF9F6] border border-[#E5E0D8] text-sm text-[#1A3021] placeholder-[#9CA3AF] focus:outline-none focus:border-[#1A3021] focus:bg-white transition-colors resize-none"
                      id="contact-input-message"
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full py-4 rounded-full text-xs font-bold uppercase tracking-wider text-white bg-[#1A3021] hover:opacity-90 transition-all shadow-md active:scale-98 cursor-pointer flex items-center justify-center gap-2"
                      id="btn-send-enquiry"
                    >
                      {loading ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <Send className="w-4 h-4 text-[#C5A572]" />
                          <span>Send Enquiry</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-6 animate-in fade-in duration-300">
                  <div className="w-16 h-16 rounded-full bg-[#EBF0EB] text-[#1A3021] flex items-center justify-center mx-auto border-2 border-[#7A8C7A]">
                    <CheckCircle className="w-9 h-9 text-[#7A8C7A]" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-2xl font-serif font-bold text-[#1A3021]">
                      Enquiry Sent Successfully
                    </h3>
                    <p className="text-sm text-[#55635B] max-w-md mx-auto">
                      Thank you for reaching out, <span className="font-semibold text-[#1A3021]">{formData.name}</span>. The Shree Clinic team will contact you shortly at <span className="font-semibold text-[#1A3021]">{formData.phone}</span>.
                    </p>
                  </div>

                  <div className="space-y-3 pt-2">
                    <button
                      onClick={handleWhatsAppEnquiry}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                      id="contact-whatsapp-quick"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Chat on WhatsApp Directly</span>
                    </button>

                    <div>
                      <button
                        onClick={() => {
                          setSubmitted(false);
                          setFormData({ name: '', phone: '', message: '' });
                        }}
                        className="text-xs text-[#7A8C7A] hover:text-[#1A3021] underline cursor-pointer"
                      >
                        Send another enquiry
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
