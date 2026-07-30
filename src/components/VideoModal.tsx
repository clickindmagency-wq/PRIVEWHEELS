import React, { useState } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Sparkles, ShieldCheck } from 'lucide-react';

interface VideoModalProps {
  onClose: () => void;
  onRequestInvitation: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ onClose, onRequestInvitation }) => {
  const [isPlaying, setIsPlaying] = useState(true);

  return (
    <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-4">
      <div className="relative max-w-5xl w-full glass-prive rounded-3xl overflow-hidden border-amber-500/40 shadow-[0_0_80px_rgba(212,175,55,0.2)]">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-20 text-neutral-400 hover:text-white p-2.5 rounded-full bg-black/60 border border-white/10 backdrop-blur-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Video Frame Simulation */}
        <div className="relative aspect-video bg-zinc-950 overflow-hidden group">
          {/* Simulated Video Poster / Background */}
          <img
            src="/src/assets/images/prive_hero_villa_1785447721324.jpg"
            alt="Privé Wheels Experience"
            referrerPolicy="no-referrer"
            className={`w-full h-full object-cover transition-transform duration-10000 ${
              isPlaying ? 'scale-110 animate-pulse' : 'scale-100'
            }`}
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/40"></div>

          {/* Overlay Text */}
          <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12 z-10 pointer-events-none">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              <span className="text-xs uppercase tracking-[0.3em] font-bold text-amber-300">
                PRIVÉ CINEMATIC EXPERIENCE REEL
              </span>
            </div>

            <div>
              <div className="text-xs uppercase tracking-widest text-emerald-400 font-semibold mb-2">
                4K Ultra-Definition Preview
              </div>
              <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white max-w-2xl leading-tight mb-4">
                The Art Of Fractional Prestige
              </h2>
              <p className="text-sm text-neutral-300 font-light max-w-xl">
                Witness the seamless synergy between Rolls-Royce craftsmanship, white-glove chauffeur logistics, and 9.33% fractional equity liberation.
              </p>
            </div>
          </div>

          {/* Video Play/Pause Overlay Control */}
          <div className="absolute inset-0 flex items-center justify-center z-10">
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-20 h-20 rounded-full bg-amber-400/20 border border-amber-400/60 backdrop-blur-md flex items-center justify-center text-amber-300 hover:scale-110 hover:bg-amber-400 hover:text-black transition-all shadow-[0_0_30px_rgba(212,175,55,0.4)]"
            >
              {isPlaying ? <Pause className="w-8 h-8" /> : <Play className="w-8 h-8 ml-1 fill-current" />}
            </button>
          </div>
        </div>

        {/* Video Control Bar & CTA */}
        <div className="p-6 bg-zinc-950 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-neutral-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Privé Wheels Official Brand Showcase</span>
          </div>

          <button
            onClick={() => {
              onClose();
              onRequestInvitation();
            }}
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 text-black font-semibold text-xs tracking-widest uppercase hover:opacity-95 transition-opacity"
          >
            Request Your Invitation
          </button>
        </div>

      </div>
    </div>
  );
};
