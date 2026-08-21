import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { DoctorSection } from './components/DoctorSection';
import { ServicesSection } from './components/ServicesSection';
import { AppointmentSection } from './components/AppointmentSection';
import { ClinicExperience } from './components/ClinicExperience';
import { OpeningHoursSection } from './components/OpeningHoursSection';
import { LocationSection } from './components/LocationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomBar } from './components/MobileBottomBar';
import { AppointmentModal } from './components/AppointmentModal';

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<string>('General Consultation');

  const handleOpenBooking = (serviceName?: string) => {
    if (serviceName) {
      setSelectedService(serviceName);
    }
    setModalOpen(true);
  };

  const handleCloseBooking = () => {
    setModalOpen(false);
  };

  const handleSelectServiceForBooking = (serviceName: string) => {
    setSelectedService(serviceName);
    setModalOpen(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9F6] text-[#1A3021] font-sans selection:bg-[#1A3021] selection:text-white">
      {/* Sticky Header Navigation */}
      <Navbar onOpenBooking={handleOpenBooking} />

      {/* Main Content Area */}
      <main className="flex-grow">
        <Hero onOpenBooking={() => handleOpenBooking()} />
        <AboutSection />
        <DoctorSection onOpenBooking={() => handleOpenBooking()} />
        <ServicesSection onSelectServiceForBooking={handleSelectServiceForBooking} />
        <AppointmentSection initialService={selectedService} />
        <ClinicExperience />
        <OpeningHoursSection onOpenBooking={() => handleOpenBooking()} />
        <LocationSection />
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer onOpenBooking={() => handleOpenBooking()} />

      {/* Mobile Fixed Bottom Navigation Bar */}
      <MobileBottomBar onOpenBooking={() => handleOpenBooking()} />

      {/* Booking Modal */}
      <AppointmentModal
        isOpen={modalOpen}
        onClose={handleCloseBooking}
        defaultService={selectedService}
      />
    </div>
  );
}

