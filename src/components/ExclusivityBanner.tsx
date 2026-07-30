import React, { useState } from 'react';
import { Lock, Crown, ShieldCheck, ArrowRight, UserCheck, AlertCircle, CheckCircle2 } from 'lucide-react';

interface ExclusivityBannerProps {
  onRequestInvitation: () => void;
  onOpenStatusCheck: () => void;
}

export const ExclusivityBanner: React.FC<ExclusivityBannerProps> = ({ onRequestInvitation, onOpenStatusCheck }) => {
  return (
    <section id="concept" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      {/* Decorative emerald glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 bg-emerald-950/20 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-amber-950/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-emerald text-emerald-300 text-xs font-medium tracking-widest uppercase mb-4">
            <Lock className="w-3.5 h-3.5 text-amber-400" />
            <span>Curated Circle of Distinction</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Membership Is Strictly <br />
            <span className="text-gold-gradient italic font-serif-luxury font-normal">
              By Private Invitation Only
            </span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
            Privé Wheels does not operate as a commercial vehicle dealership or public rental agency. 
            We maintain an exclusive fractional registry capped at 120 global leaders to guarantee instantaneous vehicle allocation, pristine fleet preservation, and absolute privacy.
          </p>
        </div>

        {/* 3 Core Pillars of Exclusivity */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="glass-prive p-8 rounded-2xl glass-prive-hover relative group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 text-amber-400 group-hover:scale-110 transition-transform">
              <Crown className="w-6 h-6" />
            </div>
            <h3 className="font-display-luxury text-xl font-bold text-white mb-3">Vetted Candidate Pool</h3>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              Every applicant undergoes a discreet 48-hour vetting process by our Selection Committee. We prioritize individuals who value stewardship, prestige, and quiet luxury.
            </p>
          </div>

          <div className="glass-prive p-8 rounded-2xl glass-prive-hover relative group border-emerald-500/30">
            <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-6 text-emerald-400 group-hover:scale-110 transition-transform">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display-luxury text-xl font-bold text-white mb-3">Guaranteed Fleet Ratio</h3>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              We enforce a strict 8-to-1 member-to-vehicle cap. This ensures your chosen Rolls-Royce, Maybach, or Porsche is guaranteed ready whenever you request delivery.
            </p>
          </div>

          <div className="glass-prive p-8 rounded-2xl glass-prive-hover relative group">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-6 text-amber-400 group-hover:scale-110 transition-transform">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="font-display-luxury text-xl font-bold text-white mb-3">Global Peer Network</h3>
            <p className="text-sm text-neutral-400 font-light leading-relaxed">
              Join an international syndicate of venture founders, family offices, surgeons, and business leaders with private invitations to annual galas and racing paddocks.
            </p>
          </div>
        </div>

        {/* Live Exclusivity Metrics Bar */}
        <div className="glass-prive p-6 rounded-2xl border-amber-500/30 max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="grid grid-cols-3 gap-6 text-center md:text-left w-full md:w-auto">
            <div>
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-emerald-400">8.4%</div>
              <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-medium">Acceptance Rate</div>
            </div>
            <div className="border-x border-white/10 px-4">
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-amber-300">120 Cap</div>
              <div className="text-[10px] uppercase tracking-widest text-neutral-400 font-medium">Global Limit</div>
            </div>
            <div>
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-white">3 Spots</div>
              <div className="text-[10px] uppercase tracking-widest text-emerald-400 font-medium animate-pulse">Q3 Allocation</div>
            </div>
          </div>

          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={onRequestInvitation}
              className="w-full md:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 text-black font-semibold text-xs uppercase tracking-widest hover:from-amber-300 hover:to-amber-400 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <span>Apply For Membership</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
};
