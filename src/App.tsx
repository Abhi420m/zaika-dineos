import React from 'react';
import { DineOSProvider, useDineOS } from './context/DineOSContext';
import { HeaderNav } from './components/layout/HeaderNav';
import { GuestLayout } from './components/guest/GuestLayout';
import { StaffKDS } from './components/staff/StaffKDS';
import { StaffFloorMap } from './components/staff/StaffFloorMap';
import { StaffOverview } from './components/staff/StaffOverview';
import { QRScannerModal } from './components/common/QRScannerModal';
import { AddDishModal } from './components/common/AddDishModal';
import { RestaurantSetupModal } from './components/common/RestaurantSetupModal';
import { StaffAuthModal } from './components/common/StaffAuthModal';
import { SaasLandingPage } from './components/saas/SaasLandingPage';
import { CreateTenantModal } from './components/saas/CreateTenantModal';
import { SaasBillingModal } from './components/saas/SaasBillingModal';

const DineOSApp: React.FC = () => {
  const { mainView, isStaffUnlocked } = useDineOS();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      {/* Top Header: Adapts cleanly across SaaS Storefront, Private Guest Menu, and Staff Console */}
      <HeaderNav />

      {/* Main View Router */}
      <div className="flex-1">
        {mainView === 'saas_landing' && <SaasLandingPage />}
        {(mainView === 'guest' || (!isStaffUnlocked && mainView !== 'saas_landing')) && <GuestLayout />}
        {isStaffUnlocked && mainView === 'staff_kds' && <StaffKDS />}
        {isStaffUnlocked && mainView === 'staff_floor' && <StaffFloorMap />}
        {isStaffUnlocked && mainView === 'staff_overview' && <StaffOverview />}
      </div>

      {/* Global Modals */}
      <StaffAuthModal />
      <CreateTenantModal />

      {/* Staff & Admin Only Modals (Hidden from table QR guests) */}
      {isStaffUnlocked && (
        <>
          <QRScannerModal />
          <AddDishModal />
          <RestaurantSetupModal />
          <SaasBillingModal />
        </>
      )}
    </div>
  );
};

export default function App() {
  return (
    <DineOSProvider>
      <DineOSApp />
    </DineOSProvider>
  );
}
