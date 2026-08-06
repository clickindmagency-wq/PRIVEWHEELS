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

// Standalone Detailed Pages
import { HowItWorksPage } from './pages/HowItWorksPage';
import { CarsPage } from './pages/CarsPage';
import { CalculatorPage } from './pages/CalculatorPage';
import { WhyPrivePage } from './pages/WhyPrivePage';
import { FaqPage } from './pages/FaqPage';

import { AnimatePresence, motion } from 'motion/react';

export default function App() {
  const [selectedVehicleForModal, setSelectedVehicleForModal] = useState<Vehicle | null>(null);
  const [selectedVehicleForForm, setSelectedVehicleForForm] = useState<string>('Mercedes-Benz S-Class');
  
  // Modals state
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);

  // Navigation tab state (home, how-it-works, cars, calculator, why-privewheels, faq)
  const [activeTab, setActiveTab] = useState('home');

  const handleRequestInvitation = (preferredVehicle?: string) => {
    if (preferredVehicle) {
      setSelectedVehicleForForm(preferredVehicle);
    }
    // Switch to home or scroll to form
    const formEl = document.getElementById('invitation-form') || document.getElementById('contact');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      setActiveTab('home');
      setTimeout(() => {
        const el = document.getElementById('invitation-form') || document.getElementById('contact');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    }
  };

  const renderActivePage = () => {
    switch (activeTab) {
      case 'how-it-works':
        return (
          <HowItWorksPage
            onBackToHome={() => setActiveTab('home')}
            onRequestInvitation={handleRequestInvitation}
          />
        );
      case 'cars':
        return (
          <CarsPage
            onBackToHome={() => setActiveTab('home')}
            onRequestInvitation={handleRequestInvitation}
          />
        );
      case 'calculator':
        return (
          <CalculatorPage
            onBackToHome={() => setActiveTab('home')}
            onRequestInvitation={handleRequestInvitation}
          />
        );
      case 'why-privewheels':
        return (
          <WhyPrivePage
            onBackToHome={() => setActiveTab('home')}
            onRequestInvitation={handleRequestInvitation}
          />
        );
      case 'faq':
        return (
          <FaqPage
            onBackToHome={() => setActiveTab('home')}
            onRequestInvitation={handleRequestInvitation}
            onDownloadBrochure={() => setBrochureModalOpen(true)}
          />
        );
      case 'home':
      default:
        return (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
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
          </motion.div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#141624] text-white selection:bg-[#C8A045] selection:text-black font-sans antialiased pb-16 lg:pb-0">
      
      {/* 1. Sticky Navigation Header with Top Animated Bar */}
      <Navbar
        onRequestInvitation={handleRequestInvitation}
        onOpenCalculator={() => setActiveTab('calculator')}
        onOpenLogin={() => setLoginModalOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      {/* Main Content Area with Page Transitions */}
      <main className="relative">
        <AnimatePresence mode="wait">
          {renderActivePage()}
        </AnimatePresence>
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

