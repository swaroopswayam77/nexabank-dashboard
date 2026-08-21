import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { 
  Eye, 
  EyeOff, 
  ArrowDownLeft, 
  Send, 
  ArrowDownCircle, 
  Receipt, 
  PlusCircle, 
  TrendingUp, 
  TrendingDown, 
  ChevronRight, 
  ShieldCheck,
  Sparkles,
  Film,
  Utensils,
  ShoppingBag,
  Zap,
  Car,
  Activity,
  Coffee
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts';
import { monthlySpendingChartData, categoryBreakdownData } from '../../data/mockData';

export const DashboardView: React.FC = () => {
  const { 
    user, 
    toggleBalanceVisibility, 
    transactions, 
    setActiveTab,
    setIsSendMoneyOpen,
    setIsRequestMoneyOpen,
    setIsPayBillOpen,
    setIsAddMoneyOpen,
    setSelectedTransactionDetail,
    insights
  } = useBank();

  const [spendingTimeframe, setSpendingTimeframe] = useState<'7D' | '30D' | '6M' | '1Y'>('6M');

  // Map icon strings to Lucide components
  const getTransactionIcon = (iconName?: string) => {
    switch (iconName) {
      case 'Film': return <Film className="w-5 h-5 text-purple-600" />;
      case 'Utensils': return <Utensils className="w-5 h-5 text-amber-600" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-blue-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-red-600" />;
      case 'Car': return <Car className="w-5 h-5 text-indigo-600" />;
      case 'Activity': return <Activity className="w-5 h-5 text-emerald-600" />;
      case 'Coffee': return <Coffee className="w-5 h-5 text-amber-700" />;
      case 'ArrowDownLeft': return <ArrowDownLeft className="w-5 h-5 text-emerald-600" />;
      default: return <Send className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Top Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
            Good morning, Swayam 👋
          </h1>
          <p className="text-sm text-slate-500 mt-1 font-medium">
            Here’s your intelligent financial overview for today.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsSendMoneyOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold text-xs shadow-md shadow-blue-900/15 transition active:scale-95"
          >
            <Send className="w-4 h-4" />
            <span>Send Money</span>
          </button>
          <button
            onClick={() => setIsAddMoneyOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-slate-50 text-slate-800 border border-slate-200 font-semibold text-xs shadow-2xs transition active:scale-95"
          >
            <PlusCircle className="w-4 h-4 text-emerald-600" />
            <span>Add Funds</span>
          </button>
        </div>
      </div>

      {/* Grid Row 1: Account Balance Card & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Account Balance Card (Spans 2 cols on lg) */}
        <div className="lg:col-span-2 relative overflow-hidden rounded-3xl bank-card-gradient-primary text-white p-6 sm:p-8 shadow-xl flex flex-col justify-between min-h-[220px]">
          {/* Background Decorative Accent Rings */}
          <div className="absolute -top-12 -right-12 w-64 h-64 rounded-full bg-blue-500/10 blur-2xl pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />

          {/* Top Info */}
          <div className="flex items-center justify-between z-10">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Total Balance</span>
              <button 
                onClick={toggleBalanceVisibility}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-300 transition"
                title={user.balanceHidden ? "Show Balance" : "Hide Balance"}
              >
                {user.balanceHidden ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>
            
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>+8.42% this month</span>
            </div>
          </div>

          {/* Balance Amount Display */}
          <div className="my-4 z-10">
            <div className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight font-mono">
              {user.balanceHidden ? '₹ ••••••••' : `₹ ${user.totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}`}
            </div>
          </div>

          {/* Bottom Card Footer details */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-700/60 text-xs text-slate-300 z-10">
            <div className="flex items-center gap-3">
              <span>Account No: <strong className="font-mono text-white">{user.maskedAccount}</strong></span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span className="text-slate-400">Savings Platinum</span>
            </div>
            <div className="text-slate-400 text-[11px]">
              Last updated: Just now
            </div>
          </div>
        </div>

        {/* Quick Actions Card Block */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900 tracking-tight mb-4 flex items-center justify-between">
              <span>Quick Actions</span>
              <Sparkles className="w-4 h-4 text-blue-600" />
            </h3>
            
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setIsSendMoneyOpen(true)}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-blue-50/70 hover:bg-blue-100/80 text-blue-900 border border-blue-100 transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Send className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold mt-2.5">Send Money</span>
              </button>

              <button
                onClick={() => setIsRequestMoneyOpen(true)}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-emerald-50/70 hover:bg-emerald-100/80 text-emerald-900 border border-emerald-100 transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <ArrowDownCircle className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold mt-2.5">Request</span>
              </button>

              <button
                onClick={() => setIsPayBillOpen(true)}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-purple-50/70 hover:bg-purple-100/80 text-purple-900 border border-purple-100 transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <Receipt className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold mt-2.5">Pay Bills</span>
              </button>

              <button
                onClick={() => setIsAddMoneyOpen(true)}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 text-slate-900 border border-slate-200/80 transition group"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
                  <PlusCircle className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold mt-2.5">Add Money</span>
              </button>
            </div>
          </div>

          {/* Security Score Snippet */}
          <div 
            onClick={() => setActiveTab('security')}
            className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between cursor-pointer group"
          >
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-xs font-semibold text-slate-700">Security Score: <strong>92/100</strong></span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-400 group-hover:translate-x-0.5 transition-transform" />
          </div>
        </div>

      </div>

      {/* Grid Row 2: Spending Overview Chart & Categories Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Spending Overview Chart (Spans 2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-slate-900">Spending Overview</h3>
                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 flex items-center gap-1">
                  <TrendingDown className="w-3 h-3" /> -6.4%
                </span>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Monthly spending: <strong className="text-slate-900 font-mono">₹42,580</strong> compared to previous period
              </p>
            </div>

            {/* Timeframe Switcher Tabs */}
            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
              {(['7D', '30D', '6M', '1Y'] as const).map(tf => (
                <button
                  key={tf}
                  onClick={() => setSpendingTimeframe(tf)}
                  className={`px-3 py-1 rounded-lg transition ${
                    spendingTimeframe === tf 
                      ? 'bg-white text-blue-600 shadow-2xs font-bold' 
                      : 'hover:text-slate-900'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          {/* Recharts Area Chart */}
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlySpendingChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D4ED8" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#1D4ED8" stopOpacity={0.0}/>
                  </linearGradient>
                  <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.25}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(val) => `₹${val/1000}k`} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', color: '#fff', fontSize: '12px' }}
                  formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']}
                />
                <Area type="monotone" dataKey="spending" name="Spending" stroke="#1D4ED8" strokeWidth={3} fillOpacity={1} fill="url(#spendingGradient)" />
                <Area type="monotone" dataKey="income" name="Income" stroke="#10B981" strokeWidth={2} strokeDasharray="4 4" fillOpacity={1} fill="url(#incomeGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Category Spending Breakdown Donut Chart */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-bold text-slate-900">Categories</h3>
              <button onClick={() => setActiveTab('analytics')} className="text-xs font-semibold text-blue-600 hover:text-blue-800">
                View All →
              </button>
            </div>
            <p className="text-xs text-slate-500 mb-4">Breakdown of ₹42,580 monthly expenses</p>

            {/* Donut Chart */}
            <div className="h-40 relative flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryBreakdownData}
                    cx="50%"
                    cy="50%"
                    innerRadius={45}
                    outerRadius={65}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {categoryBreakdownData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Spent']} />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                <span className="text-[10px] text-slate-400 font-semibold uppercase">Top Category</span>
                <span className="text-sm font-bold text-slate-900">Food (30%)</span>
              </div>
            </div>

            {/* Category List */}
            <div className="space-y-2 mt-4 max-h-44 overflow-y-auto pr-1">
              {categoryBreakdownData.slice(0, 5).map((cat) => (
                <div 
                  key={cat.name}
                  onClick={() => setActiveTab('transactions')}
                  className="flex items-center justify-between p-2 rounded-xl hover:bg-slate-50 cursor-pointer transition text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: cat.color }} />
                    <span className="font-semibold text-slate-800">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-slate-600">₹{cat.value.toLocaleString('en-IN')}</span>
                    <span className="font-bold text-slate-400 text-[11px]">{cat.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Grid Row 3: Recent Transactions & Financial Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Recent Transactions List (Spans 2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base font-bold text-slate-900">Recent Transactions</h3>
              <p className="text-xs text-slate-500 mt-0.5">Your latest activity across accounts</p>
            </div>
            <button 
              onClick={() => setActiveTab('transactions')}
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 hover:underline"
            >
              View all transactions →
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {transactions.slice(0, 5).map(tx => (
              <div 
                key={tx.id}
                onClick={() => setSelectedTransactionDetail(tx)}
                className="py-3.5 flex items-center justify-between hover:bg-slate-50/80 px-2 rounded-2xl cursor-pointer transition group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 group-hover:bg-blue-50 flex items-center justify-center transition">
                    {getTransactionIcon(tx.iconName)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition">{tx.merchant}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span>{tx.category}</span>
                      <span>•</span>
                      <span>{tx.date}, {tx.time}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xs font-extrabold font-mono ${
                    tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-900'
                  }`}>
                    {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                  </span>
                  <div className="mt-0.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      tx.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                      tx.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Financial Insights Card */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="w-5 h-5 text-amber-500" />
              <h3 className="text-base font-bold text-slate-900">Intelligent Insights</h3>
            </div>

            <div className="space-y-3">
              {insights.slice(0, 2).map(ins => (
                <div 
                  key={ins.id}
                  className={`p-4 rounded-2xl border transition ${
                    ins.impact === 'warning' ? 'bg-amber-50/60 border-amber-200/80 text-amber-950' :
                    'bg-emerald-50/60 border-emerald-200/80 text-emerald-950'
                  }`}
                >
                  <h4 className="text-xs font-bold flex items-center justify-between">
                    <span>{ins.title}</span>
                    <span className="text-[10px] font-semibold opacity-75 uppercase">{ins.category}</span>
                  </h4>
                  <p className="text-xs mt-1.5 opacity-90 leading-relaxed">{ins.description}</p>
                  {ins.actionText && (
                    <button
                      onClick={() => ins.actionTab && setActiveTab(ins.actionTab)}
                      className="mt-2.5 text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 transition"
                    >
                      <span>{ins.actionText}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <button
            onClick={() => setActiveTab('insights')}
            className="mt-4 w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition text-center"
          >
            Explore all 4 insights →
          </button>
        </div>

      </div>

    </div>
  );
};
