import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { X, Lock, Key } from 'lucide-react';

export const CardModals: React.FC = () => {
  const { 
    selectedCardForLimit, 
    setSelectedCardForLimit, 
    selectedCardForPin, 
    setSelectedCardForPin, 
    updateCardLimit,
    addToast 
  } = useBank();

  const [limit, setLimit] = useState<number>(selectedCardForLimit?.spendingLimit || 150000);
  const [pin, setPin] = useState('4821');
  const [showPin, setShowPin] = useState(false);

  return (
    <>
      {/* SPENDING LIMIT MODAL */}
      {selectedCardForLimit && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelectedCardForLimit(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-600" />
                <h3 className="font-bold text-slate-900">Set Monthly Spending Limit</h3>
              </div>
              <button onClick={() => setSelectedCardForLimit(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <div className="space-y-4 text-xs">
              <p className="text-slate-500">
                Adjust monthly maximum limit for <strong>{selectedCardForLimit.name}</strong> ({selectedCardForLimit.maskedNumber})
              </p>

              <div className="text-center py-4 bg-slate-50 rounded-2xl border">
                <span className="text-[10px] text-slate-400 font-bold uppercase">New Monthly Limit</span>
                <div className="text-3xl font-extrabold font-mono text-slate-900 mt-1">
                  ₹{limit.toLocaleString('en-IN')}
                </div>
              </div>

              <input 
                type="range"
                min="10000"
                max="500000"
                step="5000"
                value={limit}
                onChange={e => setLimit(Number(e.target.value))}
                className="w-full accent-blue-600 cursor-pointer"
              />

              <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                <span>₹10,000</span>
                <span>₹5,00,000</span>
              </div>

              <button
                onClick={() => {
                  updateCardLimit(selectedCardForLimit.id, limit);
                  setSelectedCardForLimit(null);
                }}
                className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition"
              >
                Save New Limit
              </button>
            </div>
          </div>
        </div>
      )}

      {/* PIN SETTINGS MODAL */}
      {selectedCardForPin && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div onClick={() => setSelectedCardForPin(null)} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs" />
          <div className="relative w-full max-w-md bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div className="flex items-center gap-2">
                <Key className="w-5 h-5 text-amber-600" />
                <h3 className="font-bold text-slate-900">ATM PIN & Security</h3>
              </div>
              <button onClick={() => setSelectedCardForPin(null)}><X className="w-5 h-5 text-slate-400" /></button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 flex items-center justify-between">
                <div>
                  <p className="font-bold">Current Card PIN</p>
                  <p className="font-mono text-lg font-bold mt-1">
                    {showPin ? pin : '••••'}
                  </p>
                </div>
                <button 
                  onClick={() => setShowPin(!showPin)}
                  className="px-3 py-1 bg-white rounded-lg border border-amber-300 font-bold text-[11px]"
                >
                  {showPin ? 'Hide PIN' : 'View PIN'}
                </button>
              </div>

              <div>
                <label className="font-bold text-slate-700 block mb-1">Set New 4-Digit PIN</label>
                <input 
                  type="password"
                  maxLength={4}
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border font-mono text-center text-lg font-bold"
                />
              </div>

              <button
                onClick={() => {
                  addToast('success', 'PIN Updated', 'Your 4-digit ATM PIN was securely updated.');
                  setSelectedCardForPin(null);
                }}
                className="w-full py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition"
              >
                Update PIN Code
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
