import React from 'react';
import { DollarSign, TrendingDown, ShieldCheck, Clock, Crown } from 'lucide-react';

export const PriveAdvantage: React.FC = () => {
  const advantages = [
    {
      title: 'Cost-Effective',
      desc: 'Luxury without financial burden.',
      icon: DollarSign
    },
    {
      title: 'Zero Depreciation',
      desc: 'No loss in value over time.',
      icon: TrendingDown
    },
    {
      title: 'All-Inclusive',
      desc: 'Maintenance, insurance, and taxes covered.',
      icon: ShieldCheck
    },
    {
      title: 'Flexible Access',
      desc: 'Choose your car, your time.',
      icon: Clock
    },
    {
      title: 'Exclusive Perks',
      desc: 'Special events, priority booking & more.',
      icon: Crown
    }
  ];

  return (
    <section id="privileges" className="py-24 bg-[#0c0a08] relative border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header matching screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span>— WHY CHOOSE US —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            The Privé Wheels Advantage
          </h2>
        </div>

        {/* 5 Cards Row matching screenshot */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {advantages.map((adv, i) => {
            const Icon = adv.icon;
            return (
              <div
                key={i}
                className="glass-prive p-6 rounded-2xl border-amber-500/20 text-center bg-[#15110d] hover:border-amber-400/40 hover:-translate-y-1 transition-all flex flex-col items-center justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 mx-auto">
                    <Icon className="w-6 h-6" />
                  </div>

                  <h3 className="font-display-luxury text-lg font-bold text-white mb-2">
                    {adv.title}
                  </h3>

                  <p className="text-xs text-[#b8ad98] font-light leading-relaxed">
                    {adv.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
