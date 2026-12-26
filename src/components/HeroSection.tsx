import React, { useState } from 'react';
import { 
  Flame, 
  Terminal, 
  Zap, 
  Copy, 
  Check, 
  ArrowRight, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  Cpu, 
  Code2, 
  CheckCircle2,
  Boxes,
  Play
} from 'lucide-react';

interface HeroSectionProps {
  onOpenSpawner: () => void;
  onSelectTemplate: (templateId: string) => void;
}

const PRESET_COMMANDS = [
  { label: 'AI SaaS Starter', cmd: 'npx devspawn init my-ai-saas --stack=next-fastapi-gemini' },
  { label: 'Full-Stack React + Node', cmd: 'npx devspawn init web-app --stack=vite-express-postgres' },
  { label: 'Go Microservice', cmd: 'npx devspawn init api-fleet --stack=go-gin-redis-docker' },
  { label: 'Mobile Expo + Supabase', cmd: 'npx devspawn init mobile-app --stack=expo-supabase-tailwind' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenSpawner, onSelectTemplate }) => {
  const [activePresetIndex, setActivePresetIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  const currentCmd = PRESET_COMMANDS[activePresetIndex].cmd;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <section className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 overflow-hidden bg-gradient-to-b from-[#FFF9F3] via-white to-[#FFF6ED] border-b border-orange-100/70">
      {/* Background Decorative Grids & Warm Orange Glows */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[700px] h-[350px] bg-gradient-to-b from-orange-400/20 via-amber-300/15 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 -right-24 w-96 h-96 bg-orange-300/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-amber-400/15 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Release Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 shadow-xs mb-6 sm:mb-8 animate-in fade-in zoom-in-95 duration-500">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-600"></span>
            </span>
            <span className="text-xs font-semibold text-orange-900 tracking-wide">
              DEVspawn 3.0 Engine Released
            </span>
            <span className="text-slate-300">|</span>
            <a 
              href="#spawner-studio" 
              className="text-xs font-bold text-orange-600 hover:text-orange-700 flex items-center gap-0.5 hover:underline"
            >
              Explore Studio <ArrowRight className="w-3 h-3" />
            </a>
          </div>

          {/* Main Headline */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.12]">
            Spawn production dev stacks in{' '}
            <span className="relative whitespace-nowrap">
              <span className="relative z-10 bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 bg-clip-text text-transparent">
                1.4 seconds.
              </span>
              <svg 
                className="absolute -bottom-2 left-0 w-full h-3 text-orange-300/70 -z-0" 
                viewBox="0 0 100 12" 
                preserveAspectRatio="none"
              >
                <path d="M0,8 Q50,0 100,8" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </span>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-lg sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
            Transform architectural ideas into zero-config full-stack codebases, 
            ephemeral cloud sandboxes, and pre-wired AI agent boilerplates with a single command.
          </p>

          {/* Interactive Hero Command Box */}
          <div className="mt-8 sm:mt-10 max-w-2xl mx-auto">
            {/* Preset Stack Switcher Tabs */}
            <div className="flex items-center justify-center gap-1.5 mb-2 overflow-x-auto py-1 px-1 text-xs">
              {PRESET_COMMANDS.map((preset, idx) => (
                <button
                  key={preset.label}
                  onClick={() => setActivePresetIndex(idx)}
                  className={`px-3 py-1 rounded-md font-medium transition-all whitespace-nowrap ${
                    activePresetIndex === idx
                      ? 'bg-orange-600 text-white shadow-xs'
                      : 'bg-white/80 hover:bg-orange-100/70 text-slate-600 border border-orange-100'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Terminal Command Bar */}
            <div className="relative group bg-slate-900 border-2 border-orange-500/30 rounded-2xl p-2.5 sm:p-3.5 shadow-xl shadow-orange-500/10 text-left transition-all hover:border-orange-500/60">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 overflow-hidden pl-2">
                  <span className="text-orange-400 font-mono font-bold select-none text-base">$</span>
                  <input
                    type="text"
                    readOnly
                    value={currentCmd}
                    className="w-full bg-transparent font-mono text-xs sm:text-sm text-slate-100 focus:outline-none select-all truncate cursor-text"
                  />
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    id="hero-copy-cmd-btn"
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:scale-95 text-white font-medium text-xs shadow-md shadow-orange-600/30 transition-all"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-white" />
                        <span>Copied!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-white" />
                        <span className="hidden sm:inline">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs font-mono text-slate-500 text-center">
              ⚡ Works instantly with <span className="text-orange-600 font-semibold">npx</span>, <span className="text-orange-600 font-semibold">pnpm dlx</span>, and <span className="text-orange-600 font-semibold">bunx</span>. No global install required.
            </p>
          </div>

          {/* Action CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              id="hero-open-studio-btn"
              onClick={onOpenSpawner}
              className="w-full sm:w-auto px-7 py-3.5 rounded-xl bg-gradient-to-r from-orange-600 via-orange-500 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white font-bold text-base shadow-lg shadow-orange-500/30 hover:shadow-xl hover:shadow-orange-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2.5"
            >
              <Zap className="w-5 h-5 fill-white" />
              Configure in Stack Studio
            </button>
            <a
              href="#templates"
              className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white hover:bg-orange-50/80 text-slate-800 hover:text-orange-700 font-semibold text-base border border-orange-200/90 shadow-xs hover:border-orange-300 transition-all flex items-center justify-center gap-2"
            >
              <Layers className="w-5 h-5 text-orange-500" />
              Browse 40+ Boilerplates
            </a>
          </div>

          {/* Key Stat Badges */}
          <div className="mt-12 sm:mt-16 pt-8 border-t border-orange-100/90 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            <div className="p-3.5 rounded-xl bg-white/70 border border-orange-100/80 shadow-2xs text-center">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                240K<span className="text-orange-600 font-bold">+</span>
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">Dev Stacks Spawned</div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/70 border border-orange-100/80 shadow-2xs text-center">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-orange-600 flex items-center justify-center gap-1">
                1.4s
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">Average Cold Setup</div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/70 border border-orange-100/80 shadow-2xs text-center">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900 flex items-center justify-center gap-1">
                48<span className="text-orange-600 font-bold">+</span>
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">Tested Framework Mixes</div>
            </div>

            <div className="p-3.5 rounded-xl bg-white/70 border border-orange-100/80 shadow-2xs text-center">
              <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-600 flex items-center justify-center gap-1">
                100%
              </div>
              <div className="text-xs font-medium text-slate-500 mt-0.5">Zero Config & Open Code</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
