import React from 'react';
import { 
  Zap, 
  Bot, 
  Container, 
  Database, 
  Code2, 
  Cloud, 
  CheckCircle2, 
  ArrowRight,
  ShieldCheck,
  Cpu,
  RefreshCw,
  Lock
} from 'lucide-react';

export const FeaturesGrid: React.FC = () => {
  const features = [
    {
      icon: Zap,
      badge: '1.4s Cold Spawns',
      title: 'Instant Ephemeral Cloud Sandboxes',
      description: 'Spin up isolated, multi-container dev environments with live HTTPS URLs directly from your browser or terminal in under 2 seconds.',
      accent: 'from-orange-500 to-amber-500'
    },
    {
      icon: Bot,
      badge: 'Gemini 2.5 / 3 Built-in',
      title: 'AI-Infused Agent Boilerplates',
      description: 'Pre-wired Google Gemini SDK with multimodal vision, streaming tool execution, structured JSON schemas, and vector memory retrieval.',
      accent: 'from-orange-600 to-red-500'
    },
    {
      icon: Container,
      badge: 'Zero-Config Docker',
      title: 'Automated Multi-Stage Containers',
      description: 'Every spawned stack includes production-tuned Dockerfiles, docker-compose networks, and health probes ready for instant deployment.',
      accent: 'from-amber-500 to-orange-500'
    },
    {
      icon: Database,
      badge: 'Branching DBs',
      title: 'Instant Database Branching',
      description: 'Create temporary staging Postgres copies with schema migrations auto-applied so you can test risky queries without polluting production.',
      accent: 'from-orange-500 to-amber-600'
    },
    {
      icon: Code2,
      badge: 'End-to-End Types',
      title: 'Contract-Driven Full-Stack Safety',
      description: 'FastAPI and Express backend endpoints automatically emit OpenAPI schemas that compile into client-side typed hooks and SDKs.',
      accent: 'from-amber-600 to-orange-500'
    },
    {
      icon: ShieldCheck,
      badge: 'Zero Vendor Lock-in',
      title: '100% Standard Open-Source Code',
      description: 'Export clean vanilla source code. No proprietary lock-in, no hidden runtime wrappers. Run locally with npm, bun, or Docker anytime.',
      accent: 'from-orange-600 to-amber-600'
    },
  ];

  return (
    <section className="py-16 sm:py-24 bg-[#FFFBF7] border-y border-orange-100 relative overflow-hidden">
      {/* Subtle Dot Pattern */}
      <div className="absolute inset-0 bg-dot-pattern opacity-40 pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold uppercase tracking-wider mb-3">
            <Zap className="w-3.5 h-3.5 text-orange-600" />
            Ecosystem Superpowers
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Engineered for developers who hate <br className="hidden sm:inline" />
            <span className="text-orange-600">repetitive boilerplate setup.</span>
          </h2>
          <p className="mt-3 text-base sm:text-lg text-slate-600">
            Stop spending days configuring Webpack, Prisma migrations, Docker networks, and CORS.
            DEVspawn takes you straight to the fun part: writing product code.
          </p>
        </div>

        {/* Features 3x2 Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((f, i) => {
            const Icon = f.icon;
            return (
              <div 
                key={i}
                className="group relative bg-white rounded-2xl p-6 sm:p-7 border border-orange-200/80 shadow-sm hover:shadow-md hover:shadow-orange-500/10 hover:border-orange-300 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className={`w-11 h-11 rounded-xl bg-gradient-to-tr ${f.accent} text-white flex items-center justify-center shadow-md shadow-orange-500/20 group-hover:scale-105 transition-transform`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                      {f.badge}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {f.title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {f.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-orange-50 flex items-center text-xs font-semibold text-orange-600 gap-1 group-hover:translate-x-0.5 transition-transform">
                  <span>Explore documentation</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
