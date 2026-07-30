import React from 'react';
import { Sparkles, ArrowRight } from 'lucide-react';

interface SpecialOfferBannerProps {
  onRequestInvitation: () => void;
}

export const SpecialOfferBanner: React.FC<SpecialOfferBannerProps> = ({ onRequestInvitation }) => {
  return (
    <section className="py-20 bg-[#0d0b09] relative border-t border-amber-900/20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="glass-prive p-8 sm:p-12 rounded-3xl border-amber-500/40 bg-gradient-to-r from-[#18130f] via-[#1a1510] to-[#120e0a] relative overflow-hidden shadow-[0_0_50px_rgba(212,175,55,0.15)]">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>LIMITED TIME OFFER</span>
              </div>

              <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                Join Now & Get <br />
                <span className="text-gold-gradient italic font-serif-luxury font-normal">
                  Exclusive Benefits!
                </span>
              </h2>

              <p className="text-[#c8bfae] text-sm font-light mb-6">
                Get up to $1,000 discount on your first booking when you apply today.
              </p>

              {/* Discount Callout Box matching screenshot */}
              <div className="inline-block bg-gradient-to-r from-amber-500/20 to-amber-900/30 border border-amber-500/40 p-4 rounded-xl mb-8">
                <div className="text-xs uppercase tracking-widest text-amber-300 font-semibold mb-1">
                  GET UP TO
                </div>
                <div className="font-display-luxury text-3xl sm:text-4xl font-bold text-white">
                  $1,000 <span className="text-amber-400 text-2xl">DISCOUNT</span>
                </div>
                <div className="text-[11px] text-[#b8ad98]">
                  ON FIRST BOOKING
                </div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onRequestInvitation}
                  className="px-8 py-3.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b89028] text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all"
                >
                  Join Now
                </button>

                <a
                  href="#membership"
                  className="px-8 py-3.5 rounded-full border border-amber-500/40 text-amber-200 text-xs font-semibold tracking-wider uppercase hover:bg-amber-400/10 transition-colors"
                >
                  View Plans
                </a>
              </div>
            </div>

            {/* Right Hypercar Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden border border-amber-500/30">
                <img
                  src="/src/assets/images/prive_hero_villa_1785447721324.jpg"
                  alt="Exclusive Membership Hypercar"
                  referrerPolicy="no-referrer"
                  className="w-full h-72 sm:h-80 object-cover filter brightness-90 transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
