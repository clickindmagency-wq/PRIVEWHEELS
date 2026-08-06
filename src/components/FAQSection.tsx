import React, { useState } from 'react';
import { FAQ_DATA } from '../data/mockData';
import { HelpCircle, ChevronDown, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const FAQSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const trustHighlights = [
    'Legally Registered Indian Corporate Entity',
    'Transparent Membership Agreement & Contract',
    'Secure Escrow Bank Accounts for Co-Owners',
    'Dedicated Personal Relationship Manager',
    'Professional In-House Fleet Operations Team',
    'Comprehensive Zero-Dep Insurance Coverage',
    '24/7 Roadside Assistance & Concierge Support'
  ];

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-[#161826] via-[#181a28] to-[#141622] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Why Trust Us & Video / Spotlight Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-center">
          
          {/* Trust Us Info (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] block">
              TRANSPARENCY & TRUST
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Why Trust <span className="font-serif italic font-normal text-[#C8A045]">PriveWheels?</span>
            </h2>
            <p className="text-neutral-400 text-sm font-light leading-relaxed">
              We operate with institutional precision. Every co-ownership group is backed by legally binding contracts, full insurance guarantees, and white-glove corporate governance.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {trustHighlights.map((highlight, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-neutral-200">
                  <CheckCircle2 className="w-4 h-4 text-[#C8A045] shrink-0 mt-0.5" />
                  <span>{highlight}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Spotlight Luxury Vehicle Image (5 Cols) */}
          <div className="lg:col-span-5 relative rounded-2xl overflow-hidden border border-[#C8A045]/40 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
            <img
              src="https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=1000"
              alt="Uniformed Chauffeur opening Mercedes S-Class Door"
              className="w-full h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
            <div className="absolute bottom-4 left-4 right-4 p-4 bg-[#121317]/90 backdrop-blur-md rounded-xl border border-white/10 text-xs text-neutral-300">
              <strong className="text-white block mb-0.5">White-Glove Chauffeur Standard</strong>
              Uniformed, background-verified executive drivers assigned to every drive.
            </div>
          </div>

        </div>

        {/* FAQs Accordion */}
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
              FREQUENTLY ASKED QUESTIONS
            </span>
            <h3 className="text-2xl sm:text-4xl font-bold text-white tracking-tight">
              Got Questions? <span className="font-serif italic font-normal text-[#C8A045]">We Have Answers.</span>
            </h3>
          </div>

          <div className="space-y-4">
            {FAQ_DATA.map((faq, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={idx}
                  className={`bg-[#121317] rounded-2xl overflow-hidden border transition-all duration-300 ${
                    isOpen ? 'border-[#C8A045] shadow-[0_0_20px_rgba(200,160,69,0.15)]' : 'border-white/5 hover:border-[#C8A045]/40'
                  }`}
                >
                  <button
                    onClick={() => toggleAccordion(idx)}
                    className="w-full p-6 text-left flex items-center justify-between gap-4 focus:outline-none"
                  >
                    <span className="text-base font-bold text-white">
                      {faq.question}
                    </span>
                    <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-transform duration-300 ${
                      isOpen ? 'bg-[#C8A045] text-black border-[#C8A045] rotate-180' : 'border-white/20 text-[#C8A045]'
                    }`}>
                      <ChevronDown className="w-4 h-4" />
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 pt-0 text-xs text-neutral-300 font-light leading-relaxed border-t border-white/5 mt-2">
                      <p className="pt-4">{faq.answer}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
