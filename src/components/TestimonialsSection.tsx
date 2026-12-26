import React from 'react';
import { TESTIMONIALS } from '../data/mockData';
import { Quote, Star, Flame, Sparkles, CheckCircle2 } from 'lucide-react';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 bg-[#FFF9F3] border-b border-orange-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <Quote className="w-3.5 h-3.5 text-orange-600" />
            Loved by Builders
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Trusted by 50,000+ developers worldwide
          </h2>
          <p className="mt-2 text-base text-slate-600">
            From solo indie hackers to engineering leaders scaling distributed monorepos.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl p-6 sm:p-7 border border-orange-200/90 shadow-sm shadow-orange-500/5 flex flex-col justify-between"
            >
              <div>
                {/* Rating stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-500 text-amber-500" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-slate-700 leading-relaxed italic">
                  "{t.quote}"
                </p>
              </div>

              {/* Author & Stat Badge */}
              <div className="mt-6 pt-4 border-t border-orange-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    referrerPolicy="no-referrer"
                    className="w-10 h-10 rounded-full object-cover border-2 border-orange-200"
                  />
                  <div>
                    <div className="font-bold text-sm text-slate-900">{t.name}</div>
                    <div className="text-xs text-slate-500">{t.role}</div>
                  </div>
                </div>

                <span className="px-2 py-1 rounded text-[10px] font-mono font-bold bg-orange-100 text-orange-800 border border-orange-200">
                  {t.stat}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
