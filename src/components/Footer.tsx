import React from 'react';
import { Flame, Github, Twitter, Disc as Discord, Terminal, Heart, Zap, ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#FFFDFB] border-t border-orange-200/80 pt-16 pb-12 text-slate-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-12 border-b border-orange-100">
          
          {/* Brand Col (4 cols) */}
          <div className="md:col-span-4 space-y-4">
            <a href="#" className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20">
                <Flame className="w-5 h-5 fill-white/20 text-white" />
              </div>
              <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
                DEV<span className="text-orange-600">spawn</span>
              </span>
            </a>

            <p className="text-xs text-slate-500 leading-relaxed max-w-sm">
              The next-generation stack spawner and ephemeral dev sandbox engine. 
              Accelerate your engineering workflow with zero-config full-stack codebases.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                All Systems Operational
              </span>
            </div>
          </div>

          {/* Links Column 1: Ecosystem */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-mono">
              Ecosystem
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#spawner-studio" className="hover:text-orange-600 transition-colors">Interactive Stack Studio</a></li>
              <li><a href="#templates" className="hover:text-orange-600 transition-colors">Verified Boilerplates</a></li>
              <li><a href="#terminal-cli" className="hover:text-orange-600 transition-colors">CLI Terminal Sandbox</a></li>
              <li><a href="#benchmarks" className="hover:text-orange-600 transition-colors">Performance Benchmarks</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Ephemeral Cloud Clusters</a></li>
            </ul>
          </div>

          {/* Links Column 2: Supported Stacks */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-mono">
              Tech Presets
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#spawner-studio" className="hover:text-orange-600 transition-colors">Next.js 15 + FastAPI + Gemini</a></li>
              <li><a href="#spawner-studio" className="hover:text-orange-600 transition-colors">React 19 + Express + Prisma</a></li>
              <li><a href="#spawner-studio" className="hover:text-orange-600 transition-colors">Go Gin + gRPC Microservice</a></li>
              <li><a href="#spawner-studio" className="hover:text-orange-600 transition-colors">Expo 52 Mobile + Supabase</a></li>
              <li><a href="#spawner-studio" className="hover:text-orange-600 transition-colors">SvelteKit 2 + Bun Elysia</a></li>
            </ul>
          </div>

          {/* Links Column 3: Community & Open Source */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-bold text-xs uppercase tracking-wider text-slate-900 font-mono">
              Community
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#pricing" className="hover:text-orange-600 transition-colors">Cloud Pricing</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">GitHub Repository</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Discord Dev Guild</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-orange-600 transition-colors">Changelog v3.0</a></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-1">
            <span>© {new Date().getFullYear()} DEVspawn Engine Inc. Open Source under MIT License.</span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 p-2 rounded-lg bg-orange-50 hover:bg-orange-100 text-orange-700 transition-colors font-medium"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
