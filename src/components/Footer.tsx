import React from 'react';
import { Phone, Mail, MapPin, ArrowUp, ShieldCheck } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#12141e] text-neutral-300 py-16 border-t border-[#C8A045]/20 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="mb-4">
              <a
                href="#hero"
                onClick={(e) => {
                  e.preventDefault();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-block"
              >
                <img
                  src="/logo.png"
                  alt="Privé Wheels"
                  className="h-[68px] sm:h-20 w-auto object-contain"
                />
              </a>
            </div>
            <p className="text-neutral-400 text-xs font-light leading-relaxed mb-4">
              DRIVE LUXURY. OWN SMARTER. India's premier fractional luxury car ownership platform operating across Bengaluru & major hubs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white font-bold uppercase tracking-widest text-xs mb-4">Quick Navigation</div>
            <ul className="space-y-2.5 font-light">
              <li><a href="#hero" className="hover:text-[#C8A045] transition-colors">Home</a></li>
              <li><a href="#how-it-works" className="hover:text-[#C8A045] transition-colors">How It Works</a></li>
              <li><a href="#cars" className="hover:text-[#C8A045] transition-colors">Available Cars</a></li>
              <li><a href="#calculator" className="hover:text-[#C8A045] transition-colors">Membership Calculator</a></li>
              <li><a href="#why-privewheels" className="hover:text-[#C8A045] transition-colors">Why PriveWheels</a></li>
              <li><a href="#faq" className="hover:text-[#C8A045] transition-colors">FAQ & Advisory</a></li>
            </ul>
          </div>

          {/* Popular Fleet */}
          <div>
            <div className="text-white font-bold uppercase tracking-widest text-xs mb-4">Featured Fleet</div>
            <ul className="space-y-2.5 font-light text-neutral-400">
              <li>Mercedes-Benz S-Class</li>
              <li>BMW 7 Series</li>
              <li>Range Rover Vogue / SV</li>
              <li>Audi A8 L</li>
              <li>Porsche Cayenne</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <div className="text-white font-bold uppercase tracking-widest text-xs mb-4">Bengaluru Concierge</div>
            <ul className="space-y-3 font-light text-neutral-300">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#C8A045]" />
                <a href="tel:+919876543210" className="hover:text-[#C8A045]">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C8A045]" />
                <a href="mailto:info@privewheels.com" className="hover:text-[#C8A045]">info@privewheels.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C8A045] shrink-0 mt-0.5" />
                <span>Indiranagar / UB City Hub, Bengaluru, Karnataka</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-light text-neutral-500">
          <div>
            © {new Date().getFullYear()} Privé Wheels India Pvt Ltd. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-[#C8A045] transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-[#C8A045] transition-colors">Co-Ownership Agreement</a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-[#14151a] hover:bg-[#C8A045] hover:text-black text-[#C8A045] border border-[#C8A045]/30 transition-all"
              title="Return to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
