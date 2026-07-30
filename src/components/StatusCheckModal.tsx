import React, { useState } from 'react';
import { X, ShieldCheck, Search, Crown, CheckCircle2, Clock } from 'lucide-react';
import { ApplicationSubmission } from '../types';

interface StatusCheckModalProps {
  onClose: () => void;
}

export const StatusCheckModal: React.FC<StatusCheckModalProps> = ({ onClose }) => {
  const [query, setQuery] = useState('');
  const [foundSubmission, setFoundSubmission] = useState<ApplicationSubmission | null>(null);
  const [searched, setSearched] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    try {
      const stored: ApplicationSubmission[] = JSON.parse(localStorage.getItem('prive_applications') || '[]');
      const match = stored.find(
        sub => sub.referenceCode.toLowerCase() === query.trim().toLowerCase() ||
               sub.email.toLowerCase() === query.trim().toLowerCase()
      );

      setFoundSubmission(match || null);
      setSearched(true);
    } catch {
      setFoundSubmission(null);
      setSearched(true);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4">
      <div className="glass-prive rounded-3xl max-w-lg w-full p-8 border-amber-500/40 relative overflow-hidden bg-zinc-950">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-neutral-400 hover:text-white p-2 rounded-full bg-white/5"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-emerald-400 uppercase tracking-widest font-semibold">Candidate Lookup</span>
            <h3 className="font-display-luxury text-xl font-bold text-white">Application Vetting Status</h3>
          </div>
        </div>

        <form onSubmit={handleSearch} className="mb-6">
          <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">
            Enter Reference Code or Primary Email
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              placeholder="e.g. PW-8492 or email@domain.com"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="flex-1 px-4 py-3 rounded-xl bg-zinc-900 border border-white/10 text-white placeholder-neutral-500 text-sm focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="px-5 py-3 rounded-xl bg-amber-400 text-black font-semibold text-xs uppercase tracking-wider hover:bg-amber-300 transition-colors flex items-center gap-1.5"
            >
              <Search className="w-4 h-4" />
              <span>Lookup</span>
            </button>
          </div>
        </form>

        {searched && (
          <div>
            {foundSubmission ? (
              <div className="bg-zinc-900 border border-amber-500/30 p-5 rounded-2xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-3">
                  <span className="text-xs text-neutral-400">Reference Number:</span>
                  <span className="font-mono font-bold text-amber-300 text-sm">{foundSubmission.referenceCode}</span>
                </div>

                <div className="space-y-2 text-xs mb-4">
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Applicant Name:</span>
                    <span className="text-white font-medium">{foundSubmission.fullName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Preferred Vehicle:</span>
                    <span className="text-emerald-400 font-medium">{foundSubmission.preferredCar}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-neutral-400">Submission Date:</span>
                    <span className="text-neutral-300">{foundSubmission.submittedAt}</span>
                  </div>
                </div>

                <div className="bg-emerald-950/60 border border-emerald-500/30 p-3 rounded-xl flex items-center gap-3">
                  <Clock className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                  <div className="text-xs text-emerald-300">
                    <strong className="block font-semibold">Status: Under Private Review</strong>
                    <span>Selection Committee evaluating candidate profile.</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="bg-zinc-900 border border-white/10 p-5 rounded-2xl text-center">
                <p className="text-xs text-neutral-400">
                  No application found matching <strong className="text-white">{query}</strong>. Please verify your reference code or submit a new invitation request.
                </p>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
