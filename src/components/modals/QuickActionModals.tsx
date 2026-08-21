import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import type { Transaction } from '../../types/bank';
import { X, ArrowDownCircle, Receipt as BillIcon, PlusCircle, Printer, ShieldCheck } from 'lucide-react';

export const QuickActionModals: React.FC = () => {
  const {
    isRequestMoneyOpen,
    setIsRequestMoneyOpen,
    isPayBillOpen,
    setIsPayBillOpen,
    isAddMoneyOpen,
    setIsAddMoneyOpen,
    selectedReceipt,
    setSelectedReceipt,
    executeAddMoney,
    executePayBill,
    addToast
  } = useBank();

  // Request state
  const [reqPayer, setReqPayer] = useState('');
  const [reqAmount, setReqAmount] = useState('1500');
  const [reqNote, setReqNote] = useState('');

  // Bill state
  const [billerName, setBillerName] = useState('Tata Power Electricity');
  const [billCategory, setBillCategory] = useState<Transaction['category']>('Bills');
  const [billAmount, setBillAmount] = useState('2340');

  // Add Money state
  const [addAmount, setAddAmount] = useState('10000');
  const [addSource, setAddSource] = useState('HDFC Bank Account (..9812)');

  const handleRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('info', 'Payment Request Sent', `Requested ₹${parseFloat(reqAmount).toLocaleString('en-IN')} from ${reqPayer}`);
    setIsRequestMoneyOpen(false);
    setReqPayer('');
  };

  const handlePayBillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executePayBill(billerName, billCategory, parseFloat(billAmount));
    setIsPayBillOpen(false);
  };

  const handleAddMoneySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    executeAddMoney(parseFloat(addAmount), addSource);
    setIsAddMoneyOpen(false);
  };

  return (
    <>
      {/* REQUEST MONEY MODAL */}
      {isRequestMoneyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsRequestMoneyOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <ArrowDownCircle className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900">Request Money</h3>
              </div>
              <button onClick={() => setIsRequestMoneyOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleRequestSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Request From (UPI ID / Mobile)</label>
                <input required type="text" value={reqPayer} onChange={e => setReqPayer(e.target.value)} placeholder="ananya@hdfcbank" className="w-full px-3 py-2 rounded-xl border" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Amount (₹)</label>
                <input required type="number" value={reqAmount} onChange={e => setReqAmount(e.target.value)} className="w-full px-3 py-2 rounded-xl border font-mono text-sm font-bold" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Note (Optional)</label>
                <input type="text" value={reqNote} onChange={e => setReqNote(e.target.value)} placeholder="Dinner bill split" className="w-full px-3 py-2 rounded-xl border" />
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700 transition">
                Send Payment Request
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PAY BILLS MODAL */}
      {isPayBillOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsPayBillOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <BillIcon className="w-5 h-5 text-purple-600" />
                <h3 className="font-bold text-slate-900">Pay Utility Bill</h3>
              </div>
              <button onClick={() => setIsPayBillOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handlePayBillSubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Biller Name</label>
                <input required type="text" value={billerName} onChange={e => setBillerName(e.target.value)} className="w-full px-3 py-2 rounded-xl border" />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Category</label>
                  <select value={billCategory} onChange={e => setBillCategory(e.target.value as any)} className="w-full px-3 py-2 rounded-xl border">
                    <option value="Bills">Electricity / Gas</option>
                    <option value="Entertainment">Broadband / DTH</option>
                    <option value="Healthcare">Insurance</option>
                  </select>
                </div>
                <div>
                  <label className="font-bold text-slate-700 block mb-1">Amount (₹)</label>
                  <input required type="number" value={billAmount} onChange={e => setBillAmount(e.target.value)} className="w-full px-3 py-2 rounded-xl border font-mono font-bold" />
                </div>
              </div>
              <button type="submit" className="w-full py-2.5 rounded-xl bg-purple-600 text-white font-bold hover:bg-purple-700 transition">
                Pay Bill Now
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ADD MONEY MODAL */}
      {isAddMoneyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setIsAddMoneyOpen(false)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <PlusCircle className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900">Add Money to NexaBank</h3>
              </div>
              <button onClick={() => setIsAddMoneyOpen(false)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>
            <form onSubmit={handleAddMoneySubmit} className="space-y-3 text-xs">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Enter Deposit Amount (₹)</label>
                <input required type="number" value={addAmount} onChange={e => setAddAmount(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border text-base font-mono font-extrabold" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Payment Method / Source Account</label>
                <select value={addSource} onChange={e => setAddSource(e.target.value)} className="w-full px-3 py-2.5 rounded-xl border">
                  <option>HDFC Bank Account (..9812)</option>
                  <option>ICICI Bank Debit Card (..4410)</option>
                  <option>NetBanking Corporate</option>
                </select>
              </div>
              <button type="submit" className="w-full py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition shadow-md">
                Confirm Top-Up
              </button>
            </form>
          </div>
        </div>
      )}

      {/* PRINTABLE RECEIPT MODAL */}
      {selectedReceipt && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelectedReceipt(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600" />
                <h3 className="font-bold text-slate-900">Official Payment Receipt</h3>
              </div>
              <button onClick={() => setSelectedReceipt(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-3 font-mono">
              <div className="text-center pb-3 border-b border-dashed border-slate-300">
                <h4 className="font-sans font-bold text-slate-900 text-base">NexaBank Digital</h4>
                <p className="text-[10px] text-slate-500 font-sans">Transaction Reference Slip</p>
              </div>
              <div className="flex justify-between"><span>Ref ID:</span><strong>{selectedReceipt.reference}</strong></div>
              <div className="flex justify-between"><span>Merchant:</span><strong className="font-sans">{selectedReceipt.merchant}</strong></div>
              <div className="flex justify-between"><span>Date/Time:</span><span>{selectedReceipt.date}, {selectedReceipt.time}</span></div>
              <div className="flex justify-between"><span>Category:</span><span>{selectedReceipt.category}</span></div>
              <div className="flex justify-between"><span>Payment Method:</span><span className="font-sans">{selectedReceipt.paymentMethod}</span></div>
              <div className="flex justify-between pt-2 border-t text-sm font-sans font-extrabold text-slate-900">
                <span>Amount Paid:</span>
                <span className="text-emerald-700">₹{selectedReceipt.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
              </div>
            </div>

            <div className="flex gap-2">
              <button onClick={() => window.print()} className="flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs">
                <Printer className="w-4 h-4" />
                <span>Print Receipt</span>
              </button>
              <button onClick={() => setSelectedReceipt(null)} className="px-4 py-2.5 rounded-xl border text-xs font-bold text-slate-700">
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
