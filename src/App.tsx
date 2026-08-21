import React, { useState } from 'react';
import { BankProvider, useBank } from './context/BankContext';
import { Header } from './components/layout/Header';
import { Sidebar } from './components/layout/Sidebar';
import { MobileNav } from './components/layout/MobileNav';
import { ToastContainer } from './components/ui/ToastContainer';

// Views
import { DashboardView } from './components/views/DashboardView';
import { PaymentsView } from './components/views/PaymentsView';
import { TransactionsView } from './components/views/TransactionsView';
import { CardsView } from './components/views/CardsView';
import { LoansView } from './components/views/LoansView';
import { InvestmentsView } from './components/views/InvestmentsView';
import { AnalyticsView } from './components/views/AnalyticsView';
import { InsightsView } from './components/views/InsightsView';
import { SecurityView } from './components/views/SecurityView';
import { NotificationsView } from './components/views/NotificationsView';
import { ProfileSettingsView } from './components/views/ProfileSettingsView';

// Modals
import { SendMoneyModal } from './components/modals/SendMoneyModal';
import { QuickActionModals } from './components/modals/QuickActionModals';
import { TransactionDetailModal } from './components/modals/TransactionDetailModal';
import { CardModals } from './components/modals/CardModals';
import { LoanApplicationModal } from './components/modals/LoanApplicationModal';
import { BuyInvestmentModal } from './components/modals/BuyInvestmentModal';
import { GlobalSearchModal } from './components/modals/GlobalSearchModal';

const AppContent: React.FC = () => {
  const { activeTab } = useBank();
  const [isMobileDrawerOpen, setIsMobileDrawerOpen] = useState(false);

  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard': return <DashboardView />;
      case 'payments': return <PaymentsView />;
      case 'transactions': return <TransactionsView />;
      case 'cards': return <CardsView />;
      case 'loans': return <LoansView />;
      case 'investments': return <InvestmentsView />;
      case 'analytics': return <AnalyticsView />;
      case 'insights': return <InsightsView />;
      case 'security': return <SecurityView />;
      case 'notifications': return <NotificationsView />;
      case 'settings': return <ProfileSettingsView />;
      default: return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/70 text-slate-900 flex flex-col font-sans">
      
      {/* Top Header Navbar */}
      <Header onOpenMobileNav={() => setIsMobileDrawerOpen(true)} />

      {/* Main Layout Container */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        
        {/* Desktop Navigation Sidebar */}
        <Sidebar />

        {/* Dynamic Content View Container */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto max-w-full">
          {renderActiveView()}
        </main>

      </div>

      {/* Mobile Navigation Bar & Drawer */}
      <MobileNav 
        isDrawerOpen={isMobileDrawerOpen} 
        onCloseDrawer={() => setIsMobileDrawerOpen(false)} 
      />

      {/* All Global Interactive Modals */}
      <SendMoneyModal />
      <QuickActionModals />
      <TransactionDetailModal />
      <CardModals />
      <LoanApplicationModal />
      <BuyInvestmentModal />
      <GlobalSearchModal />

      {/* Toast Manager */}
      <ToastContainer />

    </div>
  );
};

export default function App() {
  return (
    <BankProvider>
      <AppContent />
    </BankProvider>
  );
}
