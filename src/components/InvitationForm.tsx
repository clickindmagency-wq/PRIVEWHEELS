import React, { useState } from 'react';
import { ApplicationFormData, ApplicationSubmission } from '../types';
import { VEHICLES_DATA } from '../data/mockData';
import { Crown, CheckCircle2, Send, Lock, ShieldCheck } from 'lucide-react';

interface InvitationFormProps {
  initialVehicle?: string;
  onSubmittedSuccess?: (submission: ApplicationSubmission) => void;
}

export const InvitationForm: React.FC<InvitationFormProps> = ({
  initialVehicle = 'Mercedes-Benz S-Class',
  onSubmittedSuccess
}) => {
  const [formData, setFormData] = useState<ApplicationFormData>({
    fullName: '',
    phone: '',
    email: '',
    city: 'Bengaluru',
    occupation: '',
    annualIncome: '₹50 Lakh - ₹1 Crore',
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
      const refCode = `PW-BLR-${Math.floor(1000 + Math.random() * 9000)}`;
      const submission: ApplicationSubmission = {
        ...formData,
        id: Date.now().toString(),
        submittedAt: new Date().toLocaleDateString('en-IN', {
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
    }, 1000);
  };

  return (
    <section id="contact" className="py-24 bg-[#0a0b0d] relative border-b border-white/5 scroll-mt-10">
      <div id="invitation-form" className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Card Container */}
        <div className="bg-[#121317] p-8 sm:p-12 rounded-3xl border border-[#C8A045]/40 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          
          {submittedSubmission ? (
            /* Success State Screen */
            <div className="text-center py-8">
              <div className="w-20 h-20 rounded-full bg-[#C8A045]/20 border border-[#C8A045] flex items-center justify-center mx-auto mb-6 text-[#C8A045] shadow-[0_0_30px_rgba(200,160,69,0.4)]">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C8A045]/10 border border-[#C8A045]/40 text-[#C8A045] text-xs font-semibold uppercase tracking-widest mb-4">
                <Crown className="w-3.5 h-3.5 text-[#C8A045]" />
                <span>Application Received Confidential</span>
              </div>

              <h3 className="text-3xl sm:text-4xl font-bold text-white mb-3">
                Welcome To Privé Vetting
              </h3>

              <p className="text-xs sm:text-sm text-neutral-300 font-light max-w-lg mx-auto mb-8 leading-relaxed">
                Your application for fractional membership has been logged. Our Bengaluru Relationship Manager will review your details within 24 hours.
              </p>

              {/* Reference Ticket Box */}
              <div className="bg-[#181920] border border-[#C8A045]/30 p-6 rounded-2xl max-w-md mx-auto mb-8 text-left">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3 text-xs">
                  <span className="text-neutral-400">Application Reference No:</span>
                  <span className="font-mono font-bold text-[#C8A045] text-sm">{submittedSubmission.referenceCode}</span>
                </div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-neutral-400">Applicant:</span>
                  <span className="font-semibold text-white">{submittedSubmission.fullName}</span>
                </div>
                <div className="flex items-center justify-between text-xs mb-2">
                  <span className="text-neutral-400">Selected Vehicle:</span>
                  <span className="font-semibold text-[#C8A045]">{submittedSubmission.preferredCar}</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-neutral-400">Status:</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-500/30 font-semibold text-[10px] uppercase">
                    {submittedSubmission.status}
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSubmittedSubmission(null)}
                className="px-6 py-2.5 rounded-full bg-white/10 text-white text-xs font-semibold uppercase tracking-widest hover:bg-white/20 transition-colors"
              >
                Submit Additional Request
              </button>
            </div>
          ) : (
            /* Main Form */
            <div>
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[#C8A045] text-xs font-medium tracking-widest uppercase mb-4 border border-[#C8A045]/30 bg-[#C8A045]/10">
                  <Lock className="w-3.5 h-3.5 text-[#C8A045]" />
                  <span>Confidential Reservation Protocol</span>
                </div>

                <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
                  Reserve Your <br />
                  <span className="font-serif italic font-normal text-[#C8A045]">
                    Fractional Membership
                  </span>
                </h2>

                <p className="text-neutral-400 text-xs sm:text-sm font-light max-w-xl mx-auto">
                  Complete the application below to secure your place in a 12-member co-ownership group.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Name & Phone */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      required
                      placeholder="e.g. Vikramaditya Rao"
                      value={formData.fullName}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      required
                      maxLength={10}
                      placeholder="98765 43210"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                    />
                  </div>
                </div>

                {/* Email & City */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                      City & Location *
                    </label>
                    <input
                      type="text"
                      name="city"
                      required
                      placeholder="Bengaluru (Indiranagar / UB City / Koramangala)"
                      value={formData.city}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                    />
                  </div>
                </div>

                {/* Occupation & Preferred Car */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                      Profession / Business *
                    </label>
                    <input
                      type="text"
                      name="occupation"
                      required
                      placeholder="Tech Founder / MD / Senior Executive"
                      value={formData.occupation}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                      Preferred Car Model
                    </label>
                    <select
                      name="preferredCar"
                      value={formData.preferredCar}
                      onChange={handleChange}
                      className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                    >
                      {VEHICLES_DATA.map((car) => (
                        <option key={car.id} value={car.name}>
                          {car.name} (9.33% Share: ₹{(car.fractionalCost / 100000).toFixed(2)} Lakh)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Reason / Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-widest text-neutral-300 font-semibold mb-2">
                    Usage Requirements or Special Requests
                  </label>
                  <textarea
                    name="reasonForJoining"
                    rows={3}
                    placeholder="E.g., Airport transfers, executive weekend getaways, client hospitality..."
                    value={formData.reasonForJoining}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl bg-[#181920] border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-[#C8A045] transition-colors"
                  ></textarea>
                </div>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-full bg-gradient-to-r from-[#C8A045] via-[#dfb858] to-[#ab8428] text-black font-bold text-xs sm:text-sm uppercase tracking-widest shadow-[0_0_35px_rgba(200,160,69,0.35)] hover:shadow-[0_0_50px_rgba(200,160,69,0.6)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span className="animate-pulse">Submitting Confidential Application...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-black" />
                        <span>RESERVE MEMBERSHIP NOW</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="text-[10px] text-neutral-500 text-center font-light pt-2 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#C8A045]" />
                  <span>256-Bit SSL Encrypted • 100% Confidential Non-Disclosure Guaranteed</span>
                </div>

              </form>
            </div>
          )}

        </div>

      </div>
    </section>
  );
};
