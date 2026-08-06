import React from 'react';
import { HowItWorks } from '../components/HowItWorks';
import { ExperientialPeriod } from '../components/ExperientialPeriod';
import { WeTakeCareOfEverything } from '../components/WeTakeCareOfEverything';
import { InvitationForm } from '../components/InvitationForm';
import { ShieldCheck, ArrowLeft, CheckCircle2, FileText, Lock, Users, Coins } from 'lucide-react';
import { motion } from 'motion/react';

interface HowItWorksPageProps {
  onBackToHome: () => void;
  onRequestInvitation: (vehicleName?: string) => void;
}

export const HowItWorksPage: React.FC<HowItWorksPageProps> = ({
  onBackToHome,
  onRequestInvitation
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-28 pb-16 bg-gradient-to-b from-[#161824] via-[#1a1d2a] to-[#141622] min-h-screen text-white"
    >
      {/* Top Banner & Breadcrumb Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 border-b border-white/10 flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C8A045] hover:text-white transition-colors bg-[#202434] px-4 py-2 rounded-full border border-[#C8A045]/30"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME</span>
        </button>

        <div className="text-xs text-neutral-400 font-mono uppercase tracking-widest">
          PAGE: <span className="text-[#C8A045]">HOW IT WORKS</span>
        </div>
      </div>

      {/* Hero Page Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-16">
        <span className="px-4 py-1.5 rounded-full bg-[#C8A045]/15 border border-[#C8A045]/40 text-[#C8A045] text-[11px] font-bold tracking-[0.2em] uppercase mb-6 inline-block">
          DEEP DIVE ARCHITECTURE
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          The Science of <span className="font-serif italic text-[#C8A045]">Smart Ownership</span>
        </h1>
        <p className="text-neutral-300 text-base sm:text-xl font-light leading-relaxed max-w-3xl mx-auto">
          Privé Wheels replaces high capital lockup and heavy depreciation with legally structured 1/12th fractional equity, professional chauffeur ops, and guaranteed 5-year liquidation proceeds.
        </p>
      </div>

      {/* Main How It Works Component */}
      <HowItWorks onRequestInvitation={onRequestInvitation} />

      {/* Experiential Period Section */}
      <ExperientialPeriod onRequestInvitation={onRequestInvitation} />

      {/* Deep Dive Legal & SPV Structure Cards */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            LEGAL & FINANCIAL STRUCTURE
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Institutional Escrow & <span className="font-serif italic text-[#C8A045]">SPV Governance</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <FileText className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">LLC / SPV Registration</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Every vehicle is held under a dedicated Special Purpose Vehicle (SPV) registered in India. Co-owners hold official fractional shares equal to 9.33% voting equity.
            </p>
          </div>

          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Escrow Bank Protection</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              All member funds and annual maintenance charges are deposited directly into a Tier-1 Indian Escrow Bank account managed by an independent legal trustee.
            </p>
          </div>

          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <Coins className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">5-Year Liquidation Guaranteed</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              At month 60, the car is auctioned or liquidated through verified luxury buyers, returning ~50–55% of resale capital directly back to the 12 members.
            </p>
          </div>
        </div>
      </section>

      {/* We Take Care of Everything */}
      <WeTakeCareOfEverything />

      {/* Bottom CTA Application Form */}
      <InvitationForm initialVehicle="Mercedes-Benz S-Class" />
    </motion.div>
  );
};
