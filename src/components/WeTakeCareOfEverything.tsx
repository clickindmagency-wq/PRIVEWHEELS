import React from 'react';
import { ShieldCheck, Wrench, UserCheck, FileText, Sparkles, LifeBuoy, Headphones } from 'lucide-react';

export const WeTakeCareOfEverything: React.FC = () => {
  const pillars = [
    {
      title: 'Insurance Covered',
      desc: 'Zero-depreciation comprehensive insurance policy fully managed.',
      icon: ShieldCheck
    },
    {
      title: 'Maintenance & Servicing',
      desc: '100% routine servicing, repairs, and OEM maintenance covered.',
      icon: Wrench
    },
    {
      title: 'Chauffeur Included',
      desc: 'Background-verified, uniformed executive drivers at your call.',
      icon: UserCheck
    },
    {
      title: 'Road Tax & Legal Docs',
      desc: 'All state road taxes, registration, and paperwork pre-cleared.',
      icon: FileText
    },
    {
      title: 'Cleaning & Detailing',
      desc: 'Bespoke interior sanitization and exterior ceramic gloss polish before every delivery.',
      icon: Sparkles
    },
    {
      title: 'Roadside Assistance',
      desc: '24/7 breakdown recovery and instant luxury replacement vehicle guarantee.',
      icon: LifeBuoy
    },
    {
      title: 'Concierge Services',
      desc: 'Personal WhatsApp relationship manager for instant booking & special requests.',
      icon: Headphones
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-[#151724] via-[#181a28] to-[#141622] relative overflow-hidden border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            100% HASSLE-FREE MOBILITY
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
            We Take Care of <span className="font-serif italic font-normal text-[#C8A045]">Everything</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light mt-2">
            You simply step into your luxury car. We handle all operational responsibilities.
          </p>
        </div>

        {/* 7 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((pillar, idx) => {
            const IconComponent = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-[#121317] border border-[#C8A045]/20 hover:border-[#C8A045]/60 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col items-start"
              >
                <div className="w-12 h-12 rounded-xl bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045] mb-5">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-white mb-2">{pillar.title}</h3>
                <p className="text-xs text-neutral-400 font-light leading-relaxed">{pillar.desc}</p>
              </div>
            );
          })}

          {/* Special 8th Card: White Glove Promise */}
          <div className="bg-gradient-to-br from-[#181922] to-[#121317] border-2 border-[#C8A045] rounded-2xl p-6 flex flex-col justify-between shadow-[0_0_25px_rgba(200,160,69,0.2)]">
            <div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C8A045] mb-2 block">
                WHITE-GLOVE PROMISE
              </span>
              <h3 className="text-lg font-bold text-white mb-2">Zero Ownership Stress</h3>
              <p className="text-xs text-neutral-300 font-light leading-relaxed">
                Experience pure luxury driving with absolute zero administrative overhead.
              </p>
            </div>
            <div className="text-xs font-semibold text-[#C8A045] tracking-wider uppercase pt-4">
              GUARANTEED BY PRIVEWHEELS
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
