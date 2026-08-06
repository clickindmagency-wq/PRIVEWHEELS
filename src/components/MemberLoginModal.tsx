import React, { useState } from 'react';
import { X, User, Phone, Lock, ChevronRight, ShieldCheck, CheckCircle2 } from 'lucide-react';

interface MemberLoginModalProps {
  onClose: () => void;
  onRequestMembership: () => void;
}

export const MemberLoginModal: React.FC<MemberLoginModalProps> = ({ onClose, onRequestMembership }) => {
  const [step, setStep] = useState<'login' | 'otp' | 'dashboard'>('login');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');

  const handleSendOTP = (e: React.FormEvent) => {
    e.preventDefault();
    if (!phone || phone.length < 10) {
      alert('Please enter a valid 10-digit phone number');
      return;
    }
    setStep('otp');
  };

  const handleVerifyOTP = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('dashboard');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in">
      <div className="relative w-full max-w-md bg-[#121317] border border-[#C8A045]/40 rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.9)]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-white/5 hover:bg-white/10 text-neutral-400 hover:text-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {step === 'login' && (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045] mb-4">
              <User className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">Privé Member Portal</h2>
            <p className="text-xs text-neutral-400 font-light mb-6">Enter your registered mobile number to access your membership portal</p>

            <form onSubmit={handleSendOTP} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                  Mobile Number
                </label>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-[#C8A045]">+91</span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))}
                    placeholder="98765 43210"
                    className="w-full bg-[#181920] border border-white/10 rounded-xl py-3 pl-14 pr-4 text-white text-sm focus:outline-none focus:border-[#C8A045]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C8A045] hover:bg-[#dfb858] text-black font-bold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(200,160,69,0.3)] transition-all flex items-center justify-center gap-2"
              >
                <span>GET ACCESS CODE (OTP)</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </form>

            <div className="mt-6 pt-6 border-t border-white/5 text-center">
              <span className="text-xs text-neutral-400 block mb-2">Not a member yet?</span>
              <button
                onClick={() => {
                  onClose();
                  onRequestMembership();
                }}
                className="text-xs text-[#C8A045] hover:underline font-semibold"
              >
                Apply for Fractional Membership →
              </button>
            </div>
          </div>
        )}

        {step === 'otp' && (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045] mb-4">
              <Lock className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">Verify Security Code</h2>
            <p className="text-xs text-neutral-400 font-light mb-6">Enter the 4-digit OTP sent to +91 {phone}</p>

            <form onSubmit={handleVerifyOTP} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1.5">
                  One-Time Password (OTP)
                </label>
                <input
                  type="text"
                  required
                  maxLength={4}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-[#181920] border border-white/10 rounded-xl py-3 text-center text-xl font-mono tracking-[0.5em] text-[#C8A045] focus:outline-none focus:border-[#C8A045]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C8A045] hover:bg-[#dfb858] text-black font-bold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(200,160,69,0.3)] transition-all"
              >
                VERIFY & ENTER PORTAL
              </button>
            </form>

            <div className="mt-4 text-center">
              <button
                onClick={() => setStep('login')}
                className="text-xs text-neutral-400 hover:text-white"
              >
                ← Change Phone Number
              </button>
            </div>
          </div>
        )}

        {step === 'dashboard' && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-[#C8A045]/20 border border-[#C8A045] text-[#C8A045] flex items-center justify-center text-lg font-bold">
                RM
              </div>
              <div>
                <h3 className="text-lg font-bold text-white">Rajesh Mehta</h3>
                <span className="text-[10px] text-[#C8A045] uppercase font-mono tracking-wider">
                  MEMBER ID: PV-BLR-049
                </span>
              </div>
            </div>

            <div className="bg-[#181920] border border-white/10 rounded-2xl p-4 space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400">Assigned Car:</span>
                <span className="text-white font-bold">Mercedes-Benz S-Class</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400">Ownership Share:</span>
                <span className="text-[#C8A045] font-mono font-bold">9.33% Equity</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400">Annual Quota Remaining:</span>
                <span className="text-emerald-400 font-bold">38 / 45 Days</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-neutral-400">Next Reserved Drive:</span>
                <span className="text-white font-medium">12th - 16th June 2025</span>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 bg-emerald-500/10 border border-emerald-500/30 rounded-xl text-xs text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Chauffeur & Zero-Dep Insurance Active</span>
            </div>

            <button
              onClick={onClose}
              className="w-full py-3 rounded-xl border border-[#C8A045]/40 text-[#C8A045] font-bold text-xs uppercase tracking-wider hover:bg-[#C8A045]/10"
            >
              CLOSE DASHBOARD
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
