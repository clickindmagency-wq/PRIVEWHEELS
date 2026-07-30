import React from 'react';
import { ArrowRight, BookOpen } from 'lucide-react';

export const BlogSection: React.FC = () => {
  const articles = [
    {
      id: 1,
      category: 'Fractional Mobility',
      title: 'Why Fractional Ownership is Replacing Hypercar Collecting',
      snippet: 'Unlocking capital while gaining access to 6 luxury vehicles instead of sitting on one depreciating asset.',
      date: 'July 24, 2026'
    },
    {
      id: 2,
      category: 'Lifestyle & Travel',
      title: 'Chauffeur vs Self-Drive Across Geneva and St. Moritz',
      snippet: 'How Privé Wheels seamless airport transfer protocol handles cross-border luxury driving.',
      date: 'June 18, 2026'
    },
    {
      id: 3,
      category: 'Automotive Heritage',
      title: 'Rolls-Royce Spectre: The New Pinnacle of Whisper-Quiet V12 Replacement',
      snippet: 'An insider look into the electric ultra-luxury coupe available to Privé Apex members.',
      date: 'May 02, 2026'
    }
  ];

  return (
    <section id="blog" className="py-24 bg-[#0c0a08] relative border-t border-amber-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-amber-400 font-semibold text-xs tracking-[0.25em] uppercase mb-3">
            <span>— LATEST INSIGHTS —</span>
          </div>

          <h2 className="font-display-luxury text-3xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Privé Journal & Editorial
          </h2>

          <p className="text-[#c8bfae] text-sm font-light">
            Insights on luxury asset allocation, high-net-worth automotive trends, and private club news.
          </p>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {articles.map((art) => (
            <div
              key={art.id}
              className="glass-prive p-8 rounded-2xl border-amber-500/20 bg-[#15110d] hover:border-amber-400/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between text-xs mb-3">
                  <span className="text-amber-400 font-semibold uppercase tracking-wider">{art.category}</span>
                  <span className="text-[#998d78] text-[11px]">{art.date}</span>
                </div>

                <h3 className="font-display-luxury text-xl font-bold text-white mb-3 hover:text-amber-300 transition-colors">
                  {art.title}
                </h3>

                <p className="text-xs text-[#b8ad98] font-light leading-relaxed mb-6">
                  {art.snippet}
                </p>
              </div>

              <a
                href="#invitation-form"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-300 hover:text-amber-100 transition-colors"
              >
                <span>Read Insight Article</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
