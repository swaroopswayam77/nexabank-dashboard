import React from 'react';
import { useBank } from '../../context/BankContext';
import { Plus, Clock } from 'lucide-react';

export const LoansView: React.FC = () => {
  const { loans, loanApplications, setIsLoanModalOpen } = useBank();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Loans & Credit Line</h1>
          <p className="text-xs text-slate-500 mt-1">Manage active borrowing, track EMI schedules, and request pre-approved credit.</p>
        </div>
        <button
          onClick={() => setIsLoanModalOpen(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Apply for a Loan</span>
        </button>
      </div>

      {/* Active Loans Grid */}
      <div className="space-y-4">
        <h3 className="text-base font-bold text-slate-900">Active Borrowings</h3>

        {loans.map(loan => (
          <div key={loan.id} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b pb-4">
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 uppercase">
                  {loan.status}
                </span>
                <h2 className="text-lg font-extrabold text-slate-900 mt-1">{loan.name}</h2>
                <p className="text-xs text-slate-500 font-mono">ID: {loan.id}</p>
              </div>

              <div className="text-right">
                <span className="text-xs text-slate-500 block">Next EMI Due ({loan.nextDueDate})</span>
                <span className="text-xl font-extrabold font-mono text-slate-900">
                  ₹{loan.emiAmount.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Loan Details Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-50 border">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Outstanding Amount</span>
                <span className="font-mono font-extrabold text-slate-900 text-sm mt-0.5 block">
                  ₹{loan.outstandingAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Interest Rate</span>
                <span className="font-mono font-extrabold text-emerald-600 text-sm mt-0.5 block">
                  {loan.interestRate}% p.a.
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Original Amount</span>
                <span className="font-mono font-extrabold text-slate-900 text-sm mt-0.5 block">
                  ₹{loan.loanAmount.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-50 border">
                <span className="text-slate-400 block text-[10px] uppercase font-bold">Term Duration</span>
                <span className="font-semibold text-slate-800 text-sm mt-0.5 block">
                  {loan.termMonths} Months
                </span>
              </div>
            </div>

            {/* Repayment Progress Visualization Bar */}
            <div className="space-y-1.5 pt-2">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 font-medium">Repayment Progress</span>
                <span className="font-bold text-slate-900">{loan.paidPercentage}% Paid Off</span>
              </div>
              <div className="w-full h-3 rounded-full bg-slate-100 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full"
                  style={{ width: `${loan.paidPercentage}%` }}
                />
              </div>
            </div>

          </div>
        ))}
      </div>

      {/* Loan Applications Tracker */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Submitted Loan Applications</h3>

        <div className="divide-y divide-slate-100">
          {loanApplications.map(app => (
            <div key={app.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900">{app.purpose}</h4>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">Application ID: {app.id} • Submitted {app.submittedDate}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <span className="font-mono font-bold text-slate-900 text-sm">
                  ₹{app.loanAmount.toLocaleString('en-IN')}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">
                  {app.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};
