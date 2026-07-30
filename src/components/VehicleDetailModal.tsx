import React, { useState } from 'react';
import { Vehicle } from '../types';
import { X, Zap, Gauge, Flame, Shield, CheckCircle2, Volume2, Sparkles } from 'lucide-react';

interface VehicleDetailModalProps {
  vehicle: Vehicle;
  onClose: () => void;
  onRequestInvitation: (vehicleName: string) => void;
}

export const VehicleDetailModal: React.FC<VehicleDetailModalProps> = ({
  vehicle,
  onClose,
  onRequestInvitation
}) => {
  const [selectedImg, setSelectedImg] = useState<string>(vehicle.image);

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className="glass-prive rounded-3xl max-w-4xl w-full p-8 border-amber-500/40 relative overflow-hidden bg-zinc-950 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-neutral-400 hover:text-white p-2 rounded-full bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Gallery Side */}
          <div className="lg:col-span-7">
            <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 mb-4 bg-zinc-900">
              <img
                src={selectedImg}
                alt={vehicle.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Gallery Thumbnails */}
            {vehicle.gallery && vehicle.gallery.length > 0 && (
              <div className="flex items-center gap-3 overflow-x-auto pb-2">
                {vehicle.gallery.map((img, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImg(img)}
                    className={`relative w-20 h-14 rounded-lg overflow-hidden border flex-shrink-0 transition-all ${
                      selectedImg === img ? 'border-amber-400 scale-105 shadow-md' : 'border-white/10 opacity-60 hover:opacity-100'
                    }`}
                  >
                    <img src={img} alt="Thumbnail" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Side */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-[10px] uppercase tracking-widest font-semibold mb-3">
                <Sparkles className="w-3 h-3 text-amber-400" />
                <span>{vehicle.category}</span>
              </div>

              <h2 className="font-display-luxury text-3xl font-bold text-white mb-1">
                {vehicle.name}
              </h2>

              <p className="text-xs text-neutral-400 font-light mb-6">
                {vehicle.subtitle}
              </p>

              {/* Specs Grid */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-zinc-900/90 border border-white/10 p-3 rounded-xl">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest">Power</div>
                  <div className="text-sm font-bold text-white">{vehicle.horsepower} HP</div>
                </div>

                <div className="bg-zinc-900/90 border border-white/10 p-3 rounded-xl">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest">0-100 km/h</div>
                  <div className="text-sm font-bold text-emerald-400">{vehicle.acceleration}</div>
                </div>

                <div className="bg-zinc-900/90 border border-white/10 p-3 rounded-xl">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest">Engine</div>
                  <div className="text-xs font-bold text-white truncate">{vehicle.engine}</div>
                </div>

                <div className="bg-zinc-900/90 border border-white/10 p-3 rounded-xl">
                  <div className="text-[10px] text-neutral-400 uppercase tracking-widest">Top Speed</div>
                  <div className="text-sm font-bold text-white">{vehicle.topSpeed}</div>
                </div>
              </div>

              {/* Fractional Cost Highlight */}
              <div className="bg-gradient-to-r from-emerald-950/80 to-zinc-900 border border-emerald-500/40 p-4 rounded-2xl mb-6">
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs text-emerald-300 font-semibold">9.33% Fractional Cost:</span>
                  <span className="text-2xl font-bold text-gold-gradient">${vehicle.fractionalCost.toLocaleString()}</span>
                </div>
                <div className="text-[11px] text-neutral-300 flex justify-between">
                  <span>Usage: {vehicle.annualDays} Days / Year</span>
                  <span>Full Asset Value: ${vehicle.value.toLocaleString()}</span>
                </div>
              </div>

              {/* Features */}
              <div className="space-y-2 mb-8">
                <div className="text-xs font-semibold text-neutral-300 uppercase tracking-widest">Vehicle Sanctuary Features:</div>
                {vehicle.features.map((feat, i) => (
                  <div key={i} className="flex items-start gap-2 text-xs text-neutral-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                onClose();
                onRequestInvitation(vehicle.name);
              }}
              className="w-full py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 text-black font-semibold text-xs tracking-widest uppercase hover:opacity-95 transition-opacity text-center"
            >
              Request Allocation For {vehicle.name}
            </button>
          </div>

        </div>

      </div>
    </div>
  );
};
