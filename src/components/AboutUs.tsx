import React from 'react';
import { Play, ArrowRight, ShieldCheck, Award, Key } from 'lucide-react';

interface AboutUsProps {
  onDiscoverMore?: () => void;
  onWatchVideo?: () => void;
}

export const AboutUs: React.FC<AboutUsProps> = ({ onDiscoverMore, onWatchVideo }) => {
  return (
    <section id="about" className="py-24 bg-[#0d0b09] relative overflow-hidden border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-4">
              <span>— ABOUT US —</span>
            </div>

            <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
              Redefining Luxury Mobility <br />
              <span className="text-gold-gradient italic font-serif-luxury font-normal">
                for a Smarter Future
              </span>
            </h2>

            <p className="text-[#c5baa6] text-sm sm:text-base font-light leading-relaxed mb-8">
              We redefine luxury car ownership with an exclusive fractional membership model. Enjoy premium vehicles without the high costs, maintenance, or depreciation worries. Join our elite club and experience the thrill of driving luxury cars on your terms.
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#value-model"
                onClick={onDiscoverMore}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-amber-500/40 text-amber-200 text-xs font-semibold uppercase tracking-wider hover:bg-amber-400/10 hover:border-amber-400 transition-all"
              >
                <span>Discover More About Us</span>
                <ArrowRight className="w-4 h-4 text-amber-400" />
              </a>
            </div>
          </div>

          {/* Right Video / Image Feature Box */}
          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden border border-amber-500/30 bg-zinc-900 shadow-[0_0_50px_rgba(212,175,55,0.12)] group">
              <img
                src="/src/assets/images/prive_hero_villa_1785447721324.jpg"
                alt="Luxury Car Taillights Night Preview"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-[400px] object-cover filter brightness-75 group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>

              {/* Play Button Overlay in Center */}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <button
                  onClick={onWatchVideo}
                  className="w-20 h-20 rounded-full bg-amber-400/20 border-2 border-amber-400/80 backdrop-blur-md flex items-center justify-center text-amber-300 hover:scale-110 hover:bg-amber-400 hover:text-black transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)] mb-4"
                >
                  <Play className="w-8 h-8 fill-current ml-1" />
                </button>

                <p className="font-serif-luxury italic text-amber-200 text-lg font-light max-w-sm">
                  Experience the Future of Luxury Car Membership
                </p>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
