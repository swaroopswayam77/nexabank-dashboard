import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { X, TrendingUp } from 'lucide-react';

export const BuyInvestmentModal: React.FC = () => {
  const { selectedInvestmentForBuy, setSelectedInvestmentForBuy, buyInvestment, user } = useBank();
  const [amount, setAmount] = useState('10000');

  if (!selectedInvestmentForBuy) return null;

  const item = selectedInvestmentForBuy;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    buyInvestment(item.id, parseFloat(amount));
    setSelectedInvestmentForBuy(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={() => setSelectedInvestmentForBuy(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-900">Invest in {item.name}</h3>
          </div>
          <button onClick={() => setSelectedInvestmentForBuy(null)}><X className="w-5 h-5 text-slate-400" /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200">
            <span className="text-[10px] text-emerald-800 uppercase font-bold">Current Portfolio Holdings</span>
            <div className="text-base font-extrabold font-mono text-emerald-950 mt-0.5">
              ₹{item.currentValue.toLocaleString('en-IN')} ({item.returnPercentage >= 0 ? '+' : ''}{item.returnPercentage}%)
            </div>
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Investment Amount (₹)</label>
            <input 
              type="number" 
              required
              min="500"
              value={amount}
              onChange={e => setAmount(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border text-base font-mono font-extrabold"
            />
            <p className="text-[11px] text-slate-500 mt-1">
              Available liquid balance: <strong className="font-mono text-slate-800">₹{user.totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md transition"
          >
            Confirm Lump-Sum Investment
          </button>
        </form>
      </div>
    </div>
  );
};
