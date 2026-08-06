import React from 'react';
import { PriveAdvantage } from '../components/PriveAdvantage';
import { AboutUs } from '../components/AboutUs';
import { LifestyleBenefits } from '../components/LifestyleBenefits';
import { SocialProof } from '../components/SocialProof';
import { EventsSection } from '../components/EventsSection';
import { EmotionalStory } from '../components/EmotionalStory';
import { InvitationForm } from '../components/InvitationForm';
import { ArrowLeft, Crown, Award, Star, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface WhyPrivePageProps {
  onBackToHome: () => void;
  onRequestInvitation: (vehicleName?: string) => void;
}

export const WhyPrivePage: React.FC<WhyPrivePageProps> = ({
  onBackToHome,
  onRequestInvitation
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-28 pb-16 bg-gradient-to-b from-[#161826] via-[#1a1d2c] to-[#141622] min-h-screen text-white"
    >
      {/* Top Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 border-b border-white/10 flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C8A045] hover:text-white transition-colors bg-[#202434] px-4 py-2 rounded-full border border-[#C8A045]/30"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME</span>
        </button>

        <div className="text-xs text-neutral-400 font-mono uppercase tracking-widest">
          PAGE: <span className="text-[#C8A045]">WHY PRIVEWHEELS & EXCLUSIVITY</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-12">
        <span className="px-4 py-1.5 rounded-full bg-[#C8A045]/15 border border-[#C8A045]/40 text-[#C8A045] text-[11px] font-bold tracking-[0.2em] uppercase mb-6 inline-block">
          EXECUTIVE BRAND PHILOSOPHY
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Why <span className="font-serif italic text-[#C8A045]">Privé Wheels?</span>
        </h1>
        <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed max-w-3xl mx-auto">
          Built for leaders who value capital efficiency, zero administrative hassle, and the prestige of driving top-tier ultra-luxury vehicles.
        </p>
      </div>

      {/* Privé Advantage Matrix */}
      <PriveAdvantage onRequestInvitation={onRequestInvitation} />

      {/* About Us & Corporate Mission */}
      <AboutUs />

      {/* Emotional Story */}
      <EmotionalStory />

      {/* Lifestyle & Corporate Executive Benefits */}
      <LifestyleBenefits onRequestInvitation={onRequestInvitation} />

      {/* Social Proof & Vetted Member Community */}
      <SocialProof />

      {/* Private Track Days & Exclusive Events */}
      <EventsSection onRequestInvitation={onRequestInvitation} />

      {/* Application Form */}
      <InvitationForm initialVehicle="Mercedes-Benz S-Class" />
    </motion.div>
  );
};
