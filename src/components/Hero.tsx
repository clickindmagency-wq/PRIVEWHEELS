import React from 'react';
import { ArrowRight, Download, Percent, Calendar, ShieldCheck, Star } from 'lucide-react';

interface HeroProps {
  onRequestInvitation: () => void;
  onDownloadBrochure: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestInvitation, onDownloadBrochure }) => {
  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-20 flex items-center justify-center overflow-hidden bg-gradient-to-b from-[#181b28] via-[#141620] to-[#12141c]">
      {/* Background Hero Image with Dark Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=2000"
          alt="Luxury Black Mercedes S-Class with Chauffeur at Villa"
          className="w-full h-full object-cover object-center opacity-30 scale-105 transition-transform duration-1000"
        />
        {/* Cinematic Radial and Linear Dark Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#12141c] via-[#141620]/80 to-[#181b28]/90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#12141c] via-transparent to-[#12141c]" />
      </div>

      {/* Decorative Gold Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#C8A045]/20 blur-[130px] rounded-full pointer-events-none z-0" />

      {/* Main Content Container */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-8">
        
        {/* Exclusive Invitation Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#161410] border border-[#C8A045]/40 backdrop-blur-md mb-8 shadow-[0_0_20px_rgba(200,160,69,0.15)]">
          <span className="w-2 h-2 rounded-full bg-[#C8A045] animate-pulse" />
          <span className="text-[11px] sm:text-xs font-semibold tracking-[0.2em] uppercase text-[#C8A045]">
            India's First Chauffeur-Driven Fractional Ownership
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-bold text-white tracking-tight leading-[1.1] mb-6">
          Luxury Ownership.
          <br />
          <span className="font-serif italic font-normal text-transparent bg-clip-text bg-gradient-to-r from-[#e6c265] via-[#C8A045] to-[#997722]">
            Without the Full Cost.
          </span>
        </h1>

        {/* Subheadline */}
        <p className="max-w-3xl mx-auto text-base sm:text-xl text-neutral-300 font-light leading-relaxed mb-10">
          Join a <span className="text-white font-semibold">12-member ownership group</span> and enjoy premium chauffeur-driven cars for <span className="text-[#C8A045] font-semibold">45 days every year</span> at just <span className="text-white font-semibold">9.33% of the vehicle value</span>.
        </p>

        {/* CTAs Row */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <button
            onClick={onRequestInvitation}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-[#C8A045] via-[#dfb858] to-[#ab8428] text-black font-bold text-sm tracking-widest uppercase shadow-[0_0_30px_rgba(200,160,69,0.4)] hover:shadow-[0_0_40px_rgba(200,160,69,0.7)] transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
          >
            <span>RESERVE MEMBERSHIP</span>
            <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={onDownloadBrochure}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-black/60 border border-[#C8A045]/50 text-white hover:text-[#C8A045] hover:border-[#C8A045] font-semibold text-sm tracking-widest uppercase transition-all backdrop-blur-md flex items-center justify-center gap-2"
          >
            <Download className="w-4 h-4 text-[#C8A045]" />
            <span>DOWNLOAD BROCHURE</span>
          </button>
        </div>

        {/* Framed 3 Key Stats Row (matching exact mobile screenshot framed card) */}
        <div className="max-w-4xl mx-auto bg-[#121317]/90 border border-[#C8A045]/30 rounded-2xl p-4 sm:p-6 backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
          <div className="grid grid-cols-3 divide-x divide-[#C8A045]/20">
            
            {/* Stat 1: 9.33% */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-2 sm:px-6 py-2">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center shrink-0">
                <Percent className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8A045]" />
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                  9.33<span className="text-[#C8A045] text-base sm:text-xl">%</span>
                </div>
                <div className="text-[9px] sm:text-xs text-neutral-400 uppercase tracking-wider font-medium">
                  Initial Contribution
                </div>
              </div>
            </div>

            {/* Stat 2: 45 Days */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-2 sm:px-6 py-2">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8A045]" />
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                  45 <span className="text-[#C8A045] text-base sm:text-xl">Days</span>
                </div>
                <div className="text-[9px] sm:text-xs text-neutral-400 uppercase tracking-wider font-medium">
                  Every Year
                </div>
              </div>
            </div>

            {/* Stat 3: 5 Year Membership */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 px-2 sm:px-6 py-2">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center shrink-0">
                <Star className="w-4 h-4 sm:w-5 sm:h-5 text-[#C8A045]" />
              </div>
              <div className="text-center sm:text-left">
                <div className="text-xl sm:text-3xl font-bold text-white tracking-tight">
                  5 <span className="text-[#C8A045] text-base sm:text-xl">Years</span>
                </div>
                <div className="text-[9px] sm:text-xs text-neutral-400 uppercase tracking-wider font-medium">
                  Membership Tenure
                </div>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
