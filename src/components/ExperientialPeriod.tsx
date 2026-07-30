import React, { useState } from 'react';
import { Compass, Sparkles, Sun, Snowflake, Flame, Trees, ArrowRight, ShieldCheck } from 'lucide-react';

export const ExperientialPeriod: React.FC = () => {
  const [activeSeason, setActiveSeason] = useState<number>(0);

  const seasonalStories = [
    {
      season: 'Autumn / Winter Galas',
      icon: Snowflake,
      location: 'Mayfair & Zurich',
      vehicle: 'Mercedes-Maybach S 680 V12',
      tagline: 'Quiet Executive Presence',
      description: 'Arrive at charity galas and symphony openings in first-class rear suites with silver champagne flutes, active road noise cancellation, and a dedicated chauffeur.',
      image: '/src/assets/images/prive_hero_villa_1785447721324.jpg',
      highlights: ['Chauffeur Driven', 'Champagne Bar', 'Acoustic Silence']
    },
    {
      season: 'Spring Coastal Escapes',
      icon: Sun,
      location: 'Amalfi & French Riviera',
      vehicle: 'Bentley Continental GT Speed Convertible',
      tagline: 'Open-Air Grand Touring',
      description: 'Grip the diamond-stitched leather steering wheel as you navigate the cliffside twists of Capri and Monaco with the W12 engine roaring under golden hour skies.',
      image: '/src/assets/images/prive_fleet_bentley_1785447747407.jpg',
      highlights: ['W12 Twin-Turbo', 'Z-Fold Roof', 'Coastal Cruise']
    },
    {
      season: 'Summer Alpine Pass',
      icon: Flame,
      location: 'St. Moritz & Nürburgring',
      vehicle: 'Porsche 911 GT3 RS',
      tagline: 'Precision Engineering Thrill',
      description: 'Unleash 9,000 RPM naturally-aspirated perfection on mountain passes. Feel track-bred active aerodynamics pull you around sweeping hairpin bends.',
      image: 'https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=1600',
      highlights: ['Weissach Carbon', '9000 RPM Flat-6', 'Track Aerodynamics']
    },
    {
      season: 'Winter Ski Chalet Retreat',
      icon: Trees,
      location: 'Aspen & Courchevel',
      vehicle: 'Range Rover SV Autobiography LWB',
      tagline: 'Uncompromising All-Terrain Sanctuary',
      description: 'Command snowy alpine passes in total warmth. Heated massage seats, ceramic controls, and room for all ski gear and family guests.',
      image: 'https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&q=80&w=1600',
      highlights: ['SV Signature Suite', 'Snow Mode AWD', 'Heated Massage']
    }
  ];

  const current = seasonalStories[activeSeason];

  return (
    <section id="experiential" className="py-24 bg-zinc-950 relative overflow-hidden border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-prive text-emerald-300 text-xs font-medium tracking-widest uppercase mb-4 border-emerald-500/20">
            <Compass className="w-3.5 h-3.5 text-emerald-400" />
            <span>The Evolving Lifestyle Narrative</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            What Is The <br />
            <span className="text-gold-gradient italic font-serif-luxury font-normal">
              "Experiential Period"?
            </span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
            True luxury isn’t about being tied to a single motorcar for five years. 
            The Privé Experiential Period empowers members to evolve their fleet with every season, occasion, and destination worldwide.
          </p>
        </div>

        {/* Season Selector Tabs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-12">
          {seasonalStories.map((story, idx) => {
            const Icon = story.icon;
            const isSelected = activeSeason === idx;
            return (
              <button
                key={story.season}
                onClick={() => setActiveSeason(idx)}
                className={`p-5 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between ${
                  isSelected
                    ? 'bg-gradient-to-br from-emerald-950/80 via-zinc-900 to-amber-950/40 border-amber-500/50 shadow-[0_0_25px_rgba(212,175,55,0.2)] scale-[1.02]'
                    : 'bg-black/60 border-white/10 hover:border-white/20 hover:bg-zinc-900/40'
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <span className={`text-xs uppercase tracking-widest font-semibold ${isSelected ? 'text-amber-400' : 'text-neutral-400'}`}>
                    0{idx + 1}. {story.season}
                  </span>
                  <Icon className={`w-4 h-4 ${isSelected ? 'text-emerald-400' : 'text-neutral-400'}`} />
                </div>
                <div className="text-sm font-bold text-white font-display-luxury">{story.vehicle}</div>
              </button>
            );
          })}
        </div>

        {/* Story Showcase Card */}
        <div className="glass-prive rounded-3xl overflow-hidden border-amber-500/30 grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
          
          {/* Image Side */}
          <div className="lg:col-span-7 relative min-h-[300px] lg:min-h-full overflow-hidden">
            <img
              src={current.image}
              alt={current.vehicle}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-all duration-700 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/30"></div>
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div className="glass-prive px-4 py-2 rounded-full text-xs text-amber-200 border-amber-500/30 backdrop-blur-md">
                📍 {current.location}
              </div>
              <div className="glass-emerald px-4 py-2 rounded-full text-xs text-emerald-300 font-semibold backdrop-blur-md">
                {current.tagline}
              </div>
            </div>
          </div>

          {/* Description Side */}
          <div className="lg:col-span-5 p-8 lg:p-12 flex flex-col justify-between bg-zinc-950/90">
            <div>
              <div className="text-xs uppercase tracking-[0.25em] text-emerald-400 font-medium mb-2">
                Experiential Scenario
              </div>
              <h3 className="font-display-luxury text-3xl font-bold text-white mb-4">
                {current.vehicle}
              </h3>

              <p className="text-neutral-300 text-sm leading-relaxed mb-8 font-light">
                {current.description}
              </p>

              {/* Highlights */}
              <div className="space-y-3 mb-8">
                <div className="text-xs uppercase tracking-widest text-neutral-400 font-semibold mb-2">
                  Featured Experiential Privileges:
                </div>
                {current.highlights.map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5 text-xs text-neutral-200">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6 border-t border-white/10 flex items-center justify-between">
              <span className="text-xs text-neutral-400">Includes white-glove transport</span>
              <a
                href="#fleet"
                className="text-xs font-semibold text-amber-300 uppercase tracking-widest hover:text-white flex items-center gap-1 group"
              >
                <span>Explore Full Fleet</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
