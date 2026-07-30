import React from 'react';
import { Crown, Sparkles, ArrowRight, Lock, ShieldCheck } from 'lucide-react';

interface FinalCTAProps {
  onRequestInvitation: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onRequestInvitation }) => {
  return (
    <section className="py-28 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden border-t border-amber-500/20">
      {/* Background visual spotlight */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-500/10 via-emerald-950/20 to-black"></div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        {/* Crown Icon */}
        <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mx-auto mb-8 text-amber-400 shadow-[0_0_30px_rgba(212,175,55,0.3)]">
          <Crown className="w-8 h-8" />
        </div>

        {/* Headline */}
        <h2 className="font-display-luxury text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-8 max-w-4xl mx-auto">
          Luxury Isn't About Ownership. <br />
          <span className="text-gold-gradient italic font-serif-luxury font-normal">
            It's About Access.
          </span>
        </h2>

        <p className="text-neutral-300 text-lg sm:text-xl font-light max-w-2xl mx-auto mb-12 leading-relaxed">
          Step into a world where hypercars, luxury sedans, and executive SUVs are at your command—with zero maintenance burden and 90.67% of your capital liberated.
        </p>

        {/* Button */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <button
            onClick={onRequestInvitation}
            id="final-cta-btn"
            className="w-full sm:w-auto px-10 py-5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 text-black font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-[0_0_40px_rgba(212,175,55,0.4)] hover:shadow-[0_0_60px_rgba(16,185,129,0.5)] transition-all transform hover:-translate-y-1 flex items-center justify-center gap-3"
          >
            <Sparkles className="w-4 h-4 text-black" />
            <span>Request Your Invitation</span>
            <ArrowRight className="w-4 h-4 text-black" />
          </button>
        </div>

        {/* Small Note */}
        <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 font-light">
          <Lock className="w-3.5 h-3.5 text-amber-400" />
          <span>Applications are reviewed individually. 48-hour response guarantee under strict NDA protocols.</span>
        </div>

      </div>
    </section>
  );
};
