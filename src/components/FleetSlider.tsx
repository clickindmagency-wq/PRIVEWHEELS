import React, { useState, useRef } from 'react';
import { VEHICLES_DATA } from '../data/mockData';
import { Vehicle } from '../types';
import { Heart, ChevronRight, ChevronLeft, ShieldCheck, Sparkles, UserCheck } from 'lucide-react';

interface FleetSliderProps {
  onSelectVehicleForModal: (vehicle: Vehicle) => void;
  onRequestInvitationForVehicle: (vehicleName: string) => void;
}

export const FleetSlider: React.FC<FleetSliderProps> = ({
  onSelectVehicleForModal,
  onRequestInvitationForVehicle
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [favorites, setFavorites] = useState<Record<string, boolean>>({});
  const sliderRef = useRef<HTMLDivElement>(null);

  const categories = ['All', 'Ultra Luxury', 'Executive SUVs', 'Supercars'];

  const filteredVehicles = activeCategory === 'All'
    ? VEHICLES_DATA
    : VEHICLES_DATA.filter((v) => v.category === activeCategory);

  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const scrollLeft = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: -320, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: 320, behavior: 'smooth' });
    }
  };

  const formatLakhs = (val: number) => {
    if (val >= 10000000) {
      return `₹${(val / 10000000).toFixed(2)} Crore`;
    }
    return `₹${(val / 100000).toFixed(2)} Lakh`;
  };

  return (
    <section id="cars" className="py-24 bg-gradient-to-b from-[#151824] via-[#181b28] to-[#141622] relative border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-6">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
              AVAILABLE CURATED FLEET
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Drive the <span className="font-serif italic font-normal text-[#C8A045]">World's Best</span>
            </h2>
            <p className="text-neutral-300 text-xs sm:text-sm font-light mt-2 max-w-xl">
              Curated luxury fleet for Bengaluru co-owners. All prices reflect transparent on-road values and 9.33% fractional share allocations.
            </p>
          </div>

          {/* Category Filter Pills & Navigation Buttons */}
          <div className="flex flex-wrap items-center justify-between md:justify-end gap-3">
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider transition-all ${
                    activeCategory === cat
                      ? 'bg-[#C8A045] text-black shadow-[0_0_20px_rgba(200,160,69,0.4)]'
                      : 'bg-[#222634] text-neutral-300 hover:text-white border border-white/10 hover:border-[#C8A045]/40'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Slider Controls (Prev / Next Buttons) */}
            <div className="flex items-center gap-2">
              <button
                onClick={scrollLeft}
                aria-label="Previous Car"
                className="w-10 h-10 rounded-full bg-[#222634] border border-[#C8A045]/40 text-[#C8A045] hover:bg-[#C8A045] hover:text-black flex items-center justify-center transition-all shadow-md active:scale-95"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={scrollRight}
                aria-label="Next Car"
                className="w-10 h-10 rounded-full bg-[#222634] border border-[#C8A045]/40 text-[#C8A045] hover:bg-[#C8A045] hover:text-black flex items-center justify-center transition-all shadow-md active:scale-95"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Cars Horizontal Slide Track */}
        <div
          ref={sliderRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-6 pt-2 scrollbar-none scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {filteredVehicles.map((car) => {
            const onRoadDisplay = car.value >= 10000000
              ? `₹${(car.value / 10000000).toFixed(2)} Crore`
              : `₹${(car.value / 100000).toFixed(0)} Lakh`;

            const contribDisplay = `₹${(car.fractionalCost / 100000).toFixed(2)} L`;
            const amcDisplay = `₹${((car.value * 0.02) / 100000).toFixed(2)} L`;

            return (
              <div
                key={car.id}
                onClick={() => onSelectVehicleForModal(car)}
                className="w-[85vw] sm:w-[350px] md:w-[380px] shrink-0 snap-align-start bg-[#121317] border border-[#C8A045]/20 hover:border-[#C8A045]/60 rounded-2xl overflow-hidden group cursor-pointer transition-all duration-300 hover:-translate-y-1.5 shadow-[0_15px_35px_rgba(0,0,0,0.6)] flex flex-col justify-between"
              >
                {/* Image & Overlay Header */}
                <div className="relative h-52 sm:h-56 overflow-hidden bg-black">
                  <img
                    src={car.image}
                    alt={car.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121317] via-transparent to-black/40" />
                  
                  {/* Category / Tag Pill */}
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full border border-white/10 text-[10px] font-semibold text-[#C8A045] uppercase tracking-wider">
                    {car.tag || car.category}
                  </div>

                  {/* Favorite Button */}
                  <button
                    onClick={(e) => toggleFavorite(car.id, e)}
                    className="absolute top-4 right-4 p-2.5 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white hover:text-red-400 transition-colors"
                  >
                    <Heart className={`w-4 h-4 ${favorites[car.id] ? 'fill-red-500 text-red-500' : ''}`} />
                  </button>

                  {/* Chauffeur Included Badge */}
                  {car.chauffeurAvailable && (
                    <div className="absolute bottom-3 left-4 flex items-center gap-1.5 text-[10px] text-amber-200/90 font-medium">
                      <UserCheck className="w-3.5 h-3.5 text-[#C8A045]" />
                      <span>Chauffeur Included</span>
                    </div>
                  )}
                </div>

                {/* Content Details */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#C8A045] transition-colors mb-1">
                      {car.name}
                    </h3>
                    <div className="text-xs text-neutral-400 font-light mb-4">
                      On-Road Price: <span className="text-white font-medium">{onRoadDisplay}</span>
                    </div>

                    {/* Stats Grid */}
                    <div className="bg-[#181920] border border-white/5 rounded-xl p-3 grid grid-cols-2 gap-2 mb-6 text-xs">
                      <div>
                        <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Contribution</div>
                        <div className="text-sm font-bold text-[#C8A045]">{contribDisplay}</div>
                      </div>
                      <div>
                        <div className="text-[10px] text-neutral-400 uppercase tracking-wider">Annual AMC</div>
                        <div className="text-sm font-bold text-white">{amcDisplay}</div>
                      </div>
                    </div>
                  </div>

                  {/* Button Action */}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onRequestInvitationForVehicle(car.name);
                    }}
                    className="w-full py-3 rounded-xl bg-[#C8A045] hover:bg-[#dfb858] text-black font-bold text-xs tracking-widest uppercase transition-colors shadow-[0_0_20px_rgba(200,160,69,0.25)] flex items-center justify-center gap-2"
                  >
                    <span>RESERVE NOW</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Swipe Hint */}
        <div className="flex items-center justify-between text-[11px] text-neutral-400 font-mono mt-2 sm:hidden">
          <span>← Swipe or use arrow buttons to slide cars</span>
          <span className="text-[#C8A045] font-bold">{filteredVehicles.length} Vehicles</span>
        </div>

      </div>
    </section>
  );
};
