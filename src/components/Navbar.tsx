import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, ShieldCheck, User, Calendar, Calculator, Car, Phone } from 'lucide-react';

interface NavbarProps {
  onRequestInvitation: (vehicleName?: string) => void;
  onOpenCalculator?: () => void;
  onOpenLogin?: () => void;
  activeTab?: string;
  setActiveTab?: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onRequestInvitation,
  onOpenCalculator,
  onOpenLogin,
  activeTab = 'home',
  setActiveTab
}) => {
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
    { name: 'HOME', href: '#hero', id: 'home' },
    { name: 'HOW IT WORKS', href: '#how-it-works', id: 'how-it-works' },
    { name: 'CARS', href: '#cars', id: 'cars' },
    { name: 'CALCULATOR', href: '#calculator', id: 'calculator' },
    { name: 'WHY PRIVEWHEELS', href: '#why-privewheels', id: 'why-privewheels' },
    { name: 'FAQ', href: '#faq', id: 'faq' },
  ];

  const handleNavClick = (id: string, href: string) => {
    if (setActiveTab) setActiveTab(id);
    setMobileMenuOpen(false);
    const element = document.getElementById(id) || document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* Top Utility Bar - Dark Gold Accented */}
      <div className="hidden lg:block bg-[#090a0c]/95 border-b border-[#C8A045]/20 text-[11px] text-neutral-400 py-1.5 px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-[#C8A045]">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="font-medium tracking-wide">India's Premier Fractional Luxury Ownership</span>
            </span>
            <span className="text-neutral-600">|</span>
            <a href="tel:+919876543210" className="flex items-center gap-1 hover:text-white transition-colors">
              <Phone className="w-3 h-3 text-[#C8A045]" />
              <span>+91 98765 43210 (Bengaluru Concierge)</span>
            </a>
          </div>

          <div className="flex items-center gap-6 text-[10px] tracking-wider uppercase font-semibold">
            <span className="text-amber-400/90 font-mono">12-MEMBER GROUPS • 45 DAYS/YEAR • 9.33% CONTRIBUTION</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <div
        className={`transition-all duration-300 ${
          scrolled
            ? 'bg-[#0a0b0d]/95 backdrop-blur-xl border-b border-[#C8A045]/30 py-3 shadow-[0_10px_35px_rgba(0,0,0,0.9)]'
            : 'bg-gradient-to-b from-[#0a0b0d]/95 via-[#0a0b0d]/70 to-transparent py-4 border-b border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('home', '#hero');
            }}
            className="flex items-center group py-0.5"
          >
            <img
              src="/logo.png"
              alt="Privé Wheels"
              className="h-14 sm:h-[68px] w-auto object-contain transition-transform group-hover:scale-105"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id, link.href);
                }}
                className={`text-[11px] font-semibold tracking-[0.15em] transition-colors relative py-1 ${
                  activeTab === link.id
                    ? 'text-[#C8A045]'
                    : 'text-neutral-300 hover:text-[#C8A045]'
                }`}
              >
                {link.name}
                {activeTab === link.id && (
                  <span className="absolute bottom-0 left-0 w-full h-[1.5px] bg-[#C8A045]"></span>
                )}
              </a>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <button
              onClick={onOpenLogin}
              className="px-4 py-2 rounded-full border border-[#C8A045]/50 text-[#C8A045] hover:bg-[#C8A045]/10 text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5"
            >
              <User className="w-3.5 h-3.5" />
              <span>MEMBER LOGIN</span>
            </button>

            <button
              onClick={() => onRequestInvitation()}
              id="header-reserve-btn"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-[#C8A045] via-[#dfb858] to-[#ab8428] text-black font-semibold text-xs tracking-wider uppercase shadow-[0_0_20px_rgba(200,160,69,0.35)] hover:shadow-[0_0_30px_rgba(200,160,69,0.6)] transition-all transform hover:-translate-y-0.5"
            >
              RESERVE MEMBERSHIP
            </button>
          </div>

          {/* Mobile Hamburger Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              onClick={onOpenLogin}
              className="px-3 py-1.5 rounded-full border border-[#C8A045]/60 text-[#C8A045] text-[10px] font-semibold tracking-wider uppercase"
            >
              LOGIN
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-neutral-300 hover:text-[#C8A045] focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-[#C8A045]" /> : <Menu className="w-6 h-6 text-white" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0a0b0d] border-b border-[#C8A045]/30 py-6 px-6 shadow-2xl animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id, link.href);
                }}
                className="text-xs font-semibold tracking-widest text-neutral-200 hover:text-[#C8A045] py-3 border-b border-white/5 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-[#C8A045]" />
              </a>
            ))}

            <div className="pt-4 flex flex-col gap-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenLogin) onOpenLogin();
                }}
                className="w-full py-3 text-xs font-semibold text-[#C8A045] bg-[#C8A045]/10 rounded-lg border border-[#C8A045]/40 text-center tracking-wider uppercase"
              >
                MEMBER LOGIN
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onRequestInvitation();
                }}
                className="w-full py-3.5 rounded-full bg-gradient-to-r from-[#C8A045] via-[#dfb858] to-[#ab8428] text-black font-bold text-xs tracking-widest uppercase text-center shadow-[0_0_20px_rgba(200,160,69,0.4)]"
              >
                RESERVE MEMBERSHIP
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
