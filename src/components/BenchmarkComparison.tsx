import React from 'react';
import { BENCHMARKS } from '../data/mockData';
import { Gauge, Zap, CheckCircle2, TrendingUp, Sparkles, Clock, Flame } from 'lucide-react';

export const BenchmarkComparison: React.FC = () => {
  return (
    <section id="benchmarks" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <Gauge className="w-3.5 h-3.5 text-orange-600" />
            Hard Numbers
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Traditional Setup vs. <span className="text-orange-600">DEVspawn</span>
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Measured across 500+ full-stack scaffolds including Node, Python FastAPI, Postgres, and Docker.
          </p>
        </div>

        {/* Benchmark Table Card */}
        <div className="bg-[#FFFDFB] border border-orange-200/90 rounded-2xl overflow-hidden shadow-sm shadow-orange-500/5">
          {/* Table Header */}
          <div className="grid grid-cols-12 bg-orange-50/80 px-4 sm:px-6 py-3.5 border-b border-orange-200 text-xs font-bold text-slate-700 uppercase tracking-wider">
            <div className="col-span-6 sm:col-span-5">Scaffolding Metric</div>
            <div className="col-span-3 sm:col-span-3 text-slate-500">Manual Setup</div>
            <div className="col-span-3 sm:col-span-4 text-orange-700 flex items-center gap-1">
              <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
              DEVspawn Engine
            </div>
          </div>

          {/* Table Rows */}
          <div className="divide-y divide-orange-100">
            {BENCHMARKS.map((b, idx) => (
              <div
                key={idx}
                className="grid grid-cols-12 px-4 sm:px-6 py-4 items-center hover:bg-orange-50/40 transition-colors text-xs sm:text-sm"
              >
                <div className="col-span-6 sm:col-span-5 font-semibold text-slate-900 flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-orange-500 shrink-0" />
                  <span>{b.metric}</span>
                </div>

                <div className="col-span-3 sm:col-span-3 font-mono text-slate-500">
                  {b.traditional}
                </div>

                <div className="col-span-3 sm:col-span-4 font-mono font-bold text-orange-600 flex items-center gap-2">
                  <span>{b.devspawn}</span>
                  <span className="hidden sm:inline-block px-2 py-0.5 rounded text-[10px] font-sans font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                    {b.speedup}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Banner */}
          <div className="bg-gradient-to-r from-orange-600 to-amber-600 text-white p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-2 text-center sm:text-left">
              <Zap className="w-5 h-5 fill-white shrink-0" />
              <span>
                <strong>Net Result:</strong> From blank terminal to a live, test-covered full-stack application in under 2 seconds.
              </span>
            </div>
            <a
              href="#spawner-studio"
              className="px-4 py-2 rounded-xl bg-white text-slate-900 font-bold hover:bg-orange-50 transition-colors shrink-0 shadow-xs"
            >
              Test Cold Spawn
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
