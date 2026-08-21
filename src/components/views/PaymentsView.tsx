import React from 'react';
import { useBank } from '../../context/BankContext';
import { 
  Send, 
  ArrowDownCircle, 
  Receipt, 
  PlusCircle, 
  UserPlus, 
  Zap, 
  Smartphone, 
  Wifi, 
  Tv, 
  Flame, 
  Droplet 
} from 'lucide-react';

export const PaymentsView: React.FC = () => {
  const { 
    recipients, 
    setIsSendMoneyOpen, 
    setIsRequestMoneyOpen, 
    setIsPayBillOpen, 
    setIsAddMoneyOpen 
  } = useBank();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
            Payments & Money Transfers
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Instant, zero-fee transfers via IMPS, NEFT & UPI 24/7.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSendMoneyOpen(true)}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition"
          >
            <Send className="w-4 h-4" />
            <span>Send Money Now</span>
          </button>
        </div>
      </div>

      {/* Quick Payment Action Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <button
          onClick={() => setIsSendMoneyOpen(true)}
          className="p-5 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-700 text-white shadow-md hover:scale-[1.02] transition text-left flex flex-col justify-between min-h-[120px]"
        >
          <div className="w-10 h-10 rounded-2xl bg-white/20 flex items-center justify-center">
            <Send className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm">Send Money</h3>
            <p className="text-[11px] text-blue-100 mt-0.5">To bank account or UPI</p>
          </div>
        </button>

        <button
          onClick={() => setIsRequestMoneyOpen(true)}
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-emerald-500 shadow-2xs hover:scale-[1.02] transition text-left flex flex-col justify-between min-h-[120px]"
        >
          <div className="w-10 h-10 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <ArrowDownCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Request Money</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Collect from contacts</p>
          </div>
        </button>

        <button
          onClick={() => setIsPayBillOpen(true)}
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-purple-500 shadow-2xs hover:scale-[1.02] transition text-left flex flex-col justify-between min-h-[120px]"
        >
          <div className="w-10 h-10 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center">
            <Receipt className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Pay Utility Bills</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Electricity, DTH, Water</p>
          </div>
        </button>

        <button
          onClick={() => setIsAddMoneyOpen(true)}
          className="p-5 rounded-3xl bg-white border border-slate-200 hover:border-slate-400 shadow-2xs hover:scale-[1.02] transition text-left flex flex-col justify-between min-h-[120px]"
        >
          <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-800 flex items-center justify-center">
            <PlusCircle className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-slate-900">Add Account Funds</h3>
            <p className="text-[11px] text-slate-500 mt-0.5">Top-up from linked bank</p>
          </div>
        </button>
      </div>

      {/* Saved Beneficiaries Grid */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Saved Beneficiaries</h3>
            <p className="text-xs text-slate-500 mt-0.5">Quick 1-tap repeat transfers</p>
          </div>
          <button 
            onClick={() => setIsSendMoneyOpen(true)}
            className="flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add Beneficiary</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {recipients.map(r => (
            <div 
              key={r.id}
              className="p-4 rounded-2xl border border-slate-200/80 hover:border-blue-500/60 bg-slate-50/50 hover:bg-blue-50/30 transition space-y-3 flex flex-col justify-between"
            >
              <div className="flex items-center gap-3">
                <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-white" />
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{r.name}</h4>
                  <p className="text-[11px] text-slate-500 font-mono">{r.bankName}</p>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-xs">
                <span className="text-[10px] text-slate-400 font-mono">{r.accountNumber}</span>
                <button
                  onClick={() => setIsSendMoneyOpen(true)}
                  className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-[11px] transition"
                >
                  Pay Again
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Popular Utility Biller Grid */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Utility Billers & Services</h3>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {[
            { name: 'Electricity', icon: Zap, color: 'text-amber-500 bg-amber-50' },
            { name: 'Mobile Prepaid', icon: Smartphone, color: 'text-blue-500 bg-blue-50' },
            { name: 'Broadband', icon: Wifi, color: 'text-purple-500 bg-purple-50' },
            { name: 'DTH Cable', icon: Tv, color: 'text-rose-500 bg-rose-50' },
            { name: 'Piped Gas', icon: Flame, color: 'text-orange-500 bg-orange-50' },
            { name: 'Water Supply', icon: Droplet, color: 'text-emerald-500 bg-emerald-50' },
          ].map(biller => {
            const Icon = biller.icon;
            return (
              <button
                key={biller.name}
                onClick={() => setIsPayBillOpen(true)}
                className="p-4 rounded-2xl border border-slate-100 hover:border-slate-300 bg-slate-50/50 hover:bg-white transition flex flex-col items-center justify-center text-center group"
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center mb-2 group-hover:scale-110 transition ${biller.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-bold text-slate-800">{biller.name}</span>
              </button>
            );
          })}
        </div>
      </div>

    </div>
  );
};
