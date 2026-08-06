import React from 'react';
import { Crown, ArrowRight, Download, ShieldCheck } from 'lucide-react';

interface FinalCTAProps {
  onRequestInvitation: () => void;
  onDownloadBrochure: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onRequestInvitation, onDownloadBrochure }) => {
  return (
    <section className="py-24 bg-gradient-to-b from-[#141624] via-[#171a28] to-[#121420] relative overflow-hidden border-b border-white/10">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-[#C8A045]/15 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Crown Icon */}
        <div className="w-16 h-16 rounded-2xl bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center mx-auto mb-8 text-[#C8A045] shadow-[0_0_30px_rgba(200,160,69,0.3)]">
          <Crown className="w-8 h-8" />
        </div>

        {/* Headline */}
        <h2 className="text-3xl sm:text-5xl md:text-6xl font-bold text-white tracking-tight leading-[1.1] mb-6">
          Luxury Isn't About Sole Ownership. <br />
          <span className="font-serif italic font-normal text-[#C8A045]">
            It's About Smart Access.
          </span>
        </h2>

        <p className="text-neutral-300 text-sm sm:text-lg font-light max-w-2xl mx-auto mb-10 leading-relaxed">
          Ready to experience executive luxury the smart way? Reserve your membership today in a 12-member ownership group. Limited seats available per car.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button
            onClick={onRequestInvitation}
            className="w-full sm:w-auto px-9 py-4 rounded-full bg-gradient-to-r from-[#C8A045] via-[#dfb858] to-[#ab8428] text-black font-bold text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_35px_rgba(200,160,69,0.4)] hover:shadow-[0_0_50px_rgba(200,160,69,0.7)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2"
          >
            <span>RESERVE MEMBERSHIP TODAY</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>

          <button
            onClick={onDownloadBrochure}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/60 border border-[#C8A045]/50 text-white hover:text-[#C8A045] font-semibold text-xs sm:text-sm uppercase tracking-widest transition-all flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-[#C8A045]" />
            <span>DOWNLOAD BROCHURE</span>
          </button>
        </div>

        {/* Security / Vetting Note */}
        <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 font-light">
          <ShieldCheck className="w-4 h-4 text-[#C8A045]" />
          <span>Transparent Contracts • Escrow Account • 48-Hour Application Vetting</span>
        </div>

      </div>
    </section>
  );
};
