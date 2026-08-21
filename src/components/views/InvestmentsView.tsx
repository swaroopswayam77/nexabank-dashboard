import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { ArrowUpRight, Plus } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';
import { investmentAllocationData } from '../../data/mockData';

export const InvestmentsView: React.FC = () => {
  const { investments, setSelectedInvestmentForBuy, addToast } = useBank();
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '6M' | '1Y' | '5Y'>('1M');

  const performanceData = [
    { period: '1 Aug', value: 433720 },
    { period: '5 Aug', value: 441000 },
    { period: '10 Aug', value: 458900 },
    { period: '15 Aug', value: 469200 },
    { period: '20 Aug', value: 482340 },
  ];

  const totalValue = investments.reduce((acc, inv) => acc + inv.currentValue, 0);
  const totalInvested = investments.reduce((acc, inv) => acc + inv.investedAmount, 0);
  const totalReturns = totalValue - totalInvested;
  const overallReturnPct = ((totalReturns / totalInvested) * 100).toFixed(1);

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Investments & Wealth</h1>
          <p className="text-xs text-slate-500 mt-1">Multi-asset portfolio across Index Mutual Funds, Stocks, Gold Bonds and ETFs.</p>
        </div>
        <button
          onClick={() => addToast('info', 'SIP Configurator', 'Auto-SIP deduction active for 1st of every month.')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Start New SIP</span>
        </button>
      </div>

      {/* Hero Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bank-card-gradient-emerald text-white shadow-xl flex flex-col justify-between min-h-[140px]">
          <span className="text-xs text-emerald-200 uppercase font-bold tracking-wider">Total Portfolio Value</span>
          <div className="text-3xl sm:text-4xl font-extrabold font-mono tracking-tight my-2">
            ₹{totalValue.toLocaleString('en-IN')}
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-200">
            <ArrowUpRight className="w-4 h-4" />
            <span>Today's Gain: +₹6,240 (+1.31%)</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between min-h-[140px]">
          <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Total Returns</span>
          <div className="text-3xl font-extrabold font-mono text-emerald-600 my-2">
            +₹{totalReturns.toLocaleString('en-IN')}
          </div>
          <div className="text-xs font-bold text-slate-700">
            Overall Profitability: <span className="text-emerald-600 font-mono">+{overallReturnPct}%</span>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between min-h-[140px]">
          <span className="text-xs text-slate-500 uppercase font-bold tracking-wider">Total Capital Invested</span>
          <div className="text-3xl font-extrabold font-mono text-slate-900 my-2">
            ₹{totalInvested.toLocaleString('en-IN')}
          </div>
          <div className="text-xs text-slate-500">
            Across 4 diversified fund baskets
          </div>
        </div>
      </div>

      {/* Charts Row: Performance Chart & Allocation Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Performance Chart */}
        <div className="lg:col-span-2 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="text-base font-bold text-slate-900">Portfolio Growth Curve</h3>
              <p className="text-xs text-slate-500 mt-0.5">Historical valuation track record</p>
            </div>
            
            <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs font-semibold text-slate-600">
              {(['1D', '1W', '1M', '6M', '1Y', '5Y'] as const).map(tf => (
                <button
                  key={tf}
                  onClick={() => setTimeframe(tf)}
                  className={`px-2.5 py-1 rounded-lg transition ${
                    timeframe === tf ? 'bg-white text-emerald-700 shadow-2xs font-bold' : 'hover:text-slate-900'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="invGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10B981" stopOpacity={0.35}/>
                    <stop offset="95%" stopColor="#10B981" stopOpacity={0.0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="period" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                <Tooltip formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Portfolio Value']} />
                <Area type="monotone" dataKey="value" stroke="#10B981" strokeWidth={3} fillOpacity={1} fill="url(#invGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Allocation Donut Chart */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Asset Allocation</h3>
            <p className="text-xs text-slate-500 mt-0.5">Category distribution</p>

            <div className="h-44 relative flex items-center justify-center my-3">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={investmentAllocationData} cx="50%" cy="50%" innerRadius={45} outerRadius={65} paddingAngle={4} dataKey="value">
                    {investmentAllocationData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(v: any) => [`${v}%`, 'Allocation']} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-2 text-xs">
              {investmentAllocationData.map(item => (
                <div key={item.name} className="flex justify-between items-center p-2 rounded-xl bg-slate-50">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span className="font-bold text-slate-800">{item.name}</span>
                  </div>
                  <span className="font-mono font-bold text-slate-700">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Holdings Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">Holdings & Fund Assets</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {investments.map(item => (
            <div key={item.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 uppercase">
                    {item.category}
                  </span>
                  <h4 className="text-base font-bold text-slate-900 mt-1">{item.name}</h4>
                </div>

                <button
                  onClick={() => setSelectedInvestmentForBuy(item)}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold text-xs transition"
                >
                  + Invest More
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 text-xs pt-2 border-t border-slate-100">
                <div>
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Current Value</span>
                  <span className="font-mono font-extrabold text-slate-900 text-sm mt-0.5 block">
                    ₹{item.currentValue.toLocaleString('en-IN')}
                  </span>
                </div>

                <div>
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Invested</span>
                  <span className="font-mono font-bold text-slate-700 text-xs mt-1 block">
                    ₹{item.investedAmount.toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-slate-400 text-[10px] font-bold uppercase block">Total Gain</span>
                  <span className="font-mono font-extrabold text-emerald-600 text-xs mt-1 block">
                    +₹{item.returns.toLocaleString('en-IN')} (+{item.returnPercentage}%)
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
