import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { X, AlertCircle, AlertTriangle, FileText } from 'lucide-react';

export const TransactionDetailModal: React.FC = () => {
  const { 
    selectedTransactionDetail, 
    setSelectedTransactionDetail, 
    setSelectedReceipt,
    addToast 
  } = useBank();

  const [isReporting, setIsReporting] = useState(false);
  const [reportReason, setReportReason] = useState('Incorrect amount billed');

  if (!selectedTransactionDetail) return null;

  const tx = selectedTransactionDetail;

  const handleReportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('warning', 'Problem Reported', `Ticket ref #TK-${Math.floor(1000 + Math.random() * 9000)} created for ${tx.reference}`);
    setIsReporting(false);
    setSelectedTransactionDetail(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={() => setSelectedTransactionDetail(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs animate-fade-in" />
      
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-5">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3">
          <div>
            <h3 className="font-extrabold text-slate-900 text-lg">Transaction Details</h3>
            <p className="text-xs text-slate-500 font-mono">Ref: {tx.reference}</p>
          </div>
          <button onClick={() => setSelectedTransactionDetail(null)} className="p-1.5 rounded-xl hover:bg-slate-100 text-slate-400">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Merchant & Amount Hero */}
        <div className="text-center py-4 bg-slate-50 rounded-2xl border border-slate-200/80">
          <h4 className="text-sm font-bold text-slate-800">{tx.merchant}</h4>
          <div className="text-3xl font-extrabold font-mono mt-1 text-slate-900">
            {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
          </div>
          <div className="mt-2 flex items-center justify-center gap-2">
            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
              tx.status === 'Completed' ? 'bg-emerald-100 text-emerald-800' :
              tx.status === 'Pending' ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
            }`}>
              {tx.status}
            </span>
            <span className="text-xs text-slate-500 font-medium">{tx.category}</span>
          </div>
        </div>

        {/* Details Grid */}
        {!isReporting ? (
          <>
            <div className="space-y-2.5 text-xs">
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Date & Time</span>
                <span className="font-semibold text-slate-800">{tx.date}, {tx.time}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Payment Channel</span>
                <span className="font-semibold text-slate-800">{tx.paymentMethod}</span>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-100">
                <span className="text-slate-500">Category</span>
                <span className="font-semibold text-slate-800">{tx.category}</span>
              </div>
              {tx.note && (
                <div className="flex justify-between py-1 border-b border-slate-100">
                  <span className="text-slate-500">Note</span>
                  <span className="font-semibold text-slate-800">{tx.note}</span>
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => {
                  setSelectedReceipt(tx);
                  setSelectedTransactionDetail(null);
                }}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 font-bold text-xs"
              >
                <FileText className="w-4 h-4 text-blue-600" />
                <span>View Receipt</span>
              </button>

              <button
                onClick={() => setIsReporting(true)}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs"
              >
                <AlertCircle className="w-4 h-4 text-rose-600" />
                <span>Report a Problem</span>
              </button>
            </div>
          </>
        ) : (
          /* Report Form */
          <form onSubmit={handleReportSubmit} className="space-y-3 bg-rose-50/50 p-4 rounded-2xl border border-rose-200 text-xs">
            <h4 className="font-bold text-rose-900 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Report Issue with {tx.reference}</span>
            </h4>
            <div>
              <label className="font-bold text-slate-700 block mb-1">Issue Type</label>
              <select 
                value={reportReason} 
                onChange={e => setReportReason(e.target.value)} 
                className="w-full p-2 bg-white rounded-xl border border-slate-200"
              >
                <option>Incorrect amount billed</option>
                <option>Unrecognized transaction</option>
                <option>Paid twice / Duplicate charge</option>
                <option>Merchant did not deliver service</option>
              </select>
            </div>
            <div className="flex gap-2 pt-2">
              <button 
                type="button" 
                onClick={() => setIsReporting(false)} 
                className="flex-1 py-2 rounded-xl bg-white border text-slate-700 font-bold"
              >
                Cancel
              </button>
              <button 
                type="submit" 
                className="flex-1 py-2 rounded-xl bg-rose-600 text-white font-bold hover:bg-rose-700"
              >
                Submit Ticket
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
