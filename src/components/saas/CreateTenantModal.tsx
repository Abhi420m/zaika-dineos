import React, { useState } from 'react';
import { useDineOS } from '../../context/DineOSContext';
import { SAAS_PLANS } from '../../data/seedData';
import { SaasPlanId } from '../../types';
import {
  Building2,
  X,
  Sparkles,
  Check,
  ShieldCheck,
  Smartphone,
  MapPin,
  Lock,
  Wifi,
  ArrowRight
} from 'lucide-react';

export const CreateTenantModal: React.FC = () => {
  const {
    createRestaurantModalOpen,
    setCreateRestaurantModalOpen,
    createRestaurantDefaultPlan,
    createTenant
  } = useDineOS();

  const [name, setName] = useState('');
  const [tagline, setTagline] = useState('Authentic Indian Cuisine & Express Dining');
  const [city, setCity] = useState('New Delhi');
  const [phone, setPhone] = useState('+91 98111 22334');
  const [email, setEmail] = useState('');
  const [upiId, setUpiId] = useState('');
  const [adminPin, setAdminPin] = useState('1234');
  const [wifiSsid, setWifiSsid] = useState('');
  const [selectedPlan, setSelectedPlan] = useState<SaasPlanId | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('annual');
  const [error, setError] = useState<string | null>(null);

  if (!createRestaurantModalOpen) return null;

  const plan = selectedPlan ?? createRestaurantDefaultPlan;
  const setPlan = (p: SaasPlanId) => setSelectedPlan(p);

  const handleClose = () => {
    setSelectedPlan(null);
    setCreateRestaurantModalOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your Hotel / Restaurant Name');
      return;
    }
    if (!upiId.trim()) {
      setError('Please enter a valid Merchant UPI ID for direct bank settlements');
      return;
    }
    if (adminPin.trim().length < 4) {
      setError('Staff Security PIN must be at least 4 digits');
      return;
    }
    setError(null);
    createTenant({
      name,
      tagline,
      city,
      phone,
      email,
      upiId,
      adminPin,
      plan,
      billingCycle,
      wifiSsid: wifiSsid || `${name.replace(/\s+/g, '')}_Guest_5G`,
      wifiPassword: 'guest2026'
    });
    setName('');
    setEmail('');
    setUpiId('');
    setWifiSsid('');
    setSelectedPlan(null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-sm animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        className="relative w-full max-w-2xl bg-slate-900 border border-slate-700/90 rounded-3xl shadow-2xl text-slate-100 overflow-hidden flex flex-col max-h-[94vh]"
        role="dialog"
        aria-label="Create New SaaS Restaurant Workspace"
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800 bg-slate-950/90">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-gradient-to-tr from-amber-500 via-orange-500 to-rose-600 rounded-xl text-slate-950 font-black shadow-lg">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
                Launch Your Restaurant on DineOS SaaS
              </h2>
              <p className="text-xs text-slate-400">
                14-Day Free Trial • No Credit Card Required • Instant QR Standees & KDS
              </p>
            </div>
          </div>
          <button
            onClick={() => setCreateRestaurantModalOpen(false)}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 sm:p-6 overflow-y-auto space-y-4">
          {error && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs font-semibold">
              {error}
            </div>
          )}

          {/* Plan Selection Mini Cards */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-300">
                1. Choose SaaS Subscription Plan (14 Days Free)
              </label>
              <div className="flex items-center gap-1 bg-slate-950 p-0.5 rounded-lg border border-slate-800 text-[10px]">
                <button
                  type="button"
                  onClick={() => setBillingCycle('monthly')}
                  className={`px-2 py-0.5 rounded ${billingCycle === 'monthly' ? 'bg-slate-800 text-white font-bold' : 'text-slate-400'}`}
                >
                  Monthly
                </button>
                <button
                  type="button"
                  onClick={() => setBillingCycle('annual')}
                  className={`px-2 py-0.5 rounded ${billingCycle === 'annual' ? 'bg-amber-500 text-slate-950 font-black' : 'text-slate-400'}`}
                >
                  Annual (-20%)
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {SAAS_PLANS.map((p) => {
                const selected = plan === p.id;
                const price = billingCycle === 'annual' ? p.priceAnnual : p.priceMonthly;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPlan(p.id)}
                    className={`p-3 rounded-2xl border text-left transition-all ${
                      selected
                        ? 'bg-amber-500/15 border-amber-500 ring-1 ring-amber-500/40'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-white">{p.name}</span>
                      {selected && <Check className="w-3.5 h-3.5 text-amber-400" />}
                    </div>
                    <div className="text-sm font-black text-amber-400 mt-1">
                      ₹{price.toLocaleString('en-IN')}<span className="text-[10px] font-normal text-slate-400">/mo</span>
                    </div>
                    <div className="text-[10px] text-slate-400 mt-0.5">
                      Up to {p.maxTables} tables
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Hotel Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Hotel / Restaurant Name *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => {
                  const val = e.target.value;
                  setName(val);
                  if (!upiId) {
                    const clean = val.toLowerCase().replace(/[^a-z0-9]/g, '');
                    if (clean) setUpiId(`${clean}@icici`);
                  }
                }}
                placeholder="e.g.Taj Spice Kitchen"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                City & Location
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Pune, Maharashtra"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Direct Bank Merchant UPI ID * (0% Commission)
              </label>
              <div className="relative">
                <Smartphone className="w-3.5 h-3.5 text-emerald-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="e.g. myhotel@icici"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs text-emerald-400 font-mono font-bold focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Staff Security PIN * (4 Digits)
              </label>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 text-amber-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  maxLength={6}
                  value={adminPin}
                  onChange={(e) => setAdminPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g. 1234"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs text-amber-300 font-mono font-bold focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Tagline / Cuisine
              </label>
              <input
                type="text"
                value={tagline}
                onChange={(e) => setTagline(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Guest Wi-Fi Name (Optional)
              </label>
              <div className="relative">
                <Wifi className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  value={wifiSsid}
                  onChange={(e) => setWifiSsid(e.target.value)}
                  placeholder="Auto-generated if blank"
                  className="w-full bg-slate-950 border border-slate-700 rounded-xl pl-8 pr-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Owner Phone
              </label>
              <input
                type="text"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 block mb-1">
                Owner Email (Optional)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@hotel.in"
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-[11px] text-emerald-200 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              Aapke hotel ke liye alag <strong>Isolated Workspace</strong>, 6 Table QR Standees aur Starter Menu turant ready ho jayega!
            </span>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setCreateRestaurantModalOpen(false)}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs shadow-lg hover:opacity-95 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Create Hotel Workspace & Start Trial</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
