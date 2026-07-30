import React from 'react';
import { UserCheck, CreditCard, Calendar, Car } from 'lucide-react';

interface HowItWorksProps {
  onRequestInvitation: () => void;
}

export const HowItWorks: React.FC<HowItWorksProps> = ({ onRequestInvitation }) => {
  const steps = [
    {
      num: '01',
      title: 'Choose Your Membership',
      desc: 'Select a plan that fits your needs – whether you need flexibility or exclusive access to premium cars.',
      icon: UserCheck
    },
    {
      num: '02',
      title: 'Make the Payment',
      desc: 'Complete your enrollment with a secure and simple payment process.',
      icon: CreditCard
    },
    {
      num: '03',
      title: 'Schedule Your Time',
      desc: 'Reserve your dream car in advance and choose your preferred time.',
      icon: Calendar
    },
    {
      num: '04',
      title: 'Drive & Enjoy',
      desc: 'Pick up your car and enjoy a luxurious driving experience tailored to you.',
      icon: Car
    }
  ];

  return (
    <section id="how-it-works" className="py-24 bg-[#0d0b09] relative border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Matching Screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span>— HOW IT WORKS —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Simple Steps to Drive Luxury
          </h2>
        </div>

        {/* 4 Connected Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Subtle Dotted Connector Line behind steps on desktop */}
          <div className="hidden lg:block absolute top-12 left-1/8 right-1/8 h-0.5 border-t-2 border-dashed border-amber-500/20 z-0"></div>

          {steps.map((step) => {
            const Icon = step.icon;

            return (
              <div
                key={step.num}
                className="glass-prive p-8 rounded-2xl border-amber-500/20 text-center relative z-10 flex flex-col items-center bg-[#15110d] hover:border-amber-400/40 transition-all"
              >
                {/* Step Circle Badge */}
                <div className="w-16 h-16 rounded-full bg-[#201812] border border-amber-500/40 flex items-center justify-center text-amber-300 mb-6 shadow-[0_0_20px_rgba(212,175,55,0.15)]">
                  <Icon className="w-7 h-7" />
                </div>

                {/* Step Number Tag */}
                <div className="text-xs font-bold font-mono text-amber-400 mb-2 tracking-widest uppercase">
                  Step {step.num}
                </div>

                {/* Step Title */}
                <h3 className="font-display-luxury text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>

                {/* Step Description */}
                <p className="text-xs text-[#b8ad98] font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
};
