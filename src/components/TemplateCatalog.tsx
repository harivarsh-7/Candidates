import React, { useState, useMemo } from 'react';
import { FEATURED_TEMPLATES } from '../data/mockData';
import { TemplateItem } from '../types';
import { 
  Sparkles, 
  Flame, 
  Star, 
  Download, 
  Search, 
  Layers, 
  Cpu, 
  Database, 
  Bot, 
  ArrowRight, 
  Check, 
  Zap, 
  ExternalLink,
  Code2
} from 'lucide-react';

interface TemplateCatalogProps {
  onSpawnTemplate: (template: TemplateItem) => void;
}

export const TemplateCatalog: React.FC<TemplateCatalogProps> = ({ onSpawnTemplate }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    { id: 'all', label: 'All Templates' },
    { id: 'ai', label: '🤖 AI & Agents' },
    { id: 'saas', label: '💼 Full-Stack SaaS' },
    { id: 'microservices', label: '⚡ Microservices' },
    { id: 'realtime', label: '🌐 Real-Time Web' },
    { id: 'mobile', label: '📱 Mobile (Expo)' },
    { id: 'ecommerce', label: '🛍️ E-Commerce' },
  ];

  const filteredTemplates = useMemo(() => {
    return FEATURED_TEMPLATES.filter((tpl) => {
      const matchesCat = selectedCategory === 'all' || tpl.category === selectedCategory;
      const matchesSearch = 
        tpl.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.tagline.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
        tpl.stack.frontend.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tpl.stack.backend.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <section id="templates" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100/80 text-orange-800 text-xs font-semibold uppercase tracking-wider mb-2">
              <Flame className="w-3.5 h-3.5 text-orange-600 fill-orange-600" />
              Pre-Configured Boilerplates
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Spawn Verified Production Templates
            </h2>
            <p className="mt-2 text-base text-slate-600 max-w-xl">
              Battle-tested architectural starters curated by top engineers. Pre-configured with auth, billing, databases, and AI workflows.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by stack or tag..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-orange-50/50 border border-orange-200 rounded-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-xs text-slate-400 hover:text-slate-600 font-bold"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 text-xs sm:text-sm no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-xl font-semibold whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-sm shadow-orange-600/20'
                  : 'bg-orange-50/60 hover:bg-orange-100/70 text-slate-700 border border-orange-100'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Templates Grid */}
        {filteredTemplates.length === 0 ? (
          <div className="text-center py-16 bg-[#FFFDFB] rounded-2xl border border-dashed border-orange-200">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-600 flex items-center justify-center mx-auto mb-3">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="font-bold text-slate-900 text-lg">No matching boilerplates found</h3>
            <p className="text-sm text-slate-500 mt-1 max-w-sm mx-auto">
              Try adjusting your search terms or use our interactive Stack Studio above to build a custom combination.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {filteredTemplates.map((tpl) => (
              <div
                key={tpl.id}
                className="group relative bg-[#FFFDFB] rounded-2xl border border-orange-200/80 hover:border-orange-400/80 shadow-xs hover:shadow-lg hover:shadow-orange-500/10 transition-all duration-200 flex flex-col justify-between overflow-hidden"
              >
                {/* Card Top Accent Bar on Hover */}
                <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="p-6">
                  {/* Stats & Featured Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
                      <span className="flex items-center gap-1 text-amber-600 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {tpl.stars.toLocaleString()}
                      </span>
                      <span>·</span>
                      <span className="flex items-center gap-1 text-slate-600">
                        <Zap className="w-3.5 h-3.5 text-orange-500" />
                        {tpl.spawnsCount.toLocaleString()} spawns
                      </span>
                    </div>

                    {tpl.featured && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 text-orange-800 border border-orange-200">
                        Featured
                      </span>
                    )}
                  </div>

                  {/* Title & Tagline */}
                  <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-orange-600 transition-colors">
                    {tpl.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 line-clamp-2 leading-relaxed">
                    {tpl.tagline}
                  </p>

                  {/* Stack Specs Pills */}
                  <div className="mt-4 p-3 rounded-xl bg-orange-50/60 border border-orange-100/90 space-y-1.5 text-xs">
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="text-slate-400 font-mono text-[10px]">FRONTEND</span>
                      <span className="font-bold">{tpl.stack.frontend}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="text-slate-400 font-mono text-[10px]">BACKEND</span>
                      <span className="font-bold">{tpl.stack.backend}</span>
                    </div>
                    <div className="flex items-center justify-between text-slate-700">
                      <span className="text-slate-400 font-mono text-[10px]">DATABASE</span>
                      <span className="font-bold">{tpl.stack.database}</span>
                    </div>
                    {tpl.stack.ai && (
                      <div className="flex items-center justify-between text-orange-800">
                        <span className="text-orange-600 font-mono text-[10px]">AI ENGINE</span>
                        <span className="font-bold flex items-center gap-1">
                          <Bot className="w-3 h-3 text-orange-600" />
                          {tpl.stack.ai}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tpl.tags.slice(0, 4).map((tag, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md text-[10px] font-medium bg-white text-slate-600 border border-orange-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Card Footer: Author + Spawn CTA */}
                <div className="p-4 bg-white border-t border-orange-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <img
                      src={tpl.author.avatar}
                      alt={tpl.author.name}
                      referrerPolicy="no-referrer"
                      className="w-7 h-7 rounded-full object-cover border border-orange-200"
                    />
                    <div className="text-[11px]">
                      <div className="font-bold text-slate-800 leading-tight">{tpl.author.name}</div>
                      <div className="text-slate-400 text-[10px]">{tpl.author.badge}</div>
                    </div>
                  </div>

                  <button
                    onClick={() => onSpawnTemplate(tpl)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:scale-95 text-white font-bold text-xs shadow-xs transition-all"
                  >
                    <Flame className="w-3.5 h-3.5 fill-white" />
                    <span>Spawn</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </section>
  );
};
