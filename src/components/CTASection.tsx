import React, { useState } from 'react';
import { Flame, Zap, Copy, Check, ArrowRight, Sparkles, Terminal, Mail } from 'lucide-react';

interface CTASectionProps {
  onOpenSpawner: () => void;
}

export const CTASection: React.FC<CTASectionProps> = ({ onOpenSpawner }) => {
  const [copied, setCopied] = useState(false);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('npx devspawn init');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Big Glowing Warm Orange Card */}
        <div className="relative rounded-3xl bg-gradient-to-br from-orange-600 via-orange-500 to-amber-600 text-white p-8 sm:p-12 md:p-16 shadow-2xl shadow-orange-600/30 overflow-hidden">
          
          {/* Background Sparks & Circle Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-300/20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-10 -left-10 w-80 h-80 bg-orange-700/40 rounded-full blur-3xl pointer-events-none" />
          
          <div className="relative z-10 max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-white text-xs font-semibold uppercase tracking-wider mb-4 backdrop-blur-xs">
              <Flame className="w-3.5 h-3.5 fill-white text-white" />
              Instant Stack Generation
            </div>

            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight">
              Ready to spawn your next full-stack project?
            </h2>

            <p className="mt-4 text-base sm:text-lg text-orange-100 max-w-xl mx-auto leading-relaxed">
              No sign-up required to get started. Run the CLI locally or configure your custom architecture in our visual studio.
            </p>

            {/* Quick Terminal Action Bar */}
            <div className="mt-8 max-w-lg mx-auto bg-slate-950/90 rounded-2xl p-2 sm:p-2.5 border border-white/20 flex items-center justify-between gap-3 shadow-lg">
              <div className="flex items-center gap-2 pl-3 font-mono text-xs sm:text-sm text-slate-100 truncate">
                <span className="text-orange-400 font-bold">$</span>
                <span className="truncate">npx devspawn init</span>
              </div>
              <button
                onClick={handleCopy}
                className="px-4 py-2 rounded-xl bg-orange-600 hover:bg-orange-500 active:scale-95 text-white font-mono text-xs font-bold transition-all shrink-0 flex items-center gap-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-white" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={onOpenSpawner}
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-white hover:bg-orange-50 text-slate-900 font-extrabold text-base shadow-lg hover:shadow-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-5 h-5 text-orange-600 fill-orange-600" />
                Launch Visual Studio
              </button>
              <a
                href="#templates"
                className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-orange-700/60 hover:bg-orange-700/80 text-white font-bold text-base border border-white/20 transition-all flex items-center justify-center gap-2"
              >
                Explore Templates
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>

            {/* Newsletter Subscription */}
            <div className="mt-12 pt-8 border-t border-white/20 max-w-md mx-auto">
              <p className="text-xs text-orange-100 font-medium mb-3">
                Get monthly drops of new verified production boilerplates and AI agents:
              </p>
              {subscribed ? (
                <div className="p-2.5 rounded-xl bg-white/20 text-white text-xs font-bold flex items-center justify-center gap-2">
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span>You're subscribed to DEVspawn updates!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="engineer@company.com"
                    className="w-full px-3.5 py-2 rounded-xl bg-white/20 placeholder:text-orange-200 text-white text-xs font-medium focus:outline-none focus:ring-2 focus:ring-white border border-white/20"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl bg-white text-orange-700 font-bold text-xs hover:bg-orange-50 shrink-0 transition-colors"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
