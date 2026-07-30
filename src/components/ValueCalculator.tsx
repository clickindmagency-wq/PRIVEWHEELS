import React, { useState } from 'react';
import { VEHICLES_DATA } from '../data/mockData';
import { Check, X, ShieldAlert, Sparkles, TrendingUp, Calculator, DollarSign, Clock } from 'lucide-react';

interface ValueCalculatorProps {
  onRequestInvitation: () => void;
}

export const ValueCalculator: React.FC<ValueCalculatorProps> = ({ onRequestInvitation }) => {
  const [selectedVehicleId, setSelectedVehicleId] = useState<string>('rolls-spectre');

  const selectedVehicle = VEHICLES_DATA.find((v) => v.id === selectedVehicleId) || VEHICLES_DATA[0];

  const fullAcquisitionCost = selectedVehicle.value;
  const estimated5YearMaintenanceAndInsurance = Math.round(selectedVehicle.value * 0.22); // 22% over 5 yrs
  const estimated5YearDepreciationLoss = Math.round(selectedVehicle.value * 0.45); // 45% depreciation
  const totalTraditionalCost = fullAcquisitionCost + estimated5YearMaintenanceAndInsurance;

  const priveFractionalShare = selectedVehicle.fractionalCost;
  const priveResaleReturned = Math.round(priveFractionalShare * 0.55); // estimated 55% residual returned
  const priveNetCost5Years = priveFractionalShare - priveResaleReturned;

  const totalSavings = totalTraditionalCost - priveNetCost5Years;

  return (
    <section id="value-model" className="py-24 bg-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-prive text-amber-300 text-xs font-medium tracking-widest uppercase mb-4 border-amber-500/20">
            <Calculator className="w-3.5 h-3.5 text-amber-400" />
            <span>The Financial Paradigm Shift</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight mb-6">
            Why Buy 100% Of A Car <br />
            <span className="text-gold-gradient italic font-serif-luxury font-normal">
              When You Only Need Its Prestige?
            </span>
          </h2>

          <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed">
            The average luxury automobile sits stationary in a garage 87% of the year while losing 10-15% of its capital value annually. Privé Wheels gives you 100% of the luxury experience for only <strong className="text-emerald-400 font-semibold">9.33% of the asset cost</strong>.
          </p>
        </div>

        {/* Vehicle Selection Tabs for Interactive Calculator */}
        <div className="flex items-center justify-start sm:justify-center gap-2 overflow-x-auto pb-4 mb-12 scrollbar-none">
          {VEHICLES_DATA.slice(0, 5).map((veh) => (
            <button
              key={veh.id}
              onClick={() => setSelectedVehicleId(veh.id)}
              className={`px-4 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-2 whitespace-nowrap flex-shrink-0 ${
                selectedVehicleId === veh.id
                  ? 'bg-amber-400 text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]'
                  : 'bg-zinc-900/80 text-neutral-400 hover:text-white hover:bg-zinc-800 border border-white/5'
              }`}
            >
              <span>{veh.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded ${selectedVehicleId === veh.id ? 'bg-black/20 text-black' : 'bg-white/10 text-neutral-300'}`}>
                ${(veh.value / 1000).toFixed(0)}k
              </span>
            </button>
          ))}
        </div>

        {/* Comparison Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          
          {/* Traditional Ownership Card */}
          <div className="glass-prive p-8 rounded-3xl border-red-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-red-500/10 border-b border-l border-red-500/20 px-4 py-1.5 text-[10px] uppercase tracking-widest text-red-400 font-semibold">
              Traditional Single Ownership
            </div>

            <div className="mb-6">
              <span className="text-xs text-neutral-400 uppercase tracking-widest block mb-1">Asset Acquisition</span>
              <h3 className="font-display-luxury text-2xl font-bold text-white mb-2">{selectedVehicle.name}</h3>
              <div className="text-3xl font-bold text-neutral-200">
                ${fullAcquisitionCost.toLocaleString()}{' '}
                <span className="text-xs text-neutral-400 font-normal">outright purchase</span>
              </div>
            </div>

            <div className="space-y-4 mb-8 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-neutral-200">Depreciation Burden</div>
                  <div className="text-xs text-neutral-400">Loses approx. ~${estimated5YearDepreciationLoss.toLocaleString()} in market value over 5 years.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-neutral-200">Maintenance & Insurance Liability</div>
                  <div className="text-xs text-neutral-400">Add ~${estimated5YearMaintenanceAndInsurance.toLocaleString()} for servicing, storage, and specialized coverage.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <X className="w-5 h-5 text-red-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-neutral-200">Single Vehicle Lock-in</div>
                  <div className="text-xs text-neutral-400">Restricted to driving one vehicle regardless of season, terrain, or occasion.</div>
                </div>
              </div>
            </div>

            <div className="bg-red-950/30 border border-red-500/20 p-4 rounded-xl flex items-center justify-between">
              <span className="text-xs text-neutral-300 font-medium">Est. Total 5-Year Outlay:</span>
              <span className="text-xl font-bold text-red-400">${totalTraditionalCost.toLocaleString()}</span>
            </div>
          </div>

          {/* Privé Fractional Membership Card */}
          <div className="glass-prive p-8 rounded-3xl border-emerald-500/40 relative overflow-hidden bg-gradient-to-b from-emerald-950/30 via-zinc-900/60 to-black shadow-[0_0_50px_rgba(16,185,129,0.15)]">
            <div className="absolute top-0 right-0 bg-emerald-500/20 border-b border-l border-emerald-500/30 px-4 py-1.5 text-[10px] uppercase tracking-widest text-emerald-300 font-semibold flex items-center gap-1.5">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>Privé Fractional Model</span>
            </div>

            <div className="mb-6">
              <span className="text-xs text-emerald-400 uppercase tracking-widest block mb-1 font-semibold">9.33% Equity Allocation</span>
              <h3 className="font-display-luxury text-2xl font-bold text-white mb-2">{selectedVehicle.name}</h3>
              <div className="text-4xl font-bold text-gold-gradient">
                ${priveFractionalShare.toLocaleString()}{' '}
                <span className="text-xs text-neutral-400 font-normal">only (9.33% share)</span>
              </div>
            </div>

            <div className="space-y-4 mb-8 pt-6 border-t border-white/10">
              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">45 Days Driving Every Year (225 Days Total)</div>
                  <div className="text-xs text-neutral-300">More than enough days for all your executive roadshows, galas, and weekend escapes.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">100% Covered Maintenance & Insurance</div>
                  <div className="text-xs text-neutral-300">Zero maintenance surprise bills, zero insurance negotiations. Fully white-glove managed.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">Experiential Period Fleet Rotation</div>
                  <div className="text-xs text-neutral-300">Swap into Maybachs, Ferraris, or Range Rovers whenever your lifestyle demands.</div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Check className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-white">Resale Capital Equity Returned</div>
                  <div className="text-xs text-neutral-300">Receive your proportional share of the vehicle liquidation at end of term (~${priveResaleReturned.toLocaleString()}).</div>
                </div>
              </div>
            </div>

            <div className="bg-emerald-950/60 border border-emerald-500/40 p-4 rounded-xl flex items-center justify-between">
              <div>
                <span className="text-xs text-emerald-300 font-medium block">Net Effective 5-Year Outlay:</span>
                <span className="text-xs text-neutral-400">After estimated capital resale return</span>
              </div>
              <span className="text-2xl font-bold text-emerald-400">${priveNetCost5Years.toLocaleString()}</span>
            </div>
          </div>

        </div>

        {/* 10 Feature Benefit Badges */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 mb-12">
          {[
            { title: '9.33% Cost Share', desc: 'Pay only what you use' },
            { title: '45 Days / Year', desc: '225 total days' },
            { title: 'Zero Servicing', desc: 'Maintenance included' },
            { title: 'White-Glove Chauffeur', desc: 'On demand 24/7' },
            { title: 'Experiential Swaps', desc: 'Multi-car lifestyle' },
            { title: 'No Depreciation Risk', desc: 'Capital share returned' },
            { title: 'Global Insurance', desc: 'Fully covered risks' },
            { title: 'Subterranean Storage', desc: 'Climate controlled' },
            { title: 'Doorstep Delivery', desc: 'Home or airport aprons' },
            { title: 'Privé Keycard', desc: 'Titanium VIP access' },
          ].map((item, idx) => (
            <div key={idx} className="glass-prive p-4 rounded-xl text-center border-amber-500/10">
              <div className="text-xs font-bold text-white mb-1">{item.title}</div>
              <div className="text-[10px] text-neutral-400 font-light">{item.desc}</div>
            </div>
          ))}
        </div>

        {/* CTA Banner */}
        <div className="text-center">
          <button
            onClick={onRequestInvitation}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-emerald-400 text-black font-semibold text-xs tracking-widest uppercase hover:shadow-[0_0_35px_rgba(212,175,55,0.4)] transition-all"
          >
            Claim Your 9.33% Allocation
          </button>
        </div>

      </div>
    </section>
  );
};
