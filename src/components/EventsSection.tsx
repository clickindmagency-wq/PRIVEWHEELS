import React from 'react';
import { Calendar, MapPin, Users, ArrowRight } from 'lucide-react';

export const EventsSection: React.FC = () => {
  const events = [
    {
      id: 1,
      title: 'Monaco Grand Prix Supercar Rally',
      date: 'May 22 - 25, 2026',
      location: 'Monte Carlo, Monaco',
      attendees: '24 Members Only',
      image: '/src/assets/images/prive_hero_villa_1785447721324.jpg'
    },
    {
      id: 2,
      title: 'Swiss Alps Alpine Drive & Watchmaking Tour',
      date: 'July 14 - 18, 2026',
      location: 'Geneva & St. Moritz, Switzerland',
      attendees: '16 Members Only',
      image: '/src/assets/images/prive_rolls_spectre_1785447746198.jpg'
    },
    {
      id: 3,
      title: 'Privé Autumn Concours d’Elegance',
      date: 'September 10, 2026',
      location: 'Château de Chantilly, France',
      attendees: '40 Members & Guests',
      image: '/src/assets/images/prive_hero_villa_1785447721324.jpg'
    }
  ];

  return (
    <section id="events" className="py-24 bg-[#0d0b09] relative border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span>— EXCLUSIVE EVENTS —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            14+ Annual Member Gatherings
          </h2>

          <p className="text-[#c8bfae] text-sm font-light">
            Privé Wheels membership unlocks private track days, closed Alpine mountain passes, and VIP access to world-class automotive galas.
          </p>
        </div>

        {/* Events Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {events.map((evt) => (
            <div
              key={evt.id}
              className="glass-prive rounded-2xl overflow-hidden border-amber-500/20 bg-[#15110d] hover:border-amber-400/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={evt.image}
                    alt={evt.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover filter brightness-90 hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute top-3 left-3 px-3 py-1 rounded bg-black/80 backdrop-blur-md border border-amber-500/30 text-[10px] text-amber-300 font-semibold uppercase tracking-wider">
                    {evt.attendees}
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-amber-400 font-semibold mb-2">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{evt.date}</span>
                  </div>

                  <h3 className="font-display-luxury text-xl font-bold text-white mb-3">
                    {evt.title}
                  </h3>

                  <div className="flex items-center gap-2 text-xs text-[#b8ad98] mb-4">
                    <MapPin className="w-3.5 h-3.5 text-amber-500" />
                    <span>{evt.location}</span>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <a
                  href="#contact"
                  className="w-full py-2.5 rounded-xl bg-amber-400/10 border border-amber-400/30 text-amber-200 text-xs font-semibold uppercase tracking-wider hover:bg-amber-400 hover:text-black transition-all flex items-center justify-center gap-2"
                >
                  <span>Inquire Event Pass</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
