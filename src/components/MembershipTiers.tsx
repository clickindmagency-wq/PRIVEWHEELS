import React from 'react';
import { MEMBERSHIP_TIERS } from '../data/mockData';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { TiltCard } from './TiltCard';

interface MembershipTiersProps {
  onRequestInvitation: () => void;
}

export const MembershipTiers: React.FC<MembershipTiersProps> = ({ onRequestInvitation }) => {
  return (
    <section id="membership" className="py-24 bg-[#0c0a08] relative border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>— MEMBERSHIP PLANS —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Structured Membership Plans
          </h2>

          <p className="text-[#c8bfae] text-sm font-light">
            Select the perfect fractional membership plan tailored to your travel habits and vehicle preferences.
          </p>
        </div>

        {/* Tiers Grid with 3D Tilt Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch mb-12">
          {MEMBERSHIP_TIERS.map((tier) => (
            <TiltCard
              key={tier.id}
              tiltMax={10}
              scale={1.03}
              className={`glass-prive p-8 rounded-3xl flex flex-col justify-between relative transition-all duration-300 bg-[#15110d] ${
                tier.popular
                  ? 'border-amber-400/80 shadow-[0_0_40px_rgba(212,175,55,0.25)] lg:-translate-y-2'
                  : 'border-amber-500/20 hover:border-amber-500/40'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase shadow-md flex items-center gap-1 z-30">
                  <Sparkles className="w-3 h-3" />
                  <span>Most Popular Allocation</span>
                </div>
              )}

              <div>
                <div className="text-xs uppercase tracking-widest text-amber-400 font-semibold mb-2">
                  {tier.fractionalShare}
                </div>
                <h3 className="font-display-luxury text-2xl font-bold text-white mb-2">
                  {tier.name}
                </h3>
                <p className="text-xs text-[#b8ad98] font-light mb-6">
                  {tier.tagline}
                </p>

                {/* Days Badge */}
                <div className="bg-[#1c1611] border border-amber-500/20 p-4 rounded-2xl mb-8 flex items-center justify-between">
                  <div>
                    <div className="text-2xl font-bold text-gold-gradient">{tier.daysPerYear} Days</div>
                    <div className="text-[10px] text-[#a09480] uppercase tracking-widest">Guaranteed Driving / Year</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-amber-300 font-semibold">{tier.fleetAccess}</div>
                  </div>
                </div>

                {/* Feature List */}
                <div className="space-y-3.5 mb-8">
                  {tier.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-[#d8cebc]">
                      <Check className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Pricing Note & CTA */}
              <div>
                <div className="text-[11px] text-[#a09480] text-center mb-4 italic font-serif-luxury">
                  {tier.pricingNote}
                </div>
                <button
                  onClick={onRequestInvitation}
                  className={`w-full py-3.5 rounded-full text-xs font-semibold tracking-widest uppercase transition-all flex items-center justify-center gap-2 cursor-pointer ${
                    tier.popular
                      ? 'bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black shadow-lg hover:shadow-[0_0_25px_rgba(212,175,55,0.4)]'
                      : 'bg-[#221a14] text-amber-200 hover:bg-amber-400 hover:text-black border border-amber-500/30'
                  }`}
                >
                  <span>Select {tier.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </TiltCard>
          ))}
        </div>

      </div>
    </section>
  );
};
