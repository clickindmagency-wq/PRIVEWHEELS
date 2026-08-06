import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Star, ShieldCheck, Quote, Crown, Sparkles, Key } from 'lucide-react';
import { TiltCard } from './TiltCard';

export const SocialProof: React.FC = () => {
  return (
    <section className="py-24 bg-zinc-950 relative overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-prive text-emerald-300 text-xs font-medium tracking-widest uppercase mb-4 border-emerald-500/20">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Verified Member Experience</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Endorsed By <br />
            <span className="text-gold-gradient italic font-serif-luxury font-normal">
              Global Visionaries
            </span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
            Read how family office directors, tech founders, and Harley Street surgeons leverage Privé Wheels to elevate their mobility while liberating capital.
          </p>
        </div>

        {/* Testimonials Grid with 3D Tilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {TESTIMONIALS.map((test) => (
            <TiltCard
              key={test.id}
              tiltMax={8}
              scale={1.02}
              className="glass-prive p-8 rounded-3xl border-white/10 flex flex-col justify-between relative bg-[#14100d]"
            >
              <div>
                {/* Rating & Quote Icon */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <Quote className="w-8 h-8 text-white/10" />
                </div>

                <p className="text-sm text-neutral-300 font-light leading-relaxed mb-8 italic font-serif-luxury text-lg">
                  "{test.quote}"
                </p>
              </div>

              {/* Author Info */}
              <div className="pt-6 border-t border-white/10 flex items-center gap-4">
                <img
                  src={test.avatar}
                  alt={test.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-full object-cover border border-amber-500/40"
                />
                <div>
                  <div className="font-display-luxury text-base font-bold text-white">{test.name}</div>
                  <div className="text-xs text-amber-300 font-medium">{test.role} • {test.company}</div>
                  <div className="text-[10px] text-neutral-400 font-light">{test.location} | {test.memberSince}</div>
                </div>
              </div>
            </TiltCard>
          ))}
        </div>

        {/* Titanium Pass Preview Card with 3D Tilt */}
        <TiltCard tiltMax={6} scale={1.01} className="max-w-4xl mx-auto rounded-3xl border border-amber-500/40 bg-gradient-to-r from-zinc-950 via-zinc-900 to-emerald-950/40 p-8 sm:p-12 overflow-hidden flex flex-col md:flex-row items-center gap-8 shadow-2xl">
          
          {/* Card Graphic */}
          <div className="w-full md:w-80 h-48 rounded-2xl bg-gradient-to-br from-zinc-900 via-black to-zinc-950 border border-amber-500/50 p-6 flex flex-col justify-between shadow-[0_10px_30px_rgba(212,175,55,0.25)] relative overflow-hidden flex-shrink-0 group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl"></div>
            
            <div className="flex items-center justify-between relative z-10">
              <span className="font-display-luxury font-bold tracking-widest text-xs text-white">PRIVÉ WHEELS</span>
              <Crown className="w-4 h-4 text-amber-400" />
            </div>

            <div className="relative z-10 my-2">
              <div className="w-8 h-6 bg-amber-400/30 border border-amber-400/60 rounded-md mb-2 flex items-center justify-center">
                <div className="w-4 h-3 border border-amber-300/40 rounded"></div>
              </div>
              <div className="font-mono text-xs text-neutral-300 tracking-[0.2em]">•••• •••• •••• 8492</div>
            </div>

            <div className="flex items-end justify-between relative z-10 text-[10px]">
              <div>
                <div className="text-neutral-400 uppercase tracking-widest text-[8px]">MEMBER NAME</div>
                <div className="font-bold text-white uppercase tracking-wider">FOUNDING MEMBER</div>
              </div>
              <div className="text-emerald-400 font-semibold uppercase tracking-widest">
                TITANIUM NFC
              </div>
            </div>
          </div>

          {/* Description */}
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] font-semibold uppercase tracking-widest mb-3">
              <Key className="w-3 h-3 text-amber-400" />
              <span>Physical Titanium Member Key</span>
            </div>

            <h3 className="font-display-luxury text-2xl font-bold text-white mb-3">
              Your Digital & Physical Credentials
            </h3>

            <p className="text-sm text-neutral-300 font-light leading-relaxed mb-4">
              Upon selection, every member receives a custom-engraved Titanium NFC Access Key enabling keyless door unlock, instant airport tarmac transfer authorization, and VIP lounge entries.
            </p>

            <div className="text-xs text-emerald-400 font-medium flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>Complimentary global courier dispatch within 48 hours of acceptance.</span>
            </div>
          </div>

        </TiltCard>

      </div>
    </section>
  );
};
