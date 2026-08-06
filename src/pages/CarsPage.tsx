import React, { useState } from 'react';
import { FleetSlider } from '../components/FleetSlider';
import { ThreeCarViewer } from '../components/ThreeCarViewer';
import { VehicleDetailModal } from '../components/VehicleDetailModal';
import { InvitationForm } from '../components/InvitationForm';
import { Vehicle } from '../types';
import { VEHICLES_DATA } from '../data/mockData';
import { ArrowLeft, Box, Sparkles, ShieldCheck, Check } from 'lucide-react';
import { motion } from 'motion/react';

interface CarsPageProps {
  onBackToHome: () => void;
  onRequestInvitation: (vehicleName?: string) => void;
}

export const CarsPage: React.FC<CarsPageProps> = ({
  onBackToHome,
  onRequestInvitation
}) => {
  const [selectedVehicleModal, setSelectedVehicleModal] = useState<Vehicle | null>(null);
  const [show3DViewer, setShow3DViewer] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-28 pb-16 bg-gradient-to-b from-[#151724] via-[#1a1d2c] to-[#141622] min-h-screen text-white"
    >
      {/* Top Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-8 border-b border-white/10 flex items-center justify-between">
        <button
          onClick={onBackToHome}
          className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider text-[#C8A045] hover:text-white transition-colors bg-[#202434] px-4 py-2 rounded-full border border-[#C8A045]/30"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>RETURN TO HOME</span>
        </button>

        <div className="text-xs text-neutral-400 font-mono uppercase tracking-widest">
          PAGE: <span className="text-[#C8A045]">FLEET & CARS CATALOG</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-12">
        <span className="px-4 py-1.5 rounded-full bg-[#C8A045]/15 border border-[#C8A045]/40 text-[#C8A045] text-[11px] font-bold tracking-[0.2em] uppercase mb-6 inline-block">
          CURATED LUXURY FLEET 2026
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          The Privé <span className="font-serif italic text-[#C8A045]">Luxury Fleet</span>
        </h1>
        <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed max-w-3xl mx-auto">
          Every vehicle in our fleet is brand new, high-specification, maintained in climate-controlled hubs, and delivered with a dedicated uniformed chauffeur.
        </p>

        {/* 3D Viewer Toggle Bar */}
        <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-full bg-[#202434] border border-[#C8A045]/30">
          <button
            onClick={() => setShow3DViewer(true)}
            className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all flex items-center gap-2 ${
              show3DViewer
                ? 'bg-[#C8A045] text-black shadow-md'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>3D INTERACTIVE VIEWER</span>
          </button>
          <button
            onClick={() => setShow3DViewer(false)}
            className={`px-5 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-all ${
              !show3DViewer
                ? 'bg-[#C8A045] text-black shadow-md'
                : 'text-neutral-300 hover:text-white'
            }`}
          >
            CATALOG GRID
          </button>
        </div>
      </div>

      {/* 3D Car Viewer Block */}
      {show3DViewer && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
          <ThreeCarViewer
            onSelectVehicle={(v) => setSelectedVehicleModal(v)}
            onRequestInvitation={(name) => onRequestInvitation(name)}
          />
        </div>
      )}

      {/* Main Fleet Slider & Grid */}
      <FleetSlider
        onSelectVehicleForModal={(vehicle) => setSelectedVehicleModal(vehicle)}
        onRequestInvitationForVehicle={(vehName) => onRequestInvitation(vehName)}
      />

      {/* Detailed Spec Comparison Table */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            COMPARISON SPECS
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Full Ownership vs <span className="font-serif italic text-[#C8A045]">1/12th Fractional Share</span>
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-neutral-300 border-collapse border border-white/10 rounded-2xl overflow-hidden bg-[#202434]">
            <thead>
              <tr className="bg-[#282d40] border-b border-white/10 text-[#C8A045] font-bold text-xs tracking-wider uppercase">
                <th className="p-4">Feature Metric</th>
                <th className="p-4 text-neutral-400">Direct Purchase (100% Cost)</th>
                <th className="p-4 bg-[#C8A045]/15 text-[#C8A045]">Privé 1/12th Fractional Ownership</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-light">
              <tr>
                <td className="p-4 font-bold text-white">Initial Capital Required</td>
                <td className="p-4 text-neutral-400">₹2.17 Cr (Mercedes S-Class)</td>
                <td className="p-4 text-[#C8A045] font-bold font-mono">₹20.24 Lakhs (9.33%)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Annual Depreciation Risk</td>
                <td className="p-4 text-neutral-400">100% borne by single owner (~₹35L/yr loss)</td>
                <td className="p-4 text-white">Shared equally among 12 members (~₹2.9L/yr)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Chauffeur & Driver Payroll</td>
                <td className="p-4 text-neutral-400">₹3.5 Lakhs / year salary + bonuses</td>
                <td className="p-4 text-[#C8A045] font-bold">Included (Zero payroll liability)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Annual Maintenance & Detailing</td>
                <td className="p-4 text-neutral-400">₹2.5 - ₹4.0 Lakhs / year out of pocket</td>
                <td className="p-4 text-[#C8A045] font-bold">100% Managed & Covered</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">Guaranteed Annual Usage</td>
                <td className="p-4 text-neutral-400">Sits idle 85% of year in garage</td>
                <td className="p-4 text-white">45 Days / year (3.75 days per month)</td>
              </tr>
              <tr>
                <td className="p-4 font-bold text-white">5-Year Resale Capital Return</td>
                <td className="p-4 text-neutral-400">Owner handles hassle of finding buyers</td>
                <td className="p-4 text-[#C8A045] font-bold">100% Liquidation payout returned</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Application Form */}
      <InvitationForm initialVehicle="Mercedes-Benz S-Class" />

      {/* Vehicle Modal */}
      {selectedVehicleModal && (
        <VehicleDetailModal
          vehicle={selectedVehicleModal}
          onClose={() => setSelectedVehicleModal(null)}
          onRequestInvitation={(vehName) => onRequestInvitation(vehName)}
        />
      )}
    </motion.div>
  );
};
