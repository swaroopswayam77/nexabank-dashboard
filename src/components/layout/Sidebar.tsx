import React from 'react';
import { useBank } from '../../context/BankContext';
import type { NavigationTab } from '../../types/bank';
import { 
  LayoutDashboard, 
  Send, 
  Receipt, 
  CreditCard, 
  Building2, 
  TrendingUp, 
  BarChart3, 
  Lightbulb, 
  ShieldCheck, 
  Bell, 
  Settings,
  ChevronRight
} from 'lucide-react';

interface NavItem {
  id: NavigationTab;
  label: string;
  icon: React.ElementType;
  badge?: string | number;
  badgeColor?: string;
}

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, unreadCount, securitySettings, loanApplications, user } = useBank();

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'payments', label: 'Payments & Transfers', icon: Send },
    { id: 'transactions', label: 'Transactions', icon: Receipt },
    { id: 'cards', label: 'Cards', icon: CreditCard, badge: '3 Active', badgeColor: 'bg-slate-100 text-slate-700' },
    { id: 'loans', label: 'Loans', icon: Building2, badge: loanApplications.length > 0 ? 'Pending' : undefined, badgeColor: 'bg-amber-100 text-amber-800' },
    { id: 'investments', label: 'Investments', icon: TrendingUp, badge: '+11.2%', badgeColor: 'bg-emerald-100 text-emerald-700' },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'insights', label: 'Insights', icon: Lightbulb, badge: 'New', badgeColor: 'bg-blue-100 text-blue-700' },
    { id: 'security', label: 'Security Center', icon: ShieldCheck, badge: `${securitySettings.score}/100`, badgeColor: 'bg-emerald-50 text-emerald-700 border border-emerald-200' },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: unreadCount > 0 ? unreadCount : undefined, badgeColor: 'bg-emerald-500 text-white' },
    { id: 'settings', label: 'Profile & Settings', icon: Settings },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-slate-900 text-slate-300 border-r border-slate-800 sticky top-16 h-[calc(100vh-4rem)] p-4 select-none shrink-0">
      
      {/* Menu Header / Group Label */}
      <div className="px-3 mb-2 text-[11px] font-bold uppercase tracking-wider text-slate-500">
        Main Menu
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1 overflow-y-auto pr-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-150 group ${
                isActive 
                  ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white shadow-md shadow-blue-900/20' 
                  : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon className={`w-4 h-4 transition-transform group-hover:scale-110 ${isActive ? 'text-white' : 'text-slate-400 group-hover:text-emerald-400'}`} />
                <span>{item.label}</span>
              </div>

              {item.badge !== undefined && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${item.badgeColor || 'bg-slate-800 text-slate-300'}`}>
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Security Quick Status Banner */}
      <div className="mt-4 p-3 rounded-2xl bg-slate-800/60 border border-slate-700/50">
        <div className="flex items-center justify-between mb-1.5">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] font-bold text-slate-200">256-Bit SSL Encrypted</span>
          </div>
          <span className="text-[10px] text-emerald-400 font-semibold">Protected</span>
        </div>
        <p className="text-[10px] text-slate-400 leading-tight">
          NexaBank session secured with biometric token verification.
        </p>
      </div>

      {/* User Card at bottom */}
      <div 
        onClick={() => setActiveTab('settings')}
        className="mt-3 pt-3 border-t border-slate-800 flex items-center justify-between px-2 cursor-pointer hover:bg-slate-800/40 rounded-xl p-1.5 transition"
      >
        <div className="flex items-center gap-2.5 overflow-hidden">
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-8 h-8 rounded-full object-cover ring-2 ring-emerald-500/30 shrink-0" 
          />
          <div className="overflow-hidden">
            <p className="text-xs font-bold text-slate-100 truncate">{user.name}</p>
            <p className="text-[10px] text-slate-400 truncate">Platinum Tier</p>
          </div>
        </div>
        <ChevronRight className="w-4 h-4 text-slate-500 shrink-0" />
      </div>

    </aside>
  );
};
