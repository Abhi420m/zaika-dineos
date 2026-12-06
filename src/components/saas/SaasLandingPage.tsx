import React, { useState } from 'react';
import { useDineOS } from '../../context/DineOSContext';
import { SAAS_PLANS } from '../../data/seedData';
import { SaasPlanId } from '../../types';
import {
  Flame,
  QrCode,
  ChefHat,
  ShieldCheck,
  Sparkles,
  Check,
  ArrowRight,
  Lock,
  Building2,
  CreditCard,
  MapPin,
  Smartphone,
  PlusCircle,
  Zap,
  Globe,
  TrendingUp
} from 'lucide-react';

export const SaasLandingPage: React.FC = () => {
  const {
    tenants,
    activeTenantId,
    switchTenant,
    enterGuestDemo,
    setMainView,
    setCreateRestaurantModalOpen
  } = useDineOS();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const getPlanBadgeStyle = (plan: SaasPlanId) => {
    if (plan === 'enterprise') return 'bg-purple-500/15 text-purple-300 border-purple-500/40';
    if (plan === 'growth') return 'bg-amber-500/15 text-amber-300 border-amber-500/40';
    return 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800/80 bg-gradient-to-b from-slate-900/60 via-slate-950 to-slate-950 px-4 py-12 sm:py-16">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Multi-Tenant Restaurant & Hotel SaaS Platform • 0% Order Commission</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-serif leading-tight max-w-4xl mx-auto">
            Apne Hotel ko <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400">30 Seconds</span> me Digital QR Menu & Kitchen OS Banayein
          </h1>

          <p className="text-sm sm:text-base text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Har restaurant ke liye alag Cloud Workspace, real scannable Table QRs, 3-Station Kitchen Display (KDS), Live Floor Map aur 0% fee Direct Bank UPI settlements — sab ek SaaS platform par.
          </p>

          {/* Primary CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              onClick={() => setCreateRestaurantModalOpen(true, 'growth')}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-slate-950 font-black text-sm shadow-xl shadow-orange-500/20 hover:opacity-95 transition-all flex items-center gap-2"
            >
              <PlusCircle className="w-4 h-4" />
              <span>Start 14-Day Free Trial (Register Hotel)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => enterGuestDemo(activeTenantId, 'T5')}
              className="px-5 py-3.5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm border border-slate-700 transition-all flex items-center gap-2"
            >
              <QrCode className="w-4 h-4 text-amber-400" />
              <span>Try Live Guest QR Menu (Table T5)</span>
            </button>

            <button
              onClick={() => setMainView('staff_kds')}
              className="px-5 py-3.5 rounded-2xl bg-slate-900/60 hover:bg-slate-800 text-amber-300 font-bold text-sm border border-amber-500/30 transition-all flex items-center gap-2"
            >
              <Lock className="w-4 h-4 text-amber-400" />
              <span>Staff / KDS Portal (PIN: 1234)</span>
            </button>
          </div>

          {/* SaaS Platform Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-3xl mx-auto pt-6">
            <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="text-xl font-black text-white">{tenants.length} Active</div>
              <div className="text-[11px] text-slate-400">Cloud Hotel Workspaces</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="text-xl font-black text-emerald-400">0% MDR</div>
              <div className="text-[11px] text-slate-400">Direct Bank UPI Payout</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="text-xl font-black text-amber-400">100% Private</div>
              <div className="text-[11px] text-slate-400">QR Opens Guest Menu Only</div>
            </div>
            <div className="p-3 rounded-2xl bg-slate-900/70 border border-slate-800">
              <div className="text-xl font-black text-blue-400">3 Stations</div>
              <div className="text-[11px] text-slate-400">Tandoor • Curry • Drinks</div>
            </div>
          </div>
        </div>
      </section>

      {/* Multi-Tenant Live Restaurant Showcase */}
      <section id="tenants" className="max-w-6xl mx-auto px-4 py-12 space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <span className="text-[11px] font-black uppercase tracking-widest text-amber-400">
              Multi-Tenant Cloud Directory
            </span>
            <h2 className="text-2xl font-black text-white font-serif mt-0.5">
              Live Hotels Running on DineOS SaaS
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Har restaurant ka apna isolated Menu, Table QR (`?tenant=slug&table=T5`), KDS aur Bank UPI account hai.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollToSection('pricing')}
              className="px-3.5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-xs font-bold text-slate-200 border border-slate-700"
            >
              View SaaS Plans ↓
            </button>
            <button
              onClick={() => setCreateRestaurantModalOpen(true, 'growth')}
              className="px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              <span>+ Add New Hotel</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {tenants.map((tenant) => {
            const isSelected = tenant.id === activeTenantId;
            const planMeta = SAAS_PLANS.find(p => p.id === tenant.plan) || SAAS_PLANS[1];
            const occupied = tenant.tables.filter(t => t.status !== 'VACANT').length;

            return (
              <div
                key={tenant.id}
                className={`p-5 rounded-3xl border transition-all flex flex-col justify-between space-y-4 ${
                  isSelected
                    ? 'bg-slate-900 border-amber-500/70 shadow-lg shadow-amber-500/10 ring-1 ring-amber-500/30'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-orange-600 flex items-center justify-center text-slate-950 font-black">
                        <Building2 className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="text-sm font-black text-white leading-snug">
                          {tenant.profile.name}
                        </h3>
                        <p className="text-[11px] text-slate-400 flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-amber-400" />
                          <span>{tenant.profile.city}</span>
                        </p>
                      </div>
                    </div>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${getPlanBadgeStyle(tenant.plan)}`}>
                      {planMeta.name}
                    </span>
                  </div>

                  <p className="text-xs text-slate-400 line-clamp-2">
                    {tenant.profile.tagline}
                  </p>

                  {/* Tenant SaaS Telemetry */}
                  <div className="grid grid-cols-3 gap-2 pt-1 text-center">
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-xs font-black text-white">{tenant.menu.length}</div>
                      <div className="text-[10px] text-slate-500">Dishes</div>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-xs font-black text-emerald-400">{occupied}/{tenant.tables.length}</div>
                      <div className="text-[10px] text-slate-500">Tables</div>
                    </div>
                    <div className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-[10px] font-black text-amber-400 truncate font-mono">
                        {tenant.subscriptionStatus === 'trial' ? `${tenant.trialDaysLeft}d Trial` : 'Active'}
                      </div>
                      <div className="text-[10px] text-slate-500">Status</div>
                    </div>
                  </div>

                  <div className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2.5 py-1.5 rounded-lg border border-slate-800/80 flex items-center justify-between">
                    <span>QR Slug: ?tenant={tenant.id}</span>
                    <span className="text-emerald-400">{tenant.profile.upiId}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-2 gap-2 pt-1">
                  <button
                    onClick={() => enterGuestDemo(tenant.id, 'T5')}
                    className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs hover:opacity-95 transition-all flex items-center justify-center gap-1"
                  >
                    <Smartphone className="w-3.5 h-3.5" />
                    <span>Guest Menu</span>
                  </button>
                  <button
                    onClick={() => {
                      switchTenant(tenant.id);
                      setMainView('staff_kds');
                    }}
                    className="py-2.5 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs border border-slate-700 transition-all flex items-center justify-center gap-1"
                  >
                    <Lock className="w-3.5 h-3.5 text-amber-400" />
                    <span>Staff Portal</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* SaaS Pricing Section */}
      <section id="pricing" className="border-t border-slate-800/80 bg-slate-900/30 px-4 py-14">
        <div className="max-w-6xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <span className="text-[11px] font-black uppercase tracking-widest text-emerald-400">
              Simple Transparent SaaS Pricing
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white font-serif">
              Zero Order Commission • Flat Monthly Subscription
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
              Aggregators 25% commission lete hain. Zaika DineOS ke saath aapka sara paisa 0% fee par seedha aapke bank me aata hai.
            </p>

            {/* Billing Cycle Switch */}
            <div className="inline-flex items-center gap-1 p-1 rounded-2xl bg-slate-950 border border-slate-800 mt-2">
              <button
                onClick={() => setBillingCycle('monthly')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  billingCycle === 'monthly'
                    ? 'bg-slate-800 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                Monthly Billing
              </button>
              <button
                onClick={() => setBillingCycle('annual')}
                className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  billingCycle === 'annual'
                    ? 'bg-amber-500 text-slate-950 font-black shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <span>Annual Billing</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                  billingCycle === 'annual' ? 'bg-slate-950 text-amber-400' : 'bg-emerald-500/20 text-emerald-300'
                }`}>
                  Save 20%
                </span>
              </button>
            </div>
          </div>

          {/* Plans Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {SAAS_PLANS.map((plan) => {
              const displayPrice = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
              return (
                <div
                  key={plan.id}
                  className={`relative p-6 rounded-3xl border flex flex-col justify-between space-y-6 transition-all ${
                    plan.highlighted
                      ? 'bg-gradient-to-b from-slate-900 via-slate-900 to-amber-950/20 border-amber-500 shadow-2xl shadow-amber-500/10 scale-[1.01]'
                      : 'bg-slate-950 border-slate-800'
                  }`}
                >
                  {plan.badge && (
                    <span className={`absolute -top-3 right-5 px-3 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider shadow-md ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950'
                        : 'bg-purple-500 text-white'
                    }`}>
                      {plan.badge}
                    </span>
                  )}

                  <div className="space-y-4">
                    <div>
                      <h3 className="text-lg font-black text-white">{plan.name}</h3>
                      <p className="text-xs text-slate-400 mt-1">{plan.tagline}</p>
                    </div>

                    <div className="flex items-baseline gap-1.5 pt-1">
                      <span className="text-3xl sm:text-4xl font-black text-white">
                        ₹{displayPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-xs text-slate-400">/ month</span>
                    </div>

                    <div className="text-[11px] font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-xl px-3 py-1.5 inline-block">
                      Up to {plan.maxTables} Tables • {plan.monthlyOrderLimit} Orders/mo
                    </div>

                    <ul className="space-y-2.5 pt-2">
                      {plan.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                          <Check className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    onClick={() => setCreateRestaurantModalOpen(true, plan.id)}
                    className={`w-full py-3 rounded-2xl font-black text-xs transition-all flex items-center justify-center gap-1.5 ${
                      plan.highlighted
                        ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-lg hover:opacity-95'
                        : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                    }`}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Start 14-Day Free Trial</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architecture Highlights Footer */}
      <section className="max-w-6xl mx-auto px-4 py-10 border-t border-slate-800/80">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
            <h4 className="font-bold text-white">Strict Guest QR Privacy</h4>
            <p className="text-slate-400">
              Table QR scan karne par customer ko sirf apni table ka Guest Menu dikhta hai. Kitchen, sales aur baki hotels 100% locked rehte hain.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <ChefHat className="w-5 h-5 text-amber-400" />
            <h4 className="font-bold text-white">Real-Time Kitchen Routing</h4>
            <p className="text-slate-400">
              Har restaurant ke Tandoor, Curry aur Drinks stations me instant KOT aur elapsed timer alag se manage hota hai.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1.5">
            <CreditCard className="w-5 h-5 text-blue-400" />
            <h4 className="font-bold text-white">Direct Bank UPI & GST Bills</h4>
            <p className="text-slate-400">
              Har hotel apni khud ki UPI VPA, FSSAI aur GSTIN add karta hai jisse payment 0% fee par seedha bank me aata hai.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
