import React, { useState } from 'react';
import { VEHICLES_DATA } from '../data/mockData';
import { Check, X, Calculator, Info, ChevronRight, HelpCircle } from 'lucide-react';

interface ValueCalculatorProps {
  onRequestInvitation: (vehicleName?: string) => void;
}

export const ValueCalculator: React.FC<ValueCalculatorProps> = ({ onRequestInvitation }) => {
  const [selectedCarId, setSelectedCarId] = useState<string>('mercedes-s-class');
  const [numSlots, setNumSlots] = useState<number>(1);
  const [customValueLakhs, setCustomValueLakhs] = useState<number>(100); // 100 Lakhs = 1 Crore

  const selectedCar = VEHICLES_DATA.find((c) => c.id === selectedCarId) || VEHICLES_DATA[0];

  // Calculate numbers dynamically
  const vehicleValue = customValueLakhs * 100000;
  const initialContrib = Math.round(vehicleValue * 0.0933 * numSlots);
  const annualAMC = Math.round(vehicleValue * 0.02 * numSlots);
  const total5YrAMC = annualAMC * 5;
  const total5YrCost = initialContrib + total5YrAMC;
  const totalDaysIn5Yrs = 45 * 5 * numSlots;
  const costPerDay = Math.round(total5YrCost / totalDaysIn5Yrs);
  
  // Estimated resale share per co-owner after 5 years (approx 50-55% of car value divided by 12)
  const estResaleLow = Math.round((vehicleValue * 0.50) / 12 * numSlots);
  const estResaleHigh = Math.round((vehicleValue * 0.55) / 12 * numSlots);

  const formatRupees = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount);
  };

  const handleCarSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const id = e.target.value;
    setSelectedCarId(id);
    const car = VEHICLES_DATA.find((c) => c.id === id);
    if (car) {
      setCustomValueLakhs(Math.round(car.value / 100000));
    }
  };

  return (
    <div className="bg-gradient-to-b from-[#141622] via-[#171a26] to-[#151724]">
      
      {/* 1. WHY PRIVEWHEELS SECTION */}
      <section id="why-privewheels" className="py-24 relative overflow-hidden border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
              SMART CHOICE. CLEAR ADVANTAGE.
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Why <span className="font-serif italic font-normal text-[#C8A045]">PriveWheels?</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-light mt-2">
              Compare sole traditional ownership with fractional luxury mobility.
            </p>
          </div>

          {/* Comparison Cards Grid with Central VS Badge */}
          <div className="relative max-w-5xl mx-auto">
            
            {/* VS Badge */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-[#C8A045] text-black font-extrabold text-lg flex items-center justify-center border-4 border-[#0a0b0d] shadow-[0_0_25px_rgba(200,160,69,0.5)]">
              VS
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-6">
              
              {/* Left Column: Buying It Yourself */}
              <div className="bg-[#121317] border border-red-500/20 rounded-2xl p-6 sm:p-8 shadow-xl">
                <div className="inline-block px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-bold uppercase tracking-wider mb-6">
                  BUYING IT YOURSELF
                </div>
                <h3 className="text-xl font-bold text-white mb-6">Traditional Sole Ownership</h3>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <div className="p-1 rounded bg-red-500/10 text-red-400 shrink-0 mt-0.5">
                      <X className="w-4 h-4" />
                    </div>
                    <span><strong className="text-white">100% Capital Locked:</strong> ₹1 Crore+ fully blocked in a single depreciating asset</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <div className="p-1 rounded bg-red-500/10 text-red-400 shrink-0 mt-0.5">
                      <X className="w-4 h-4" />
                    </div>
                    <span><strong className="text-white">High Maintenance Costs:</strong> Service, repairs, and insurance claims are 100% out-of-pocket</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <div className="p-1 rounded bg-red-500/10 text-red-400 shrink-0 mt-0.5">
                      <X className="w-4 h-4" />
                    </div>
                    <span><strong className="text-white">Driver Management:</strong> Hiring, background checks, salaries, and absence headaches</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-300">
                    <div className="p-1 rounded bg-red-500/10 text-red-400 shrink-0 mt-0.5">
                      <X className="w-4 h-4" />
                    </div>
                    <span><strong className="text-white">Heavy Depreciation:</strong> Vehicle loses 50-60% of its value while sitting idle in your garage 300+ days</span>
                  </li>
                </ul>
              </div>

              {/* Right Column: With PriveWheels */}
              <div className="bg-[#14161d] border-2 border-[#C8A045]/60 rounded-2xl p-6 sm:p-8 shadow-[0_10px_40px_rgba(200,160,69,0.15)] relative">
                <div className="inline-block px-3 py-1 rounded-full bg-[#C8A045]/20 border border-[#C8A045] text-[#C8A045] text-xs font-bold uppercase tracking-wider mb-6">
                  WITH PRIVEWHEELS
                </div>
                <h3 className="text-xl font-bold text-white mb-6">Fractional Co-Ownership</h3>

                <ul className="space-y-4">
                  <li className="flex items-start gap-3 text-sm text-neutral-200">
                    <div className="p-1 rounded bg-[#C8A045]/20 text-[#C8A045] shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <span><strong className="text-[#C8A045]">Only 9.33% Contribution:</strong> Pay just 1/12th of car cost while keeping 90%+ capital productive</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-200">
                    <div className="p-1 rounded bg-[#C8A045]/20 text-[#C8A045] shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <span><strong className="text-[#C8A045]">100% Fully Managed:</strong> Insurance, servicing, detailing & roadside care completely handled</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-200">
                    <div className="p-1 rounded bg-[#C8A045]/20 text-[#C8A045] shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <span><strong className="text-[#C8A045]">Chauffeur Included:</strong> Uniformed, verified executive chauffeurs on call for all your bookings</span>
                  </li>
                  <li className="flex items-start gap-3 text-sm text-neutral-200">
                    <div className="p-1 rounded bg-[#C8A045]/20 text-[#C8A045] shrink-0 mt-0.5">
                      <Check className="w-4 h-4" />
                    </div>
                    <span><strong className="text-[#C8A045]">Resale Proceeds Shared:</strong> Receive your share of 50-55% resale proceeds after 5 years</span>
                  </li>
                </ul>
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* 2. MEMBERSHIP CALCULATOR SECTION (Screenshot 2 Match) */}
      <section id="calculator" className="py-24 relative bg-[#0d0e12]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
              FINANCIAL INTELLIGENCE
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Membership <span className="font-serif italic font-normal text-[#C8A045]">Calculator</span>
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base font-light mt-2">
              Select your vehicle or vehicle value to see instant financial breakdown.
            </p>
          </div>

          {/* Calculator Layout Box */}
          <div className="max-w-4xl mx-auto bg-[#121317] border border-[#C8A045]/30 rounded-3xl p-6 sm:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inputs (Left 7 Columns) */}
              <div className="lg:col-span-7 space-y-6">
                
                {/* Car Dropdown */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Select Luxury Car Model
                  </label>
                  <select
                    value={selectedCarId}
                    onChange={handleCarSelect}
                    className="w-full bg-[#1c1d24] border border-[#C8A045]/40 rounded-xl py-3 px-4 text-white text-sm focus:outline-none focus:border-[#C8A045]"
                  >
                    {VEHICLES_DATA.map((car) => (
                      <option key={car.id} value={car.id}>
                        {car.name} (₹{(car.value / 100000).toFixed(0)} Lakh On-Road)
                      </option>
                    ))}
                  </select>
                </div>

                {/* Slider for Vehicle Value */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                      Vehicle On-Road Value
                    </label>
                    <span className="text-lg font-bold text-[#C8A045]">
                      ₹{customValueLakhs >= 100 ? `${(customValueLakhs / 100).toFixed(2)} Cr` : `${customValueLakhs} Lakh`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={50}
                    max={300}
                    step={5}
                    value={customValueLakhs}
                    onChange={(e) => setCustomValueLakhs(Number(e.target.value))}
                    className="w-full accent-[#C8A045] bg-[#1c1d24] h-2 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-mono mt-1">
                    <span>₹50 Lakh</span>
                    <span>₹1.5 Crore</span>
                    <span>₹3.0 Crore</span>
                  </div>
                </div>

                {/* Membership Slots Selector Pills */}
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-neutral-300 mb-2">
                    Number of Memberships (45 Days per Slot)
                  </label>
                  <div className="grid grid-cols-3 gap-3">
                    {[1, 2, 3].map((slots) => (
                      <button
                        key={slots}
                        onClick={() => setNumSlots(slots)}
                        className={`py-3 rounded-xl text-xs font-bold tracking-wider transition-all border ${
                          numSlots === slots
                            ? 'bg-[#C8A045] text-black border-[#C8A045] shadow-[0_0_15px_rgba(200,160,69,0.3)]'
                            : 'bg-[#1c1d24] text-neutral-300 border-white/10 hover:border-white/30'
                        }`}
                      >
                        {slots} Slot ({slots * 45} Days/Yr)
                      </button>
                    ))}
                  </div>
                </div>

              </div>

              {/* Outputs Card (Right 5 Columns) */}
              <div className="lg:col-span-5 bg-[#171820] border border-[#C8A045]/40 rounded-2xl p-6 flex flex-col justify-between space-y-6">
                <div>
                  <div className="text-xs font-bold text-neutral-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
                    <Calculator className="w-4 h-4 text-[#C8A045]" />
                    <span>Financial Summary</span>
                  </div>

                  <div className="space-y-3.5 divide-y divide-white/5 text-xs">
                    <div className="pt-2 flex justify-between items-center">
                      <span className="text-neutral-400">Initial Contribution (9.33%)</span>
                      <span className="text-sm font-bold text-white">{formatRupees(initialContrib)}</span>
                    </div>

                    <div className="pt-3 flex justify-between items-center">
                      <span className="text-neutral-400">Annual AMC (~2%)</span>
                      <span className="font-semibold text-neutral-200">{formatRupees(annualAMC)}</span>
                    </div>

                    <div className="pt-3 flex justify-between items-center">
                      <span className="text-neutral-400">Total 5-Year AMC</span>
                      <span className="font-semibold text-neutral-200">{formatRupees(total5YrAMC)}</span>
                    </div>

                    <div className="pt-3 flex justify-between items-center">
                      <span className="text-neutral-300 font-bold">Cost Per Usage Day*</span>
                      <span className="text-base font-extrabold text-[#C8A045]">{formatRupees(costPerDay)} / day</span>
                    </div>
                  </div>
                </div>

                {/* Golden Framed Highlight Box (Screenshot 2 Match) */}
                <div className="bg-[#1f202b] border-2 border-[#C8A045] rounded-xl p-4 text-center shadow-[0_0_20px_rgba(200,160,69,0.2)]">
                  <div className="text-[10px] uppercase font-bold text-[#C8A045] tracking-widest flex items-center justify-center gap-1">
                    <span>Estimated Resale Share</span>
                    <Info className="w-3 h-3" />
                  </div>
                  <div className="text-[10px] text-neutral-400 mb-1">(Returned After 5 Years)</div>
                  <div className="text-lg font-extrabold text-white">
                    {formatRupees(estResaleLow)} - {formatRupees(estResaleHigh)}
                  </div>
                </div>

                <button
                  onClick={() => onRequestInvitation(selectedCar.name)}
                  className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#C8A045] to-[#b89028] text-black font-bold text-xs tracking-widest uppercase hover:shadow-[0_0_25px_rgba(200,160,69,0.5)] transition-all flex items-center justify-center gap-2"
                >
                  <span>APPLY FOR MEMBERSHIP</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

            </div>

          </div>

        </div>
      </section>

    </div>
  );
};
