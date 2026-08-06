import React from 'react';
import { ValueCalculator } from '../components/ValueCalculator';
import { MembershipTiers } from '../components/MembershipTiers';
import { InvitationForm } from '../components/InvitationForm';
import { ArrowLeft, Calculator, TrendingUp, DollarSign, ShieldCheck, PieChart, FileCheck2 } from 'lucide-react';
import { motion } from 'motion/react';

interface CalculatorPageProps {
  onBackToHome: () => void;
  onRequestInvitation: (vehicleName?: string) => void;
}

export const CalculatorPage: React.FC<CalculatorPageProps> = ({
  onBackToHome,
  onRequestInvitation
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="pt-28 pb-16 bg-gradient-to-b from-[#161826] via-[#1a1d2c] to-[#141622] min-h-screen text-white"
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
          PAGE: <span className="text-[#C8A045]">MEMBERSHIP CALCULATOR & TIERS</span>
        </div>
      </div>

      {/* Hero Header */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-12 pb-12">
        <span className="px-4 py-1.5 rounded-full bg-[#C8A045]/15 border border-[#C8A045]/40 text-[#C8A045] text-[11px] font-bold tracking-[0.2em] uppercase mb-6 inline-block">
          FINANCIAL ENGINEERING & ROI
        </span>
        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-6">
          Ownership <span className="font-serif italic text-[#C8A045]">Financial Calculator</span>
        </h1>
        <p className="text-neutral-300 text-base sm:text-lg font-light leading-relaxed max-w-3xl mx-auto">
          Calculate your exact capital savings, cost per day, annual maintenance breakdown, and 5-year resale capital return when co-owning through Privé Wheels.
        </p>
      </div>

      {/* Main Interactive Calculator */}
      <ValueCalculator onRequestInvitation={(vName) => onRequestInvitation(vName)} />

      {/* Corporate Tax Depreciation & Expense Savings Section */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-white/10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-[#C8A045] mb-2 block">
            TAX ADVANTAGE & CORPORATE DEDUCTION
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Corporate Expense & <span className="font-serif italic text-[#C8A045]">GST Savings</span>
          </h2>
          <p className="text-neutral-300 text-sm font-light leading-relaxed mt-2">
            Indian corporate entities, LLPs, and private wealth firms can write off 1/12th fractional contributions as business operational expenses.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <FileCheck2 className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">100% Tax Deductible Expense</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Invoices for AMC and fractional share contributions are issued by our corporate entity, enabling 25–30% tax savings on corporate income tax.
            </p>
          </div>

          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <PieChart className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Input Tax Credit (ITC)</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              Registered business entities can claim GST input tax credits on operational maintenance and chauffeur invoices.
            </p>
          </div>

          <div className="bg-[#202434] p-8 rounded-2xl border border-[#C8A045]/30 space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-xl bg-[#C8A045]/15 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045]">
              <TrendingUp className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">Preserved Capital Yield</h3>
            <p className="text-xs text-neutral-300 font-light leading-relaxed">
              By deploying ₹20 Lakhs instead of ₹2.17 Crore, you preserve ₹1.97 Crore in capital to earn 12–15% annual returns in active wealth investments.
            </p>
          </div>
        </div>
      </section>

      {/* Membership Tiers Section */}
      <MembershipTiers onRequestInvitation={(tier) => onRequestInvitation(`Membership Tier: ${tier}`)} />

      {/* Application Form */}
      <InvitationForm initialVehicle="Mercedes-Benz S-Class" />
    </motion.div>
  );
};
