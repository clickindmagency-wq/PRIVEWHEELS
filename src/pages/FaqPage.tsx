import React from 'react';
import { FAQSection } from '../components/FAQSection';
import { InvitationForm } from '../components/InvitationForm';
import { ArrowLeft, HelpCircle, ShieldCheck, Download, FileText, Lock, Phone } from 'lucide-react';
import { motion } from 'motion/react';

interface FaqPageProps {
  onBackToHome: () => void;
  onRequestInvitation: (vehicleName?: string) => void;
  onDownloadBrochure: () => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({
  onBackToHome,
  onRequestInvitation,
  onDownloadBrochure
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
          PAGE: <span className="text-[#C8A045]">FAQ & LEGAL ADVISORY</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-12">
        <span className="px-4 py-1.5 rounded-full bg-[#C8A045]/15 border border-[#C8A045]/40 text-[#C8A045] text-[11px] font-bold tracking-[0.2em] uppercase mb-6 inline-block">
          TRANSPARENCY & GOVERNANCE
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Frequently Asked <span className="font-serif italic text-[#C8A045]">Questions</span>
        </h1>
        <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed max-w-3xl mx-auto">
          Complete clarity on legal contracts, insurance, booking algorithms, 5-year resale liquidation, and member vetting criteria.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={onDownloadBrochure}
            className="px-6 py-3 rounded-full bg-[#C8A045] text-black font-bold text-xs uppercase tracking-widest flex items-center gap-2 shadow-md hover:bg-[#dfb858] transition-colors"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD OFFICIAL PROSPECTUS</span>
          </button>
        </div>
      </div>

      {/* Main FAQ Component */}
      <FAQSection />

      {/* Member Vetting Criteria */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            MEMBER ELIGIBILITY & SECURITY
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            How We Vet <span className="font-serif italic text-[#C8A045]">Co-Owners</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Background Verification</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Every applicant undergoes identity and corporate background verification to ensure a homogeneous community of reputable executives and entrepreneurs.
            </p>
          </div>

          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Escrow Compliance</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Co-ownership funds are transferred exclusively via bank escrow accounts with clear KYC compliance under Indian financial regulations.
            </p>
          </div>

          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <Phone className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Dedicated Advisory Desk</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Our Bengaluru legal advisory desk is available for one-on-one calls to review draft agreements and answer specific corporate questions.
            </p>
          </div>
        </div>
      </section>

      {/* Application Form */}
      <InvitationForm initialVehicle="Mercedes-Benz S-Class" />
    </motion.div>
  );
};
