import React, { useState, useEffect } from 'react';
import { Phone, Mail, Smartphone, Menu, X, ChevronRight, Crown } from 'lucide-react';

interface NavbarProps {
  onRequestInvitation: () => void;
  onOpenStatusCheck: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onRequestInvitation, onOpenStatusCheck }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#hero' },
    { name: 'ABOUT US', href: '#about' },
    { name: 'BROWSE CARS', href: '#collection' },
    { name: 'MEMBERSHIP PLANS', href: '#membership' },
    { name: 'EVENTS', href: '#events' },
    { name: 'FAQS', href: '#faqs' },
    { name: 'BLOG', href: '#blog' },
    { name: 'CONTACT', href: '#contact' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Utility Bar */}
      <div className="hidden md:block bg-[#120d09]/95 border-b border-amber-900/30 text-[11px] text-[#c2b59b] py-2 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Contact Info */}
          <div className="flex items-center gap-6">
            <a href="tel:+919876543210" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Phone className="w-3 h-3 text-amber-500" />
              <span>+91 98765 43210</span>
            </a>
            <a href="mailto:info@privewheels.com" className="flex items-center gap-1.5 hover:text-amber-400 transition-colors">
              <Mail className="w-3 h-3 text-amber-500" />
              <span>info@privewheels.com</span>
            </a>
          </div>

          {/* Slogan */}
          <div className="font-serif-luxury italic text-amber-200/90 text-xs tracking-wider">
            Your Key to Luxury. Without Ownership.
          </div>

          {/* App Download Link & Status Check */}
          <div className="flex items-center gap-5">
            <button
              onClick={onOpenStatusCheck}
              className="text-[10px] text-amber-300/80 hover:text-amber-300 uppercase tracking-wider font-semibold"
            >
              Application Status
            </button>
            <a
              href="#download"
              className="flex items-center gap-1.5 text-neutral-300 hover:text-amber-300 transition-colors"
            >
              <span>Download App</span>
              <Smartphone className="w-3 h-3 text-amber-400" />
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#120e0b]/95 backdrop-blur-xl border-b border-amber-500/20 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.8)]'
            : 'bg-gradient-to-b from-[#14100c]/90 via-[#14100c]/60 to-transparent py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-900/60 via-amber-600/30 to-black border border-amber-500/50 flex items-center justify-center shadow-[0_0_15px_rgba(212,175,55,0.25)] group-hover:scale-105 transition-transform">
              <Crown className="w-5 h-5 text-amber-400" />
            </div>
            <div className="flex flex-col">
              <span className="font-cinzel text-xl font-bold tracking-[0.22em] text-white flex items-center gap-1">
                PRIVÉ <span className="text-gold-gradient font-light">WHEELS</span>
              </span>
              <span className="text-[8px] tracking-[0.35em] uppercase text-amber-400/80 font-semibold -mt-0.5">
                Luxury Car Registry
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[11px] font-semibold tracking-wider text-[#d8cebc] hover:text-amber-300 transition-colors relative group py-1"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-amber-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={onRequestInvitation}
              id="header-become-member-btn"
              className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#d4af37] via-[#e5c158] to-[#b89028] text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:shadow-[0_0_30px_rgba(212,175,55,0.5)] transition-all transform hover:-translate-y-0.5"
            >
              Become a Member
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex xl:hidden items-center gap-3">
            <button
              onClick={onRequestInvitation}
              className="lg:hidden px-4 py-2 rounded-full bg-amber-400 text-black font-semibold text-[10px] tracking-wider uppercase"
            >
              Join
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              id="mobile-menu-toggle"
              className="p-2 text-neutral-300 hover:text-amber-400 focus:outline-none"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-amber-400" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#16120e] border-b border-amber-500/20 py-6 px-6 shadow-2xl animate-in fade-in slide-in-from-top-5">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs font-semibold tracking-wider text-neutral-200 hover:text-amber-400 py-2.5 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-amber-400" />
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenStatusCheck();
                }}
                className="w-full text-center py-2.5 text-xs text-amber-200/80 bg-white/5 rounded-lg border border-amber-500/20"
              >
                Check Application Status
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestInvitation();
                }}
                className="w-full py-3 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 text-black font-semibold text-xs tracking-widest uppercase text-center"
              >
                Become a Member
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
