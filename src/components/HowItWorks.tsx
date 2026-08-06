import React from 'react';
import { Car, Users, CalendarCheck, ShieldCheck, Coins, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface HowItWorksProps {
  onRequestInvitation: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestInvitation }) => {
  const steps = [
    {
      num: 1,
      title: 'Choose Your Car',
      desc: 'Pick from our curated collection of luxury sedans & SUVs (Mercedes S-Class, BMW 7 Series, Range Rover, Porsche).',
      details: ['9.33% Share Contribution', 'Complimentary White-Glove Concierge'],
      icon: Car
    },
    {
      num: 2,
      title: 'Join 12-Member Group',
      desc: 'Co-own the car with 11 vetted executives & entrepreneurs through a legal LLC/SPV agreement.',
      details: ['Transparent Escrow Account', 'Institutional Governance'],
      icon: Users
    },
    {
      num: 3,
      title: 'Book Through App',
      desc: 'Reserve your dates via smart calendar app (up to 45 days per year, 15 days maximum per single booking).',
      details: ['Fair-Use Guarantee Algorithm', 'Guaranteed Weekend Quota'],
      icon: CalendarCheck
    },
    {
      num: 4,
      title: 'We Manage Everything',
      desc: 'Uniformed executive driver, zero-dep insurance, doorstep valet delivery, maintenance & luxury detailing included.',
      details: ['Doorstep Delivery & Pickup', 'Zero Out-of-Pocket Maintenance'],
      icon: ShieldCheck
    },
    {
      num: 5,
      title: 'Resale After 5 Years',
      desc: 'After 5 years of hassle-free ownership, the car is sold and 100% of market resale value is distributed back to co-owners.',
      details: ['Equity Capital Returned', 'Option to Upgrade to New Fleet'],
      icon: Coins
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-gradient-to-b from-[#141620] via-[#171a26] to-[#151824] relative overflow-hidden border-b border-white/10">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#C8A045]/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C8A045]/5 blur-[150px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            THE FRACTIONAL CO-OWNERSHIP MODEL
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            5 Simple Steps to <span className="font-serif italic font-normal text-[#C8A045]">Executive Access</span>
          </h2>
          <p className="text-neutral-300 text-sm sm:text-base font-light leading-relaxed">
            A frictionless, legal, and fully managed framework designed for high-net-worth individuals.
          </p>
        </div>

        {/* Steps Container: Desktop 5-Grid & Mobile Compact 5-Column Row in Single Section */}
        
        {/* Mobile View: Compact 5-Step Single Section Grid */}
        <div className="md:hidden grid grid-cols-5 gap-1.5 mb-10">
          {steps.map((step) => {
            const IconComp = step.icon;
            return (
              <div
                key={step.num}
                className="bg-[#202434] border border-[#C8A045]/40 rounded-xl p-2.5 flex flex-col items-center text-center justify-between min-h-[170px] shadow-md"
              >
                <div className="flex flex-col items-center">
                  <span className="text-xs font-bold font-mono text-[#C8A045] mb-1">0{step.num}</span>
                  <div className="w-7 h-7 rounded-lg bg-[#C8A045]/20 border border-[#C8A045]/50 flex items-center justify-center text-[#C8A045] mb-2">
                    <IconComp className="w-3.5 h-3.5" />
                  </div>
                  <h3 className="text-[10px] font-bold text-white leading-tight mb-1.5">
                    {step.title}
                  </h3>
                </div>

                <div className="text-[9px] text-neutral-300 font-light leading-tight">
                  {step.details[0]}
                </div>
              </div>
            );
          })}
        </div>

        {/* Tablet & Desktop View: 5-Grid */}
        <div className="hidden md:grid grid-cols-5 gap-6 mb-16">
          {steps.map((step, idx) => {
            const IconComp = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-[#202434] border border-[#C8A045]/30 hover:border-[#C8A045] rounded-2xl p-6 relative flex flex-col justify-between shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_15px_35px_rgba(200,160,69,0.2)] transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-bold font-mono text-[#C8A045]">0{step.num}</span>
                    <div className="w-10 h-10 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045] group-hover:scale-110 transition-transform">
                      <IconComp className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2 group-hover:text-[#C8A045] transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-xs text-neutral-300 font-light leading-relaxed mb-4">
                    {step.desc}
                  </p>
                </div>

                <div className="space-y-1.5 pt-3 border-t border-white/10 text-[11px] text-neutral-300">
                  {step.details.map((detail, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-1.5 text-[#C8A045]">
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      <span className="text-neutral-300 text-[10px]">{detail}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <button
            onClick={onRequestInvitation}
            className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#C8A045] via-[#dfb858] to-[#ab8428] text-black font-bold text-xs uppercase tracking-widest shadow-[0_0_25px_rgba(200,160,69,0.35)] hover:shadow-[0_0_35px_rgba(200,160,69,0.6)] transition-all transform hover:-translate-y-0.5"
          >
            EXPLORE FRACTIONAL MEMBERSHIP
          </button>
        </div>

      </div>
    </section>
  );
};
