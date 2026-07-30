import React from 'react';
import { Crown, Phone, Mail, MapPin, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#080605] text-[#b8ad98] py-16 border-t border-amber-900/30 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Brand Column */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-[#1a140f] border border-amber-500/40 flex items-center justify-center">
                <Crown className="w-5 h-5 text-amber-400" />
              </div>
              <span className="font-cinzel text-xl font-bold text-white tracking-widest">
                PRIVÉ <span className="text-gold-gradient font-light">WHEELS</span>
              </span>
            </div>
            <p className="text-[#a09480] text-xs font-light leading-relaxed mb-4">
              Your Key to Luxury. Without Ownership. Redefining fractional luxury car access across London, Geneva, Dubai, and Miami.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <div className="text-white font-bold uppercase tracking-widest text-xs mb-4">Quick Links</div>
            <ul className="space-y-2.5 font-light">
              <li><a href="#hero" className="hover:text-amber-300 transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-amber-300 transition-colors">About Us</a></li>
              <li><a href="#collection" className="hover:text-amber-300 transition-colors">Browse Cars</a></li>
              <li><a href="#membership" className="hover:text-amber-300 transition-colors">Membership Plans</a></li>
              <li><a href="#events" className="hover:text-amber-300 transition-colors">Events</a></li>
              <li><a href="#faqs" className="hover:text-amber-300 transition-colors">FAQs</a></li>
              <li><a href="#blog" className="hover:text-amber-300 transition-colors">Blog</a></li>
              <li><a href="#contact" className="hover:text-amber-300 transition-colors">Contact</a></li>
            </ul>
          </div>

          {/* Fleet Highlights */}
          <div>
            <div className="text-white font-bold uppercase tracking-widest text-xs mb-4">Pinnacle Fleet</div>
            <ul className="space-y-2.5 font-light text-[#a09480]">
              <li>Rolls-Royce Spectre</li>
              <li>Mercedes-Maybach S 680</li>
              <li>Bentley Continental GT</li>
              <li>Range Rover SV Intrepid</li>
              <li>Ferrari 296 GTS Spider</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <div className="text-white font-bold uppercase tracking-widest text-xs mb-4">Private Advisory</div>
            <ul className="space-y-3 font-light text-[#b8ad98]">
              <li className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-amber-400" />
                <a href="tel:+919876543210" className="hover:text-amber-300">+91 98765 43210</a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-amber-400" />
                <a href="mailto:info@privewheels.com" className="hover:text-amber-300">info@privewheels.com</a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>Mayfair, London • DIFC, Dubai • Geneva</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-amber-900/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] font-light text-[#948773]">
          <div>
            © {new Date().getFullYear()} Privé Wheels International S.A. All rights reserved.
          </div>

          <div className="flex items-center gap-6">
            <a href="#contact" className="hover:text-amber-300 transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-amber-300 transition-colors">Terms of Service</a>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-full bg-[#1c1611] hover:bg-amber-400 hover:text-black text-amber-300 border border-amber-500/20 transition-all"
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
