import React, { useState } from 'react';
import { ApplicationFormData, ApplicationSubmission } from '../types';
import { VEHICLES_DATA } from '../data/mockData';
import { Crown, CheckCircle2, Send, Lock } from 'lucide-react';

interface InvitationFormProps {
  initialVehicle?: string;
  onSubmittedSuccess?: (submission: ApplicationSubmission) => void;
}

export const InvitationForm: React.FC<InvitationFormProps> = ({
  initialVehicle = 'Rolls-Royce Spectre',
  onSubmittedSuccess
}) => {
  const [formData, setFormData] = useState<ApplicationFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: '',
    occupation: '',
    annualIncome: '$500,000 - $1,000,000',
    preferredCar: initialVehicle,
    membershipTier: 'Reserve',
    reasonForJoining: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedSubmission, setSubmittedSubmission] = useState<ApplicationSubmission | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const refCode = `PW-${Math.floor(1000 + Math.random() * 9000)}`;
      const submission: ApplicationSubmission = {
        ...formData,
        id: Date.now().toString(),
        submittedAt: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric'
        }),
        status: 'Under Vetting',
        referenceCode: refCode
      };

      try {
        const existing = JSON.parse(localStorage.getItem('prive_applications') || '[]');
        existing.unshift(submission);
        localStorage.setItem('prive_applications', JSON.stringify(existing));
      } catch (err) {
        console.warn('LocalStorage save error', err);
      }

      setIsSubmitting(false);
      setSubmittedSubmission(submission);
      if (onSubmittedSuccess) onSubmittedSuccess(submission);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-[#0c0a08] relative border-t border-amber-900/20 scroll-mt-10">
      <div id="invitation-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Card Container */}
        <div className="glass-prive p-8 sm:p-12 rounded-3xl border-amber-500/40 shadow-[0_0_50px_rgba(212,175,55,0.15)] bg-[#15110d]">
          
          {submittedSubmission ? (
            /* Success State Screen */
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center mx-auto mb-6 text-emerald-400">
                <CheckCircle2 className="w-10 h-10 animate-bounce" />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-400/10 border border-amber-400/30 text-amber-300 text-xs font-semibold uppercase tracking-widest mb-4">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span>Private Application Received</span>
              </div>

              <h3 className="font-display-luxury text-3xl sm:text-4xl font-bold text-white mb-3">
                Welcome To The Vetting Process
              </h3>

              <p className="text-sm text-[#c8bfae] font-light max-w-lg mx-auto mb-8 leading-relaxed">
                Your invitation request has been logged confidentially. The Privé Selection Committee will review your candidate profile within 48 hours.
              </p>

              {/* Reference Ticket Box */}
              <div className="bg-[#1c1611] border border-amber-500/30 p-6 rounded-2xl max-w-md mx-auto mb-8 text-left">
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-3 mb-3 text-xs">
                  <span className="text-[#a09480]">Candidate Reference No:</span>
                  <span className="font-mono font-bold text-amber-400 text-sm">{submittedSubmission.referenceCode}</span>
                </div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#a09480]">Applicant:</span>
                  <span className="font-semibold text-white">{submittedSubmission.fullName}</span>
                </div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-[#a09480]">Preferred Asset:</span>
                  <span className="font-semibold text-amber-300">{submittedSubmission.preferredCar}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#a09480]">Vetting Status:</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-semibold text-[10px] uppercase">
                    {submittedSubmission.status}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSubmittedSubmission(null)}
                className="px-6 py-2.5 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white/20 transition-colors"
              >
                Submit Additional Application
              </button>
            </div>
          ) : (
            /* Main Form */
            <div>
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-amber-300 text-xs font-medium tracking-widest uppercase mb-4 border border-amber-500/20 bg-amber-500/10">
                  <Lock className="w-3.5 h-3.5 text-amber-400" />
                  <span>Confidential Membership Protocol</span>
                </div>

                <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                  Request Your <br />
                  <span className="text-gold-gradient italic font-serif-luxury font-normal">
                    Private Invitation
                  </span>
                </h2>

                <p className="text-[#c8bfae] text-sm font-light max-w-xl mx-auto">
                  Complete the application below. All submissions are treated under strict non-disclosure protocol and evaluated within 48 hours.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="Lord / Lady / Dr. / Mr. / Ms."
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white placeholder-[#786c58] text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Private Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white placeholder-[#786c58] text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Email & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Primary Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="info@privewheels.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white placeholder-[#786c58] text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Primary City & Country *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="London, Dubai, Mumbai, Geneva..."
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white placeholder-[#786c58] text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>
                </div>

                {/* Occupation & Annual Income */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Occupation / Business *
                    </label>
                    <input
                      type="text"
                      name="occupation"
                      required
                      placeholder="Managing Director / Founder / Surgeon"
                      value={formData.occupation}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white placeholder-[#786c58] text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Annual Income Band (Optional)
                    </label>
                    <select
                      name="annualIncome"
                      value={formData.annualIncome}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="$250,000 - $500,000">$250,000 - $500,000</option>
                      <option value="$500,000 - $1,000,000">$500,000 - $1,000,000</option>
                      <option value="$1,000,000 - $5,000,000">$1,000,000 - $5,000,000</option>
                      <option value="$5,000,000+">$5,000,000+</option>
                      <option value="Prefer Not To Disclose">Prefer Not To Disclose</option>
                    </select>
                  </div>
                </div>

                {/* Preferred Car & Membership Tier */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Preferred Initial Luxury Asset
                    </label>
                    <select
                      name="preferredCar"
                      value={formData.preferredCar}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      {VEHICLES_DATA.map((car) => (
                        <option key={car.id} value={car.name}>
                          {car.name} (${car.fractionalCost.toLocaleString()} Share)
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                      Desired Allocation Plan
                    </label>
                    <select
                      name="membershipTier"
                      value={formData.membershipTier}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white text-sm focus:outline-none focus:border-amber-400 transition-colors"
                    >
                      <option value="Apex">Apex Plan (45 Days / 1 Asset)</option>
                      <option value="Reserve">Reserve Plan (60 Days / Multi-Fleet)</option>
                      <option value="Sovereign">Sovereign Plan (90 Days / Global)</option>
                    </select>
                  </div>
                </div>

                {/* Reason For Joining Statement */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-amber-300 font-semibold mb-2">
                    Why would you like to join Privé Wheels? *
                  </label>
                  <textarea
                    name="reasonForJoining"
                    required
                    rows={4}
                    placeholder="Briefly describe your driving requirements, travel habits, or lifestyle preferences..."
                    value={formData.reasonForJoining}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#1c1611] border border-amber-500/20 text-white placeholder-[#786c58] text-sm focus:outline-none focus:border-amber-400 transition-colors"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-semibold text-xs sm:text-sm uppercase tracking-[0.2em] shadow-[0_0_35px_rgba(212,175,55,0.4)] hover:shadow-[0_0_50px_rgba(212,175,55,0.6)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Transmitting Confidential Profile...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black" />
                        <span>Request My Invitation</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-[10px] text-[#a09480] text-center font-light pt-2">
                  🔒 Encrypted with 256-Bit SSL. Your details are never shared with third parties or dealers.
                </div>

              </form>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
