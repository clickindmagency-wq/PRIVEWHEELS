import React, { useState } from 'react';
import { FAQ_DATA } from '../data/mockData';
import { HelpCircle, ChevronDown } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faqs" className="py-24 bg-[#0d0b09] relative border-t border-amber-900/20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span>— FREQUENTLY ASKED QUESTIONS —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Clarity & Membership Advisory
          </h2>

          <p className="text-[#c8bfae] text-sm font-light leading-relaxed">
            Everything you need to know about fractional equity, concierge delivery, insurance coverage, and member vetting.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-4">
          {FAQ_DATA.map((faq, idx) => {
            const isOpen = openIndex === idx;

            return (
              <div
                key={idx}
                className={`glass-prive rounded-2xl overflow-hidden border transition-all duration-300 bg-[#15110d] ${
                  isOpen ? 'border-amber-400/60 shadow-[0_0_20px_rgba(212,175,55,0.12)]' : 'border-amber-500/20 hover:border-amber-500/40'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                >
                  <span className="font-display-luxury text-lg font-bold text-white">
                    {faq.question}
                  </span>
                  <div className={`w-8 h-8 rounded-full border flex items-center justify-center flex-shrink-0 transition-transform duration-300 ${
                    isOpen ? 'bg-amber-400 text-black border-amber-400 rotate-180' : 'border-amber-500/30 text-amber-300'
                  }`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-6 pb-6 pt-0 text-xs text-[#c8bfae] font-light leading-relaxed border-t border-amber-500/10 mt-2">
                    <p className="pt-4">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Advisory Note */}
        <div className="mt-12 text-center text-xs text-[#a09480] font-light">
          Have a bespoke inquiry regarding corporate fractional accounts or family office fleet pools?{' '}
          <a href="#contact" className="text-amber-300 underline font-medium hover:text-amber-200">
            Submit a private advisory inquiry
          </a>.
        </div>

      </div>
    </section>
  );
};
