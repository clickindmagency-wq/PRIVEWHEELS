import React from 'react';
import { Car, Users, CalendarCheck, ShieldCheck, Coins } from 'lucide-react';

interface HowItWorksProps {
  onRequestInvitation: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestInvitation }) => {
  const steps = [
    {
      num: 1,
      title: 'Choose Your Car',
      desc: 'Pick from our curated collection of luxury cars',
      icon: Car
    },
    {
      num: 2,
      title: 'Join 12-Member Group',
      desc: 'Co-own the car with 11 like-minded members',
      icon: Users
    },
    {
      num: 3,
      title: 'Book Through App',
      desc: 'Book up to 60 days in advance (Max 15 days at a stretch)',
      icon: CalendarCheck
    },
    {
      num: 4,
      title: 'We Manage Everything',
      desc: 'Chauffeur, insurance, maintenance & detailing',
      icon: ShieldCheck
    },
    {
      num: 5,
      title: 'Resale After 5 Years',
      desc: 'Car is sold and proceeds shared among 12 members',
      icon: Coins
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0a0b0d] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-[#C8A045]/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            5 Simple Steps to <span className="font-serif italic font-normal text-[#C8A045]">Luxury Access</span>
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base font-light">
            A frictionless, fully managed path from reservation to effortless driving.
          </p>
        </div>

        {/* 5 Steps Timeline Grid (Desktop Horizontal, Mobile Scroll/Stack) */}
        <div className="relative">
          
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-[2px] border-t-2 border-dashed border-[#C8A045]/30 z-0" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-4 relative z-10">
            {steps.map((step) => {
              const IconComp = step.icon;
              return (
                <div
                  key={step.num}
                  className="bg-[#121317] border border-[#C8A045]/20 hover:border-[#C8A045]/60 rounded-2xl p-6 text-center flex flex-col items-center group transition-all duration-300 hover:-translate-y-1 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  {/* Number Badge with Icon */}
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full bg-[#1c1d24] border-2 border-[#C8A045] flex items-center justify-center text-[#C8A045] shadow-[0_0_20px_rgba(200,160,69,0.25)] group-hover:scale-110 group-hover:bg-[#C8A045] group-hover:text-black transition-all">
                      <IconComp className="w-7 h-7" />
                    </div>
                    {/* Top Pill Step Number */}
                    <div className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#C8A045] text-black font-bold text-xs flex items-center justify-center border-2 border-[#121317] shadow-md">
                      {step.num}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-base font-bold text-white mb-2 group-hover:text-[#C8A045] transition-colors">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-neutral-400 font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Guarantee Banner */}
        <div className="mt-16 bg-gradient-to-r from-[#14151a] via-[#1a1c24] to-[#14151a] border border-[#C8A045]/30 rounded-2xl p-6 text-center max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-left">
            <h4 className="text-sm font-bold text-white">Approximate 50–55% Resale Proceeds Returned</h4>
            <p className="text-xs text-neutral-400 font-light mt-0.5">
              At the 5-year tenure completion, vehicle liquidation proceeds are shared equally among all 12 co-owners.
            </p>
          </div>
          <button
            onClick={onRequestInvitation}
            className="px-6 py-2.5 rounded-full bg-[#C8A045] text-black font-bold text-xs tracking-wider uppercase shrink-0 hover:bg-[#dfb858] transition-colors"
          >
            START YOUR APPLICATION
          </button>
        </div>

      </div>
    </section>
  );
};
