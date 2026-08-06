import React, { useState } from 'react';
import { X, Download, FileText, CheckCircle2 } from 'lucide-react';

interface BrochureModalProps {
  onClose: () => void;
}

export const BrochureModal: React.FC<BrochureModalProps> = ({ onClose }) => {
  const [downloaded, setDownloaded] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    city: 'Bengaluru'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDownloaded(true);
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

        {!downloaded ? (
          <div>
            <div className="w-12 h-12 rounded-2xl bg-[#C8A045]/10 border border-[#C8A045]/40 flex items-center justify-center text-[#C8A045] mb-4">
              <FileText className="w-6 h-6" />
            </div>

            <h2 className="text-2xl font-bold text-white mb-1">Download Prospectus</h2>
            <p className="text-xs text-neutral-400 font-light mb-6">
              Get instant access to the official 16-page Privé Wheels Fractional Ownership Prospectus.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. Vikramaditya Rao"
                  className="w-full bg-[#181920] border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-[#C8A045]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  maxLength={10}
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="98765 43210"
                  className="w-full bg-[#181920] border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-[#C8A045]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="name@company.com"
                  className="w-full bg-[#181920] border border-white/10 rounded-xl py-2.5 px-4 text-white text-sm focus:outline-none focus:border-[#C8A045]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#C8A045] hover:bg-[#dfb858] text-black font-bold text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(200,160,69,0.3)] transition-all flex items-center justify-center gap-2 mt-2"
              >
                <Download className="w-4 h-4" />
                <span>DOWNLOAD PROSPECTUS PDF</span>
              </button>
            </form>
          </div>
        ) : (
          <div className="text-center py-6 space-y-4">
            <div className="w-16 h-16 rounded-full bg-[#C8A045]/20 border-2 border-[#C8A045] text-[#C8A045] flex items-center justify-center mx-auto shadow-[0_0_30px_rgba(200,160,69,0.4)]">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <h3 className="text-xl font-bold text-white">Prospectus Download Started!</h3>
            <p className="text-xs text-neutral-300 leading-relaxed max-w-xs mx-auto">
              Thank you {formData.name}. The Privé Wheels 16-page Fractional Ownership Prospectus has been sent to your email and is downloading now.
            </p>

            <button
              onClick={onClose}
              className="px-6 py-3 rounded-xl bg-[#C8A045] text-black font-bold text-xs tracking-widest uppercase"
            >
              DONE
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
