import React from 'react';
import { Play, ArrowRight, Car, Users, Calendar, ShieldCheck } from 'lucide-react';

interface HeroProps {
  onRequestInvitation: () => void;
  onWatchExperience: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onRequestInvitation, onWatchExperience }) => {
  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 overflow-hidden bg-[#0c0a08]">
      {/* Background Image Container */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/prive_hero_villa_1785447721324.jpg"
          alt="Privé Wheels Luxury Maybach Showcase"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-40 scale-105"
        />
        {/* Vintage warm overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a08] via-[#0c0a08]/70 to-[#0c0a08]/40"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-[#0c0a08] via-[#0c0a08]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-amber-900/20 via-transparent to-[#0c0a08]"></div>
      </div>

      {/* Main Hero Grid Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7">
            
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 mb-6 backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-300">
                Pinnacle Fractional Car Membership
              </span>
            </div>

            {/* Main Headline matching screenshot */}
            <h1 className="font-display-luxury text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              Drive Luxury <br />
              <span className="text-gold-gradient italic font-serif-luxury font-normal">Without </span>
              <span>Ownership</span>
            </h1>

            {/* Subheadline matching screenshot */}
            <p className="text-base sm:text-lg text-[#c8bfae] font-light max-w-xl leading-relaxed mb-8">
              Experience the prestige of luxury cars at a fraction of the cost. Enjoy 100+ luxury cars without maintenance, insurance, or depreciation worries.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="#membership"
                className="inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b89028] text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_25px_rgba(212,175,55,0.35)] hover:shadow-[0_0_40px_rgba(212,175,55,0.55)] transition-all transform hover:-translate-y-0.5"
              >
                <span>Explore Membership Plans</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <button
                onClick={onWatchExperience}
                className="group inline-flex items-center gap-3 px-6 py-3.5 rounded-full bg-zinc-900/80 border border-amber-500/30 text-white hover:border-amber-400 transition-colors backdrop-blur-md"
              >
                <div className="w-8 h-8 rounded-full bg-amber-400/20 border border-amber-400/60 flex items-center justify-center text-amber-400 group-hover:bg-amber-400 group-hover:text-black transition-colors">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                </div>
                <span className="text-xs font-semibold tracking-wider uppercase text-neutral-200">Watch Video</span>
              </button>
            </div>

          </div>

          {/* Right Featured Car Image Box */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 shadow-[0_0_50px_rgba(212,175,55,0.15)] bg-zinc-900/80">
              <img
                src="/src/assets/images/prive_rolls_spectre_1785447746198.jpg"
                alt="Mercedes Maybach S-Class / Spectre"
                referrerPolicy="no-referrer"
                className="w-full h-80 sm:h-96 object-cover object-center transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"></div>
              
              <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#14100d]/90 backdrop-blur-md border border-amber-500/30 flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-amber-400 font-semibold uppercase tracking-widest">Flagship Fleet</div>
                  <div className="text-sm font-bold text-white">Mercedes-Maybach S 680</div>
                </div>
                <div className="text-xs font-bold text-amber-300">
                  9.33% Share
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Stats Counter Bar Across Bottom (Matches Screenshot) */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="glass-prive rounded-2xl border-amber-500/30 p-6 sm:p-8 grid grid-cols-2 lg:grid-cols-4 gap-6 text-center divide-y lg:divide-y-0 lg:divide-x divide-amber-500/20">
          
          <div className="flex items-center justify-center gap-4 pt-4 lg:pt-0">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Car className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-white">100+</div>
              <div className="text-xs text-[#b8ad98] uppercase tracking-wider font-medium">Luxury Cars</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 pt-4 lg:pt-0">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-white">90+</div>
              <div className="text-xs text-[#b8ad98] uppercase tracking-wider font-medium">Elite Members</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 pt-4 lg:pt-0">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <Calendar className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-white">14+</div>
              <div className="text-xs text-[#b8ad98] uppercase tracking-wider font-medium">Exclusive Events</div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 pt-4 lg:pt-0">
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div className="text-left">
              <div className="font-display-luxury text-2xl sm:text-3xl font-bold text-white">5</div>
              <div className="text-xs text-[#b8ad98] uppercase tracking-wider font-medium">Years of Excellence</div>
            </div>
          </div>

        </div>
      </div>

    </section>
  );
};
