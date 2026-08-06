import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { HowItWorks } from './components/HowItWorks';
import { FleetSlider } from './components/FleetSlider';
import { ValueCalculator } from './components/ValueCalculator';
import { WeTakeCareOfEverything } from './components/WeTakeCareOfEverything';
import { FAQSection } from './components/FAQSection';
import { FinalCTA } from './components/FinalCTA';
import { InvitationForm } from './components/InvitationForm';
import { Footer } from './components/Footer';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { BookingCalendarModal } from './components/BookingCalendarModal';
import { MemberLoginModal } from './components/MemberLoginModal';
import { BrochureModal } from './components/BrochureModal';
import { MobileBottomBar } from './components/MobileBottomBar';
import { FloatingConcierge } from './components/FloatingConcierge';
import { Vehicle } from './types';

export default function App() {
  const [selectedVehicleForModal, setSelectedVehicleForModal] = useState<Vehicle | null>(null);
  const [selectedVehicleForForm, setSelectedVehicleForForm] = useState<string>('Mercedes-Benz S-Class');
  
  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);

  // Navigation tab state
  const [activeTab, setActiveTab] = useState('home');

  const handleRequestInvitation = (preferredVehicle?: string) => {
    if (preferredVehicle) {
      setSelectedVehicleForForm(preferredVehicle);
    }
    const formEl = document.getElementById('invitation-form') || document.getElementById('contact');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0a0b0d] text-white selection:bg-[#C8A045] selection:text-black font-sans antialiased pb-16 lg:pb-0">
      
      {/* 1. Sticky Navigation Header */}
      <Navbar
        onRequestInvitation={handleRequestInvitation}
        onOpenCalculator={() => {
          const el = document.getElementById('calculator');
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
        onOpenLogin={() => setLoginModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area */}
      <main>
        {/* 2. Hero Section */}
        <Hero
          onRequestInvitation={() => handleRequestInvitation()}
          onDownloadBrochure={() => setBrochureModalOpen(true)}
        />

        {/* 3. How It Works (5 Simple Steps Timeline) */}
        <HowItWorks
          onRequestInvitation={() => handleRequestInvitation()}
        />

        {/* 4. Available Cars Grid / Fleet */}
        <FleetSlider
          onSelectVehicleForModal={(vehicle) => setSelectedVehicleForModal(vehicle)}
          onRequestInvitationForVehicle={(vehName) => handleRequestInvitation(vehName)}
        />

        {/* 5. Why PriveWheels + Membership Calculator */}
        <ValueCalculator
          onRequestInvitation={(vehName) => handleRequestInvitation(vehName)}
        />

        {/* 6. We Take Care of Everything (7 Service Pillars) */}
        <WeTakeCareOfEverything />

        {/* 7. Why Trust Us + FAQ Section */}
        <FAQSection />

        {/* 8. Final CTA Banner */}
        <FinalCTA
          onRequestInvitation={() => handleRequestInvitation()}
          onDownloadBrochure={() => setBrochureModalOpen(true)}
        />

        {/* 9. Application / Reservation Form */}
        <InvitationForm
          initialVehicle={selectedVehicleForForm}
        />
      </main>

      {/* 10. Luxury Footer */}
      <Footer />

      {/* Floating Concierge Chat */}
      <FloatingConcierge
        onRequestInvitation={() => handleRequestInvitation()}
      />

      {/* Mobile Floating Bottom Bar */}
      <MobileBottomBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenBooking={() => setBookingModalOpen(true)}
        onOpenLogin={() => setLoginModalOpen(true)}
      />

      {/* Modals */}
      {selectedVehicleForModal && (
        <VehicleDetailModal
          vehicle={selectedVehicleForModal}
          onClose={() => setSelectedVehicleForModal(null)}
          onRequestInvitation={(vehName) => handleRequestInvitation(vehName)}
        />
      )}

      {bookingModalOpen && (
        <BookingCalendarModal
          onClose={() => setBookingModalOpen(false)}
          onRequestReservation={(vehName) => handleRequestInvitation(vehName)}
        />
      )}

      {loginModalOpen && (
        <MemberLoginModal
          onClose={() => setLoginModalOpen(false)}
          onRequestMembership={() => handleRequestInvitation()}
        />
      )}

      {brochureModalOpen && (
        <BrochureModal
          onClose={() => setBrochureModalOpen(false)}
        />
      )}

    </div>
  );
}
