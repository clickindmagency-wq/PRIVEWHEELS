import React, { useState } from 'react';
import { VEHICLES_DATA } from '../data/mockData';
import { Vehicle } from '../types';
import { ChevronLeft, ChevronRight, ArrowRight, Info } from 'lucide-react';

interface FleetSliderProps {
  onSelectVehicleForModal: (vehicle: Vehicle) => void;
  onRequestInvitationForVehicle: (vehicleName: string) => void;
}

export const FleetSlider: React.FC<FleetSliderProps> = ({
  onSelectVehicleForModal,
  onRequestInvitationForVehicle
}) => {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCount = 3; // Number of items shown on desktop

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % VEHICLES_DATA.length);
  };

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + VEHICLES_DATA.length) % VEHICLES_DATA.length);
  };

  const visibleVehicles = Array.from({ length: visibleCount }, (_, i) => {
    return VEHICLES_DATA[(startIndex + i) % VEHICLES_DATA.length];
  });

  return (
    <section id="collection" className="py-24 bg-[#0c0a08] relative border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header Matching Screenshot */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span>— OUR COLLECTION —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Our Premium Luxury Fleet
          </h2>

          <p className="text-[#c8bfae] text-sm font-light">
            Experience Luxury, Convenience, and Exclusivity Like Never Before
          </p>
        </div>

        {/* Carousel Slider Controls & Cards */}
        <div className="relative">
          
          {/* Left Navigation Arrow */}
          <button
            onClick={handlePrev}
            id="fleet-slider-prev"
            className="absolute -left-4 sm:-left-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#18130f] border border-amber-500/30 text-amber-300 hover:bg-amber-400 hover:text-black transition-all flex items-center justify-center shadow-2xl"
            aria-label="Previous Vehicle"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          {/* Right Navigation Arrow */}
          <button
            onClick={handleNext}
            id="fleet-slider-next"
            className="absolute -right-4 sm:-right-6 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#18130f] border border-amber-500/30 text-amber-300 hover:bg-amber-400 hover:text-black transition-all flex items-center justify-center shadow-2xl"
            aria-label="Next Vehicle"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Vehicle Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {visibleVehicles.map((vehicle, idx) => (
              <div
                key={`${vehicle.id}-${idx}`}
                className="glass-prive rounded-2xl overflow-hidden border-amber-500/20 glass-prive-hover group flex flex-col justify-between bg-[#15110d]"
              >
                <div>
                  {/* Vehicle Image */}
                  <div className="relative h-60 overflow-hidden bg-black/60">
                    <img
                      src={vehicle.image}
                      alt={vehicle.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#15110d] via-transparent to-black/30"></div>
                  </div>

                  {/* Vehicle Title & Specs */}
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display-luxury text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                        {vehicle.name}
                      </h3>
                      <span className="text-[11px] font-medium text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded border border-amber-400/20">
                        {vehicle.subtitle || vehicle.category}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#b0a592] pt-3 border-t border-white/5 mb-4">
                      <span>{vehicle.horsepower} HP</span>
                      <span>0-100: {vehicle.acceleration}</span>
                      <span className="text-amber-300 font-semibold">${vehicle.fractionalCost.toLocaleString()} Share</span>
                    </div>
                  </div>
                </div>

                {/* View Details Link matching screenshot */}
                <div className="px-6 pb-6 pt-0">
                  <button
                    onClick={() => onSelectVehicleForModal(vehicle)}
                    className="w-full py-3 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-200 text-xs font-semibold tracking-wider uppercase hover:bg-amber-400 hover:text-black transition-all flex items-center justify-center gap-2"
                  >
                    <span>View Details</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* View All Cars Button matching screenshot */}
        <div className="text-center mt-12">
          <a
            href="#membership"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#1b1510] border border-amber-500/40 text-amber-200 hover:text-amber-400 hover:border-amber-400 text-xs font-semibold uppercase tracking-wider transition-all"
          >
            <span>View All Cars</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
