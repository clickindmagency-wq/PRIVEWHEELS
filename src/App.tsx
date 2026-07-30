import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutUs } from './components/AboutUs';
import { FleetSlider } from './components/FleetSlider';
import { ValueCalculator } from './components/ValueCalculator';
import { HowItWorks } from './components/HowItWorks';
import { PriveAdvantage } from './components/PriveAdvantage';
import { SpecialOfferBanner } from './components/SpecialOfferBanner';
import { MembershipTiers } from './components/MembershipTiers';
import { EventsSection } from './components/EventsSection';
import { BlogSection } from './components/BlogSection';
import { FAQSection } from './components/FAQSection';
import { InvitationForm } from './components/InvitationForm';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';
import { StatusCheckModal } from './components/StatusCheckModal';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { FloatingConcierge } from './components/FloatingConcierge';
import { Vehicle } from './types';

export default function App() {
  const [selectedVehicleForModal, setSelectedVehicleForModal] = useState<Vehicle | null>(null);
  const [selectedVehicleForForm, setSelectedVehicleForForm] = useState<string>('Rolls-Royce Spectre');
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [statusCheckOpen, setStatusCheckOpen] = useState(false);

  const handleRequestInvitation = (preferredVehicle?: string) => {
    if (preferredVehicle) {
      setSelectedVehicleForForm(preferredVehicle);
    }
    const formEl = document.getElementById('contact');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0c0a08] text-[#f0eada] selection:bg-amber-400 selection:text-black font-sans antialiased">
      {/* Clean Header & Navigation */}
      <Navbar
        onRequestInvitation={() => handleRequestInvitation()}
        onOpenStatusCheck={() => setStatusCheckOpen(true)}
      />

      {/* Main Single Page Application Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onRequestInvitation={() => handleRequestInvitation()}
          onWatchExperience={() => setVideoModalOpen(true)}
        />

        {/* About Us Section */}
        <AboutUs
          onDiscoverMore={() => {
            const el = document.getElementById('value-model');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onWatchVideo={() => setVideoModalOpen(true)}
        />

        {/* Browse Cars / Fleet Collection Slider */}
        <FleetSlider
          onSelectVehicleForModal={(vehicle) => setSelectedVehicleForModal(vehicle)}
          onRequestInvitationForVehicle={(vehicleName) => handleRequestInvitation(vehicleName)}
        />

        {/* Value Model / 9.33% Financial Model */}
        <ValueCalculator
          onRequestInvitation={() => handleRequestInvitation()}
        />

        {/* How It Works (4 Simple Steps) */}
        <HowItWorks
          onRequestInvitation={() => handleRequestInvitation()}
        />

        {/* Why Choose Us / Privé Advantage */}
        <PriveAdvantage />

        {/* Special Limited Time Offer Banner */}
        <SpecialOfferBanner
          onRequestInvitation={() => handleRequestInvitation()}
        />

        {/* Membership Plans */}
        <MembershipTiers
          onRequestInvitation={() => handleRequestInvitation()}
        />

        {/* Member Events */}
        <EventsSection />

        {/* Journal & Blog */}
        <BlogSection />

        {/* FAQs */}
        <FAQSection />

        {/* Invitation / Contact Application Form */}
        <InvitationForm
          initialVehicle={selectedVehicleForForm}
        />
      </main>

      {/* Footer */}
      <Footer />

      {/* Floating Concierge Chat */}
      <FloatingConcierge
        onRequestInvitation={() => handleRequestInvitation()}
      />

      {/* Modals */}
      {videoModalOpen && (
        <VideoModal
          onClose={() => setVideoModalOpen(false)}
          onRequestInvitation={() => handleRequestInvitation()}
        />
      )}

      {statusCheckOpen && (
        <StatusCheckModal
          onClose={() => setStatusCheckOpen(false)}
        />
      )}

      {selectedVehicleForModal && (
        <VehicleDetailModal
          vehicle={selectedVehicleForModal}
          onClose={() => setSelectedVehicleForModal(null)}
          onRequestInvitation={(vehName) => handleRequestInvitation(vehName)}
        />
      )}
    </div>
  );
}
