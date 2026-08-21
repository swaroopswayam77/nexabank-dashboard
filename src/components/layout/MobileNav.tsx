import React from 'react';
import { useBank } from '../../context/BankContext';
import type { NavigationTab } from '../../types/bank';
import { 
  LayoutDashboard, 
  Send, 
  CreditCard, 
  TrendingUp, 
  Grid, 
  X,
  Receipt,
  Building2,
  BarChart3,
  Lightbulb,
  ShieldCheck,
  Bell,
  Settings,
  ShieldCheck as ShieldIcon,
  ChevronRight
} from 'lucide-react';

interface MobileNavProps {
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isDrawerOpen, onCloseDrawer }) => {
  const { activeTab, setActiveTab, unreadCount, user, securitySettings } = useBank();

  const handleTabClick = (tab: NavigationTab) => {
    setActiveTab(tab);
    onCloseDrawer();
  };

  const drawerNavItems = [
    { id: 'dashboard' as NavigationTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'payments' as NavigationTab, label: 'Payments & Transfers', icon: Send },
    { id: 'transactions' as NavigationTab, label: 'Transaction History', icon: Receipt },
    { id: 'cards' as NavigationTab, label: 'Manage Cards', icon: CreditCard },
    { id: 'loans' as NavigationTab, label: 'Loans & Credit', icon: Building2 },
    { id: 'investments' as NavigationTab, label: 'Investments Portfolio', icon: TrendingUp },
    { id: 'analytics' as NavigationTab, label: 'Spending Analytics', icon: BarChart3 },
    { id: 'insights' as NavigationTab, label: 'Financial Insights', icon: Lightbulb },
    { id: 'security' as NavigationTab, label: 'Security Center', icon: ShieldCheck, badge: `${securitySettings.score}/100` },
    { id: 'notifications' as NavigationTab, label: 'Notifications', icon: Bell, badge: unreadCount > 0 ? unreadCount : undefined },
    { id: 'settings' as NavigationTab, label: 'Profile & Settings', icon: Settings },
  ];

  return (
    <>
      {/* Fixed Bottom Navigation Bar (Mobile & Tablet) */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-slate-200 shadow-lg px-2 py-1.5 flex items-center justify-around">
        <button
          onClick={() => handleTabClick('dashboard')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
            activeTab === 'dashboard' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <LayoutDashboard className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Home</span>
        </button>

        <button
          onClick={() => handleTabClick('payments')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
            activeTab === 'payments' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <Send className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Pay</span>
        </button>

        <button
          onClick={() => handleTabClick('cards')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
            activeTab === 'cards' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <CreditCard className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Cards</span>
        </button>

        <button
          onClick={() => handleTabClick('investments')}
          className={`flex flex-col items-center py-1 px-3 rounded-xl transition ${
            activeTab === 'investments' ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
          }`}
        >
          <TrendingUp className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Invest</span>
        </button>

        <button
          onClick={isDrawerOpen ? onCloseDrawer : () => onCloseDrawer() /* toggles via header or state */}
          className="flex flex-col items-center py-1 px-3 rounded-xl text-slate-500 hover:text-slate-800 transition"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[10px] mt-0.5 font-medium">Menu</span>
        </button>
      </nav>

      {/* Slide-out Drawer Overlay */}
      {isDrawerOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          {/* Backdrop */}
          <div 
            onClick={onCloseDrawer}
            className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs transition-opacity animate-fade-in"
          />

          {/* Drawer Body */}
          <div className="relative ml-0 w-4/5 max-w-xs bg-slate-900 text-white h-full flex flex-col p-5 shadow-2xl z-10 animate-fade-in">
            
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-slate-800">
              <div className="flex items-center gap-2">
                <ShieldIcon className="w-6 h-6 text-emerald-400" />
                <span className="font-bold text-lg tracking-tight">NexaBank</span>
              </div>
              <button 
                onClick={onCloseDrawer}
                className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Profile Brief */}
            <div 
              onClick={() => handleTabClick('settings')}
              className="my-4 p-3 rounded-xl bg-slate-800/80 border border-slate-700/60 flex items-center justify-between cursor-pointer"
            >
              <div className="flex items-center gap-3">
                <img src={user.avatar} alt={user.name} className="w-9 h-9 rounded-full object-cover ring-2 ring-emerald-500/30" />
                <div>
                  <p className="text-xs font-bold text-slate-100">{user.name}</p>
                  <p className="text-[10px] text-slate-400">Account: {user.maskedAccount}</p>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>

            {/* Menu Items */}
            <nav className="flex-1 overflow-y-auto space-y-1 pr-1">
              {drawerNavItems.map(item => {
                const Icon = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleTabClick(item.id)}
                    className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl text-xs font-semibold transition ${
                      isActive 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                      <span>{item.label}</span>
                    </div>
                    {item.badge !== undefined && (
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white">
                        {item.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Footer */}
            <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 text-center">
              NexaBank FinTech Dashboard • Demo Mode
            </div>

          </div>
        </div>
      )}
    </>
  );
};
