import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, LineChart, Line } from 'recharts';
import { monthlySpendingChartData } from '../../data/mockData';

export const AnalyticsView: React.FC = () => {

  const cashFlowData = [
    { month: 'Mar', net: 16800 },
    { month: 'Apr', net: 19900 },
    { month: 'May', net: 16800 },
    { month: 'Jun', net: 21100 },
    { month: 'Jul', net: 19500 },
    { month: 'Aug', net: 22420 },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Financial Health Analytics</h1>
        <p className="text-xs text-slate-500 mt-1">Deep-dive financial breakdown, cash flow analysis, and savings velocity metrics.</p>
      </div>

      {/* Analytics KPI Row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Avg Monthly Income</span>
          <span className="text-xl font-extrabold font-mono text-emerald-600 mt-1 block">₹65,000</span>
          <span className="text-[10px] text-slate-500">Regular salary deposit</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Avg Monthly Spend</span>
          <span className="text-xl font-extrabold font-mono text-slate-900 mt-1 block">₹42,580</span>
          <span className="text-[10px] text-emerald-600 font-bold">-6.4% from last month</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Net Savings Velocity</span>
          <span className="text-xl font-extrabold font-mono text-blue-600 mt-1 block">₹22,420/mo</span>
          <span className="text-[10px] text-slate-500">Net surplus saved</span>
        </div>

        <div className="p-5 rounded-3xl bg-white border border-slate-200/80 shadow-xs">
          <span className="text-[10px] text-slate-400 font-bold uppercase block">Savings Rate Target</span>
          <span className="text-xl font-extrabold font-mono text-purple-600 mt-1 block">34.5%</span>
          <span className="text-[10px] text-purple-600 font-bold">Goal: 30.0% (Exceeded)</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Income vs Expense Bar Chart */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Income vs Expense Stack</h3>
            <p className="text-xs text-slate-500 mt-0.5">Comparing monthly deposits vs outflow</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySpendingChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `₹${v/1000}k`} />
                <Tooltip formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Amount']} />
                <Legend />
                <Bar dataKey="income" name="Income" fill="#10B981" radius={[6, 6, 0, 0]} />
                <Bar dataKey="spending" name="Expense" fill="#1D4ED8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Net Cash Flow Curve */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">Net Surplus Cash Flow</h3>
            <p className="text-xs text-slate-500 mt-0.5">Monthly unspent retained liquidity</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={cashFlowData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} axisLine={false} tickFormatter={v => `₹${v/1000}k`} />
                <Tooltip formatter={(value: any) => [`₹${Number(value).toLocaleString('en-IN')}`, 'Net Retained Surplus']} />
                <Line type="monotone" dataKey="net" stroke="#8B5CF6" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
