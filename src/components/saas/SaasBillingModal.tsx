import React, { useState } from 'react';
import { useDineOS } from '../../context/DineOSContext';
import { SAAS_PLANS } from '../../data/seedData';
import { SaasPlanId } from '../../types';
import {
  CreditCard,
  X,
  Check,
  Sparkles,
  Building2,
  Receipt,
  TrendingUp,
  PlusCircle,
  CheckCircle2,
  Zap,
  Globe,
  Copy
} from 'lucide-react';

export const SaasBillingModal: React.FC = () => {
  const {
    saasBillingModalOpen,
    setSaasBillingModalOpen,
    activeTenant,
    tenants,
    switchTenant,
    updateSubscriptionPlan,
    setCreateRestaurantModalOpen,
    tables,
    menu,
    activeOrdersCount
  } = useDineOS();

  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>(activeTenant.billingCycle);
  const [upgradedNotice, setUpgradedNotice] = useState<string | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<boolean>(false);

  if (!saasBillingModalOpen) return null;

  const currentPlan = SAAS_PLANS.find(p => p.id === activeTenant.plan) || SAAS_PLANS[1];
  const tableUsagePct = Math.min(100, Math.round((tables.length / currentPlan.maxTables) * 100));

  const handlePlanChange = (planId: SaasPlanId) => {
    updateSubscriptionPlan(planId, billingCycle);
    const chosen = SAAS_PLANS.find(p => p.id === planId);
    setUpgradedNotice(`Plan updated to ${chosen?.name} (${billingCycle})!`);
    setTimeout(() => setUpgradedNotice(null), 3000);
  };

  const getTenantShareUrl = () => {
    if (typeof window === 'undefined') return '';
    const base = window.location.href.split('?')[0];
    return `${base}?tenant=${activeTenant.id}&table=T1`;
  };

  const handleCopyTenantUrl = () => {
    navigator.clipboard.writeText(getTenantShareUrl());
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSaasBillingModalOpen(false);
      }}
    >
      <div
        className="relative w-full max-w-3xl bg-slate-900 border border-slate-700/90 rounded-3xl shadow-2xl text-slate-100 overflow-hidden flex flex-col max-h-[94vh]"
        role="dialog"
        aria-label="SaaS Subscription & Multi-Outlet Console"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-slate-950/90">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-purple-500 via-amber-500 to-orange-500 rounded-xl text-slate-950 font-black shadow-lg">
              <Zap className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-base sm:text-lg font-black text-white">
                  DineOS SaaS Plan, Usage & Billing
                </h2>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  {currentPlan.name}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Active Workspace: <strong className="text-white">{activeTenant.profile.name}</strong> ({activeTenant.id})
              </p>
            </div>
          </div>
          <button
            onClick={() => setSaasBillingModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 flex-1">
          {upgradedNotice && (
            <div className="p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-300 text-xs font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              <span>{upgradedNotice}</span>
            </div>
          )}

          {/* Tenant Usage & Live URL Summary */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Table QR Quota</span>
                <span className="font-bold text-white">{tables.length} / {currentPlan.maxTables}</span>
              </div>
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-amber-500 to-orange-500 rounded-full"
                  style={{ width: `${tableUsagePct}%` }}
                />
              </div>
              <p className="text-[10px] text-slate-500">Smart Table Standees configured</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Monthly Orders</span>
                <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
              </div>
              <div className="text-lg font-black text-white">
                {activeOrdersCount} <span className="text-xs font-normal text-slate-400">/ {currentPlan.monthlyOrderLimit}</span>
              </div>
              <p className="text-[10px] text-emerald-400">0% Commission Applied</p>
            </div>

            <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs text-slate-400">
                <span>Menu & Plan Status</span>
                <span className="text-[10px] font-black uppercase px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300">
                  {activeTenant.subscriptionStatus === 'trial' ? `${activeTenant.trialDaysLeft}d Trial` : 'Active'}
                </span>
              </div>
              <div className="text-xs font-bold text-white">{menu.length} Dishes Live</div>
              <button
                onClick={handleCopyTenantUrl}
                className="w-full py-1 px-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-[10px] text-amber-300 font-mono flex items-center justify-center gap-1"
              >
                {copiedUrl ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedUrl ? 'Copied Table 1 Link!' : `Copy ?tenant=${activeTenant.id}`}</span>
              </button>
            </div>
          </div>

          {/* Multi-Outlet / Tenant Switcher */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-amber-400" />
                <span>Switch Restaurant Workspace ({tenants.length} Registered)</span>
              </h3>
              <button
                onClick={() => {
                  setSaasBillingModalOpen(false);
                  setCreateRestaurantModalOpen(true, 'growth');
                }}
                className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-300 border border-emerald-500/30 text-[11px] font-bold flex items-center gap-1"
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>+ New Hotel / Branch</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {tenants.map((t) => {
                const isActive = t.id === activeTenant.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => switchTenant(t.id)}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      isActive
                        ? 'bg-amber-500/15 border-amber-500 text-white'
                        : 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold truncate">{t.profile.name}</span>
                      {isActive && <Check className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />}
                    </div>
                    <div className="text-[10px] text-slate-400 truncate mt-0.5">
                      {t.profile.city} • {t.plan.toUpperCase()}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Upgrade / Switch SaaS Plan */}
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
                <CreditCard className="w-4 h-4 text-amber-400" />
                <span>Manage Subscription Tier</span>
              </h3>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800 text-[11px]">
                <button
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-2.5 py-1 rounded-lg font-bold ${billingCycle === 'monthly' ? 'bg-slate-800 text-white' : 'text-slate-400'}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setBillingCycle('annual')}
                  className={`px-2.5 py-1 rounded-lg font-bold ${billingCycle === 'annual' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400'}`}
                >
                  Annual (Save 20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {SAAS_PLANS.map((plan) => {
                const isCurrent = plan.id === activeTenant.plan && billingCycle === activeTenant.billingCycle;
                const price = billingCycle === 'annual' ? plan.priceAnnual : plan.priceMonthly;
                return (
                  <div
                    key={plan.id}
                    className={`p-4 rounded-2xl border flex flex-col justify-between space-y-3 ${
                      plan.id === activeTenant.plan
                        ? 'bg-amber-500/10 border-amber-500'
                        : 'bg-slate-950 border-slate-800'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-black text-white">{plan.name}</span>
                        {plan.id === activeTenant.plan && (
                          <span className="text-[9px] font-black uppercase px-1.5 py-0.5 rounded bg-amber-500 text-slate-950">
                            Current
                          </span>
                        )}
                      </div>
                      <div className="text-xl font-black text-white mt-1">
                        ₹{price.toLocaleString('en-IN')}<span className="text-[10px] font-normal text-slate-400">/mo</span>
                      </div>
                      <p className="text-[10px] text-slate-400 mt-1">
                        Up to {plan.maxTables} Tables • {plan.monthlyOrderLimit} Orders
                      </p>
                    </div>

                    <button
                      onClick={() => handlePlanChange(plan.id)}
                      disabled={isCurrent}
                      className={`w-full py-2 rounded-xl text-xs font-bold transition-all ${
                        isCurrent
                          ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                          : 'bg-amber-500 hover:bg-amber-400 text-slate-950 font-black'
                      }`}
                    >
                      {isCurrent ? 'Active Plan' : `Switch to ${plan.name}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* SaaS Billing Invoices */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Receipt className="w-4 h-4 text-emerald-400" />
              <span>Subscription GST Invoices</span>
            </h3>
            <div className="space-y-1.5">
              {activeTenant.invoices.map((inv) => (
                <div
                  key={inv.id}
                  className="flex items-center justify-between p-2.5 rounded-xl bg-slate-900/70 border border-slate-800 text-xs"
                >
                  <div>
                    <span className="font-mono font-bold text-amber-300">{inv.id}</span>
                    <span className="text-slate-400 ml-2">{inv.planName}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-[11px] text-slate-500">{inv.date}</span>
                    <span className="font-bold text-white">
                      {inv.amount === 0 ? '₹0 (Trial)' : `₹${inv.amount.toLocaleString('en-IN')}`}
                    </span>
                    <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
                      {inv.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-3.5 border-t border-slate-800 bg-slate-950 flex items-center justify-between">
          <span className="text-[11px] text-slate-400 flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Multi-Tenant SaaS Isolation Active</span>
          </span>
          <button
            onClick={() => setSaasBillingModalOpen(false)}
            className="px-4 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
