import React from 'react';
import { Heart, Sparkles, Feather, ShieldCheck, Zap, Compass } from 'lucide-react';

export const EmotionalStory: React.FC = () => {
  return (
    <section className="py-24 bg-gradient-to-b from-black via-zinc-950 to-black relative overflow-hidden">
      {/* Subtle background glow */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-emerald-950/20 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Story Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-prive text-amber-300 text-xs font-medium tracking-widest uppercase mb-4 border-amber-500/20">
            <Heart className="w-3.5 h-3.5 text-amber-400" />
            <span>The Mindset Of Modern Luxury</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Ownership Is A Weight. <br />
            <span className="text-gold-gradient italic font-serif-luxury font-normal">
              Access Is Pure Liberation.
            </span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
            For decades, wealth was measured by what you owned and kept behind locked garage doors. Today’s discerning leaders measure luxury by freedom, variety, and effortless experiences.
          </p>
        </div>

        {/* Narrative Split Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch mb-16">
          
          {/* The Emotional Friction of Traditional Ownership */}
          <div className="glass-prive p-10 rounded-3xl border-white/10 flex flex-col justify-between bg-gradient-to-b from-zinc-900/80 to-black">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-neutral-800 border border-white/10 flex items-center justify-center text-neutral-400 mb-6">
                <Feather className="w-6 h-6" />
              </div>

              <h3 className="font-display-luxury text-2xl font-bold text-neutral-200 mb-4">
                The Old Burden: Static Ownership
              </h3>

              <div className="space-y-4 text-sm text-neutral-400 font-light leading-relaxed">
                <p>
                  You spend $400,000 on a single supercar. After the initial thrill wanes, you watch it sit in your driveway. Servicing calls, insurance renewals, and the silent ticking of depreciation create a subconscious friction.
                </p>
                <p>
                  When you travel to London, Dubai, or Saint-Tropez, your car remains stranded 5,000 miles away. You are bound to a single vehicle—even when your mood, season, or company calls for something entirely different.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-neutral-400 font-medium">
              Result: Tied capital, repetitive driving, administrative anxiety.
            </div>
          </div>

          {/* The Emotional Freedom of Privé Wheels */}
          <div className="glass-prive p-10 rounded-3xl border-emerald-500/30 flex flex-col justify-between bg-gradient-to-b from-emerald-950/30 via-zinc-950 to-black shadow-[0_0_50px_rgba(16,185,129,0.15)]">
            <div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mb-6">
                <Sparkles className="w-6 h-6" />
              </div>

              <h3 className="font-display-luxury text-2xl font-bold text-white mb-4">
                The New Way: Boundless Prestige
              </h3>

              <div className="space-y-4 text-sm text-neutral-300 font-light leading-relaxed">
                <p>
                  You step off a private flight in Geneva. Your Maybach is idling on the tarmac, pristine and chilled. In summer, you swap into a Bentley GT Convertible along Amalfi. In winter, a Range Rover SV greets your family in Aspen.
                </p>
                <p>
                  You pay only 9.33% of the asset cost. Zero servicing calls, zero depreciation headaches, 100% emotional thrill. When your tenure ends, your capital share is returned.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-emerald-500/20 text-xs text-emerald-400 font-semibold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4" />
              <span>Result: Pure prestige, fluid mobility, liberated capital.</span>
            </div>
          </div>

        </div>

        {/* 4 Emotional Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-prive p-6 rounded-2xl border-white/10">
            <div className="text-amber-400 font-bold text-lg mb-2">Zero Burden</div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              No insurance calls, servicing delays, or garage maintenance. Everything is taken care of by your personal concierge.
            </p>
          </div>

          <div className="glass-prive p-6 rounded-2xl border-white/10">
            <div className="text-amber-400 font-bold text-lg mb-2">Evolving Status</div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Drive the latest model debuts as soon as they roll out from Rolls-Royce, Ferrari, and Maybach factories.
            </p>
          </div>

          <div className="glass-prive p-6 rounded-2xl border-white/10">
            <div className="text-amber-400 font-bold text-lg mb-2">Capital Efficiency</div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Keep 90.67% of your capital deployed in high-yield investments while enjoying the full luxury vehicle lifestyle.
            </p>
          </div>

          <div className="glass-prive p-6 rounded-2xl border-white/10">
            <div className="text-amber-400 font-bold text-lg mb-2">Peer Prestige</div>
            <p className="text-xs text-neutral-400 font-light leading-relaxed">
              Connect with an international circle of founders, surgeons, and leaders at exclusive private gatherings.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
