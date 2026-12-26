import React, { useState, useEffect } from 'react';
import { 
  Flame, 
  Terminal, 
  Layers, 
  Sparkles, 
  BookOpen, 
  CreditCard, 
  Search, 
  Copy, 
  Check, 
  Menu, 
  X, 
  ChevronRight,
  Github,
  Zap
} from 'lucide-react';

interface NavbarProps {
  onOpenSpawner: () => void;
  onOpenSearch: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSpawner, onOpenSearch }) => {
  const [scrolled, setScrolled] = useState(false);
  const [copiedCli, setCopiedCli] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyCli = () => {
    navigator.clipboard.writeText('npx devspawn init my-app');
    setCopiedCli(true);
    setTimeout(() => setCopiedCli(false), 2000);
  };

  return (
    <header
      id="devspawn-navbar"
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled 
          ? 'bg-white/90 backdrop-blur-md border-b border-orange-100 shadow-sm shadow-orange-500/5' 
          : 'bg-white/60 backdrop-blur-sm border-b border-orange-50'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 via-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/30 group-hover:scale-105 transition-transform">
              <Flame className="w-5 h-5 fill-white/20 animate-pulse text-white" />
              <div className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-300 border-2 border-white" />
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-display font-extrabold text-xl tracking-tight text-slate-900">
                  DEV<span className="text-orange-600">spawn</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-semibold bg-orange-100 text-orange-700 border border-orange-200">
                  v3.0
                </span>
              </div>
              <span className="text-[10px] font-mono font-medium text-slate-700 tracking-wider">
                INSTANT STACK SCAFFOLD
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            <a 
              href="#spawner-studio" 
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-orange-600 hover:bg-orange-50/80 transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              Stack Studio
            </a>
            <a 
              href="#templates" 
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-orange-600 hover:bg-orange-50/80 transition-colors flex items-center gap-1.5"
            >
              <Layers className="w-4 h-4 text-orange-500" />
              Boilerplates
            </a>
            <a 
              href="#terminal-cli" 
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-orange-600 hover:bg-orange-50/80 transition-colors flex items-center gap-1.5"
            >
              <Terminal className="w-4 h-4 text-orange-500" />
              CLI Sandbox
            </a>
            <a 
              href="#benchmarks" 
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-orange-600 hover:bg-orange-50/80 transition-colors"
            >
              Benchmarks
            </a>
            <a 
              href="#pricing" 
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 hover:text-orange-600 hover:bg-orange-50/80 transition-colors"
            >
              Pricing
            </a>
          </nav>

          {/* Quick CLI Pill + Actions */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Quick CLI copy button */}
            <button
              id="nav-quick-cli-btn"
              onClick={handleCopyCli}
              className="group flex items-center gap-2 px-3 py-1.5 rounded-lg bg-orange-50/90 hover:bg-orange-100/90 text-slate-700 hover:text-orange-950 border border-orange-200/80 font-mono text-xs transition-all shadow-xs"
              title="Click to copy CLI command"
            >
              <span className="text-orange-500 font-bold">$</span>
              <span>npx devspawn init</span>
              {copiedCli ? (
                <Check className="w-3.5 h-3.5 text-emerald-600 animate-bounce" />
              ) : (
                <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-orange-600 transition-colors" />
              )}
            </button>

            {/* Quick Search */}
            <button
              id="nav-search-btn"
              onClick={onOpenSearch}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-orange-50 transition-colors"
              aria-label="Search stacks"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Primary CTA */}
            <button
              id="nav-spawn-btn"
              onClick={onOpenSpawner}
              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 text-white text-sm font-semibold shadow-md shadow-orange-600/25 hover:shadow-lg hover:shadow-orange-600/35 hover:brightness-105 active:scale-[0.98] transition-all"
            >
              <Zap className="w-4 h-4 fill-white" />
              Spawn Project
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              id="mobile-search-btn"
              onClick={onOpenSearch}
              className="p-2 rounded-lg text-slate-600 hover:bg-orange-50"
              aria-label="Search"
            >
              <Search className="w-5 h-5" />
            </button>
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-700 hover:text-orange-600 hover:bg-orange-50 focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-lg border-b border-orange-100 px-4 pt-2 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <button
            onClick={handleCopyCli}
            className="w-full flex items-center justify-between px-3 py-2 rounded-lg bg-orange-50 border border-orange-200 font-mono text-xs text-slate-700"
          >
            <span className="flex items-center gap-2">
              <span className="text-orange-500 font-bold">$</span>
              <span>npx devspawn init</span>
            </span>
            {copiedCli ? <Check className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4 text-slate-500" />}
          </button>

          <div className="grid grid-cols-2 gap-2 pt-2">
            <a
              href="#spawner-studio"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-orange-50/50 text-slate-700 hover:text-orange-600 font-medium text-sm"
            >
              <Sparkles className="w-4 h-4 text-orange-500" />
              Stack Studio
            </a>
            <a
              href="#templates"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-orange-50/50 text-slate-700 hover:text-orange-600 font-medium text-sm"
            >
              <Layers className="w-4 h-4 text-orange-500" />
              Boilerplates
            </a>
            <a
              href="#terminal-cli"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-orange-50/50 text-slate-700 hover:text-orange-600 font-medium text-sm"
            >
              <Terminal className="w-4 h-4 text-orange-500" />
              CLI Sandbox
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 p-2.5 rounded-lg bg-orange-50/50 text-slate-700 hover:text-orange-600 font-medium text-sm"
            >
              <CreditCard className="w-4 h-4 text-orange-500" />
              Pricing
            </a>
          </div>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenSpawner();
            }}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-lg bg-gradient-to-r from-orange-600 to-amber-600 text-white font-semibold text-sm shadow-md shadow-orange-600/30"
          >
            <Zap className="w-4 h-4 fill-white" />
            Launch Stack Spawner
          </button>
        </div>
      )}
    </header>
  );
};
