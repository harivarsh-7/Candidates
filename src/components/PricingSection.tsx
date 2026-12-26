import React, { useState } from 'react';
import { PRICING_PLANS } from '../data/mockData';
import { CreditCard, Check, Sparkles, Flame, Zap, ArrowRight } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (planId: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const [annualBilling, setAnnualBilling] = useState(true);

  return (
    <section id="pricing" className="py-16 sm:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-100 text-orange-800 text-xs font-semibold uppercase tracking-wider mb-2">
            <CreditCard className="w-3.5 h-3.5 text-orange-600" />
            Fair & Transparent
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Simple plans for every developer
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Open-source CLI is 100% free forever. Upgrade for unlimited ephemeral cloud sandboxes and team template registries.
          </p>

          {/* Billing Switcher */}
          <div className="mt-8 inline-flex items-center gap-3 p-1.5 rounded-2xl bg-orange-50 border border-orange-200">
            <button
              onClick={() => setAnnualBilling(false)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                !annualBilling
                  ? 'bg-orange-600 text-white shadow-sm shadow-orange-600/20'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setAnnualBilling(true)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center gap-1.5 ${
                annualBilling
                  ? 'bg-orange-600 text-white shadow-sm shadow-orange-600/20'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-200 text-amber-900">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const price = annualBilling ? plan.priceAnnual : plan.priceMonthly;

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-200 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-[#FFF7ED] to-white border-2 border-orange-500 shadow-xl shadow-orange-500/10 -translate-y-1'
                    : 'bg-[#FFFDFB] border border-orange-200/90 shadow-xs hover:border-orange-300'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-orange-600 to-amber-600 text-white text-xs font-bold shadow-md shadow-orange-600/30 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 fill-white" />
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900">
                    {plan.name}
                  </h3>
                  <p className="mt-1 text-xs text-slate-500 min-h-[32px]">
                    {plan.tagline}
                  </p>

                  {/* Price */}
                  <div className="mt-5 mb-6 flex items-baseline gap-1">
                    <span className="font-display text-4xl sm:text-5xl font-extrabold text-slate-900">
                      ${price}
                    </span>
                    <span className="text-slate-500 text-xs font-semibold">
                      {price === 0 ? 'forever' : '/ dev / month'}
                    </span>
                  </div>

                  {/* Features Checklist */}
                  <div className="space-y-3 pt-4 border-t border-orange-100">
                    <div className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Includes:
                    </div>
                    {plan.features.map((f, i) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700">
                        <Check className="w-4 h-4 text-orange-600 stroke-[2.5] shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="mt-8 pt-4">
                  <button
                    onClick={() => onSelectPlan(plan.id)}
                    className={`w-full py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                      plan.popular
                        ? 'bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-700 hover:to-amber-700 text-white shadow-md shadow-orange-600/25 hover:shadow-lg'
                        : 'bg-white hover:bg-orange-50 text-slate-900 border border-orange-200 shadow-2xs hover:border-orange-300'
                    }`}
                  >
                    <span>{plan.ctaText}</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
