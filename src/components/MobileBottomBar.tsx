import React from 'react';
import { Home, Car, Calendar, Calculator, User } from 'lucide-react';

interface MobileBottomBarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenBooking: () => void;
  onOpenLogin: () => void;
}

export const MobileBottomBar: React.FC<MobileBottomBarProps> = ({
  activeTab,
  setActiveTab,
  onOpenBooking,
  onOpenLogin
}) => {
  const tabs = [
    { id: 'home', label: 'Home', icon: Home, href: '#hero' },
    { id: 'cars', label: 'Cars', icon: Car, href: '#cars' },
    { id: 'bookings', label: 'Bookings', icon: Calendar, action: onOpenBooking },
    { id: 'calculator', label: 'Calculator', icon: Calculator, href: '#calculator' },
    { id: 'profile', label: 'Login', icon: User, action: onOpenLogin }
  ];

  const handleTabClick = (tab: typeof tabs[0]) => {
    setActiveTab(tab.id);
    if (tab.action) {
      tab.action();
    } else if (tab.href) {
      const el = document.querySelector(tab.href);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0a0b0d]/95 backdrop-blur-xl border-t border-[#C8A045]/30 py-2 px-3 shadow-[0_-10px_30px_rgba(0,0,0,0.8)]">
      <div className="flex items-center justify-around">
        {tabs.map((tab) => {
          const IconComp = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => handleTabClick(tab)}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all ${
                isActive
                  ? 'text-[#C8A045]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <div className={`p-1 rounded-lg ${isActive ? 'bg-[#C8A045]/15' : ''}`}>
                <IconComp className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-semibold tracking-wider">{tab.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
