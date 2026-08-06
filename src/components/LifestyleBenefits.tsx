import React, { useState } from 'react';
import { LIFESTYLE_BENEFITS } from '../data/mockData';
import { Flag, Utensils, Sparkles, Plane, Ticket, Headphones, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { LifestyleBenefit } from '../types';
import { TiltCard } from './TiltCard';

export const LifestyleBenefits: React.FC = () => {
  const [selectedBenefit, setSelectedBenefit] = useState<LifestyleBenefit | null>(null);

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Flag': return Flag;
      case 'Utensils': return Utensils;
      case 'Sparkles': return Sparkles;
      case 'Plane': return Plane;
      case 'Ticket': return Ticket;
      case 'Headphones': return Headphones;
      default: return Sparkles;
    }
  };

  return (
    <section id="privileges" className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-prive text-amber-300 text-xs font-medium tracking-widest uppercase mb-4 border-amber-500/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Beyond Automotive Access</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Exclusive Lifestyle <br />
            <span className="text-gold-gradient italic font-serif-luxury font-normal">
              Member Privileges
            </span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
            Your Privé Titanium Pass opens doors far beyond the garage. Enjoy curated access to private golf sanctuaries, Michelin tables, aviation aprons, and VIP cultural galas worldwide.
          </p>
        </div>

        {/* Benefits Grid with 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {LIFESTYLE_BENEFITS.map((benefit) => {
            const Icon = getIcon(benefit.iconName);

            return (
              <TiltCard
                key={benefit.id}
                tiltMax={8}
                scale={1.03}
                style={{ cursor: 'pointer' }}
                className="glass-prive rounded-2xl overflow-hidden group border-white/10 flex flex-col justify-between bg-[#15110d]"
              >
                <div onClick={() => setSelectedBenefit(benefit)}>
                  {/* Card Image Cover */}
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={benefit.image}
                      alt={benefit.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent"></div>
                    
                    {/* Icon Badge */}
                    <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-black/80 border border-amber-500/30 backdrop-blur-md flex items-center justify-center text-amber-400">
                      <Icon className="w-5 h-5" />
                    </div>

                    <div className="absolute bottom-3 left-4 right-4 text-xs font-semibold text-emerald-400 uppercase tracking-widest">
                      {benefit.tagline}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h3 className="font-display-luxury text-xl font-bold text-white mb-2 group-hover:text-amber-300 transition-colors">
                      {benefit.title}
                    </h3>
                    <p className="text-xs text-neutral-400 font-light leading-relaxed mb-4 line-clamp-3">
                      {benefit.description}
                    </p>
                  </div>
                </div>

                <div
                  onClick={() => setSelectedBenefit(benefit)}
                  className="px-6 pb-6 pt-0 flex items-center justify-between text-xs font-semibold text-amber-400 cursor-pointer"
                >
                  <span>Explore Privilege Details</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Modal for Benefit Detail */}
        {selectedBenefit && (
          <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
            <div className="glass-prive rounded-3xl max-w-2xl w-full p-8 border-amber-500/40 relative overflow-hidden max-h-[90vh] overflow-y-auto">
              <button
                onClick={() => setSelectedBenefit(null)}
                className="absolute top-6 right-6 text-neutral-400 hover:text-white p-2 rounded-full bg-white/5"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  {React.createElement(getIcon(selectedBenefit.iconName), { className: 'w-5 h-5' })}
                </div>
                <div>
                  <span className="text-xs text-emerald-400 uppercase tracking-widest font-semibold">{selectedBenefit.tagline}</span>
                  <h3 className="font-display-luxury text-2xl font-bold text-white">{selectedBenefit.title}</h3>
                </div>
              </div>

              <p className="text-sm text-neutral-300 leading-relaxed mb-6 font-light">
                {selectedBenefit.description}
              </p>

              <div className="bg-zinc-900/80 border border-white/10 p-5 rounded-2xl mb-6">
                <h4 className="text-xs uppercase tracking-widest text-amber-300 font-bold mb-4">
                  Privilege Details & Guarantee:
                </h4>
                <div className="space-y-3">
                  {selectedBenefit.privilegeDetails.map((detail, idx) => (
                    <div key={idx} className="flex items-start gap-3 text-xs text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                      <span>{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => setSelectedBenefit(null)}
                className="w-full py-3 rounded-full bg-amber-400 text-black font-semibold text-xs tracking-widest uppercase hover:bg-amber-300 transition-colors"
              >
                Close Privilege Guide
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
