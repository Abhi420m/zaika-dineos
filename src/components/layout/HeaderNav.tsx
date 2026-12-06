import React from 'react';
import { useDineOS } from '../../context/DineOSContext';
import { SAAS_PLANS } from '../../data/seedData';
import {
  Smartphone,
  ChefHat,
  MapPin,
  BarChart3,
  QrCode,
  Volume2,
  VolumeX,
  RotateCcw,
  Flame,
  Bell,
  PlusCircle,
  ShieldCheck,
  Lock,
  Unlock,
  ShoppingBag,
  Zap,
  Globe,
  Sparkles
} from 'lucide-react';

export const HeaderNav: React.FC = () => {
  const {
    mainView,
    setMainView,
    selectedTableId,
    activeTable,
    activeTenant,
    restaurantProfile,
    setQrModalOpen,
    setAddDishModalOpen,
    setRestaurantSetupModalOpen,
    setSaasBillingModalOpen,
    setCreateRestaurantModalOpen,
    enterGuestDemo,
    soundMuted,
    toggleSound,
    resetDemoData,
    openWaiterRequestsCount,
    isStaffUnlocked,
    setStaffAuthModalOpen,
    lockStaff,
    cart,
    setCartDrawerOpen,
    setCallWaiterModalOpen
  } = useDineOS();

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const currentPlan = SAAS_PLANS.find(p => p.id === activeTenant.plan) || SAAS_PLANS[1];

  // 1. PUBLIC SAAS LANDING HEADER (Shown when browsing root platform without ?table= QR)
  if (!isStaffUnlocked && mainView === 'saas_landing') {
    return (
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-slate-100 px-3 sm:px-6 py-2.5 shadow-xl">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white font-black">
              <Flame className="w-5 h-5 text-amber-200 fill-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-base sm:text-lg text-white font-serif">
                  Zaika <span className="text-amber-400 font-sans font-black text-xs uppercase px-1.5 py-0.5 rounded bg-amber-500/10 border border-amber-500/30">DineOS</span>
                </span>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-purple-500/15 text-purple-300 border border-purple-500/30">
                  SaaS Cloud
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block">
                Multi-Tenant Hotel QR Ordering, Kitchen Display & Floor OS
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => enterGuestDemo(activeTenant.id, 'T5')}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 text-xs font-bold flex items-center gap-1.5"
            >
              <QrCode className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">Live Guest Menu</span>
            </button>

            <button
              onClick={() => setStaffAuthModalOpen(true)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-bold flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-amber-400" />
              <span>Staff Login</span>
            </button>

            <button
              onClick={() => setCreateRestaurantModalOpen(true, 'growth')}
              className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-black text-xs shadow-md hover:opacity-95 flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Register Hotel</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  // 2. STRICT PRIVATE GUEST MODE (When scanning Table QR: ?table=T1..T6)
  // Hides ALL staff, KDS, SaaS pricing, and other tenant workspaces!
  if (!isStaffUnlocked) {
    return (
      <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-slate-800 text-slate-100 px-3 sm:px-4 py-2.5 shadow-xl transition-all">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
          {/* Dynamic Restaurant Brand & Table Identity */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white font-black text-lg">
              <Flame className="w-5 h-5 text-amber-200 fill-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-extrabold tracking-tight text-sm sm:text-base text-white font-serif truncate max-w-[140px] sm:max-w-[220px]">
                  {restaurantProfile.name}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Table {selectedTableId}
                </span>
              </div>
              <p className="text-[10px] text-slate-400 truncate max-w-[180px] sm:max-w-none">
                {activeTable.guests.join(' & ')} • Dine-in QR Menu
              </p>
            </div>
          </div>

          {/* Guest Action Shortcuts & Discreet Staff Login Button */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setCallWaiterModalOpen(true)}
              className={`p-2 rounded-xl text-xs font-bold transition-all relative ${
                activeTable.waiterRequest.active
                  ? 'bg-rose-500 text-white animate-pulse shadow-md shadow-rose-500/30'
                  : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800'
              }`}
              title="Call Waiter"
            >
              <Bell className="w-4 h-4 text-amber-400" />
            </button>

            <button
              onClick={() => setCartDrawerOpen(true)}
              className="relative p-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-amber-400 transition-all"
              title="View Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 min-w-4 h-4 px-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-[10px] font-black text-slate-950 flex items-center justify-center shadow-md">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={toggleSound}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
              title={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
            >
              {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>

            <button
              onClick={() => setStaffAuthModalOpen(true)}
              className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-amber-400 border border-slate-800 text-xs font-semibold transition-all"
              title="Restaurant Staff Access (PIN Protected)"
            >
              <Lock className="w-3.5 h-3.5 text-amber-500" />
              <span className="hidden sm:inline text-[11px]">Staff Access</span>
            </button>
          </div>
        </div>
      </header>
    );
  }

  // 3. STAFF & OWNER SAAS CONSOLE HEADER (Unlocked with 4-digit PIN)
  return (
    <header className="sticky top-0 z-40 bg-slate-950/95 backdrop-blur-md border-b border-amber-500/30 text-slate-100 px-3 lg:px-6 py-2.5 shadow-xl transition-all">
      <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2.5">
        {/* Dynamic Tenant Brand & SaaS Plan Pill */}
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-amber-600 via-orange-500 to-rose-600 flex items-center justify-center shadow-lg shadow-orange-500/20 text-white font-black">
            <Flame className="w-5 h-5 text-amber-200 fill-amber-300" />
          </div>
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <span className="font-extrabold tracking-tight text-sm sm:text-base text-white font-serif truncate max-w-[160px] sm:max-w-[220px]">
                {restaurantProfile.name}
              </span>
              <button
                onClick={() => setSaasBillingModalOpen(true)}
                className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-purple-300 bg-purple-500/15 hover:bg-purple-500/25 px-2 py-0.5 rounded-full border border-purple-500/40 transition-all"
                title="Manage SaaS Plan & Switch Hotel Workspace"
              >
                <Zap className="w-3 h-3 text-amber-400" />
                <span>{currentPlan.name}</span>
              </button>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-300 bg-amber-500/15 px-2 py-0.5 rounded-full border border-amber-500/30">
                <Unlock className="w-3 h-3 text-amber-400" />
                Staff
              </span>
            </div>
            <p className="text-[10px] text-slate-400 hidden sm:block">
              Tenant: <span className="font-mono text-slate-300">{activeTenant.id}</span> • UPI: <span className="text-emerald-400">{restaurantProfile.upiId}</span>
            </p>
          </div>
        </div>

        {/* Navigation Switcher Tabs */}
        <nav className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 shadow-inner overflow-x-auto max-w-full">
          <button
            onClick={() => setMainView('guest')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              mainView === 'guest'
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md shadow-orange-500/25'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Smartphone className="w-3.5 h-3.5" />
            <span>Guest ({selectedTableId})</span>
          </button>

          <button
            onClick={() => setMainView('staff_kds')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              mainView === 'staff_kds'
                ? 'bg-slate-800 text-amber-400 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <ChefHat className="w-3.5 h-3.5" />
            <span>KDS</span>
          </button>

          <button
            onClick={() => setMainView('staff_floor')}
            className={`relative flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              mainView === 'staff_floor'
                ? 'bg-slate-800 text-amber-400 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>Floor</span>
            {openWaiterRequestsCount > 0 && (
              <span className="flex h-4 min-w-4 px-1 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white animate-pulse">
                {openWaiterRequestsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMainView('staff_overview')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              mainView === 'staff_overview'
                ? 'bg-slate-800 text-amber-400 border border-amber-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <BarChart3 className="w-3.5 h-3.5" />
            <span>Command</span>
          </button>

          <button
            onClick={() => setMainView('saas_landing')}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all whitespace-nowrap ${
              mainView === 'saas_landing'
                ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40 shadow-sm'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>SaaS Hub</span>
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <button
            onClick={() => setSaasBillingModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-purple-500/15 hover:bg-purple-500/25 text-purple-300 border border-purple-500/30 text-xs font-bold transition-all"
            title="SaaS Plan, Billing & Multi-Outlet Switcher"
          >
            <Zap className="w-3.5 h-3.5 text-purple-400" />
            <span className="hidden md:inline">SaaS Plan</span>
          </button>

          <button
            onClick={() => setRestaurantSetupModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 border border-blue-500/30 text-xs font-bold transition-all"
            title="Hotel Registration, Bank UPI & Data Security Settings"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
            <span className="hidden lg:inline">Hotel Setup</span>
          </button>

          <button
            onClick={() => setAddDishModalOpen(true)}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold transition-all"
            title="Add New Dish to Menu Catalog"
          >
            <PlusCircle className="w-3.5 h-3.5 text-emerald-400" />
            <span className="hidden lg:inline">Add Dish</span>
          </button>

          <button
            onClick={() => setQrModalOpen(true)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all"
            title="Print or Scan Table QR Standees"
          >
            <QrCode className="w-3.5 h-3.5 text-amber-400" />
            <span>{activeTable.id} QR</span>
          </button>

          <button
            onClick={toggleSound}
            className={`p-1.5 rounded-lg border text-xs transition-all ${
              soundMuted
                ? 'bg-slate-900 border-slate-800 text-slate-500 hover:text-slate-300'
                : 'bg-slate-800 border-slate-700 text-emerald-400 hover:bg-slate-700'
            }`}
            title={soundMuted ? 'Unmute Audio' : 'Mute Audio'}
          >
            {soundMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            onClick={resetDemoData}
            className="p-1.5 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/30 transition-all"
            title="Reset All Demo Data"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={lockStaff}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-500/40 text-xs font-bold transition-all"
            title="Lock to Private Guest Menu Mode"
          >
            <Lock className="w-3.5 h-3.5 text-rose-400" />
            <span>Lock Staff</span>
          </button>
        </div>
      </div>
    </header>
  );
};
