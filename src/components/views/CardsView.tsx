import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import type { BankCard } from '../../types/bank';
import { 
  Eye, 
  EyeOff, 
  Snowflake, 
  Lock, 
  Key, 
  Wallet, 
  Plus
} from 'lucide-react';

export const CardsView: React.FC = () => {
  const { 
    cards, 
    toggleCardFreeze, 
    setSelectedCardForLimit, 
    setSelectedCardForPin, 
    addToast 
  } = useBank();

  const [visibleCardNumbers, setVisibleCardNumbers] = useState<Record<string, boolean>>({});

  const toggleShowNumber = (cardId: string) => {
    setVisibleCardNumbers(prev => ({ ...prev, [cardId]: !prev[cardId] }));
  };

  const getCardBgClass = (theme: BankCard['theme']) => {
    if (theme === 'gold') return 'bank-card-gradient-gold';
    if (theme === 'emerald') return 'bank-card-gradient-emerald';
    return 'bank-card-gradient-primary';
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Digital & Physical Cards</h1>
          <p className="text-xs text-slate-500 mt-1">Instant controls, card freeze, spending limits and contactless settings.</p>
        </div>
        <button
          onClick={() => addToast('info', 'New Card Requested', 'Card application submitted. Approval in 2-4 hours.')}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition"
        >
          <Plus className="w-4 h-4" />
          <span>Apply for New Card</span>
        </button>
      </div>

      {/* Cards List Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {cards.map(card => {
          const isFrozen = card.status === 'frozen';
          const isNumberVisible = visibleCardNumbers[card.id];

          return (
            <div key={card.id} className="space-y-4">
              
              {/* Digital Card Visual Component */}
              <div className={`relative rounded-3xl p-6 text-white shadow-xl min-h-[220px] flex flex-col justify-between overflow-hidden transition-all duration-300 ${getCardBgClass(card.theme)} ${isFrozen ? 'opacity-75 grayscale-30' : ''}`}>
                
                {/* Background Pattern Elements */}
                <div className="absolute top-0 right-0 w-48 h-48 bg-white/5 rounded-full blur-xl pointer-events-none" />
                
                {/* FROZEN OVERLAY BANNER */}
                {isFrozen && (
                  <div className="absolute inset-0 bg-slate-950/70 backdrop-blur-xs z-20 flex flex-col items-center justify-center text-center p-4">
                    <Snowflake className="w-10 h-10 text-cyan-300 animate-pulse" />
                    <span className="font-extrabold text-sm tracking-widest text-cyan-200 mt-2 uppercase">CARD FROZEN</span>
                    <p className="text-[11px] text-cyan-100/80 mt-1">All online & contactless payments are disabled</p>
                  </div>
                )}

                {/* Top Row: Card Brand & Contactless Icon */}
                <div className="flex items-center justify-between z-10">
                  <span className="font-bold text-xs tracking-wider opacity-90">{card.name}</span>
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => toggleShowNumber(card.id)}
                      className="p-1 rounded-lg hover:bg-white/10 text-slate-300 transition"
                      title={isNumberVisible ? "Hide Card Number" : "Show Card Number"}
                    >
                      {isNumberVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4 text-emerald-300" />}
                    </button>
                    <span className="text-xs font-bold uppercase font-mono px-2 py-0.5 rounded bg-white/15">
                      {card.type}
                    </span>
                  </div>
                </div>

                {/* Card Number */}
                <div className="my-4 z-10">
                  <p className="text-xs text-slate-300 uppercase tracking-widest mb-1">Card Number</p>
                  <p className="text-xl sm:text-2xl font-extrabold tracking-widest font-mono text-white">
                    {isNumberVisible ? card.cardNumber : card.maskedNumber}
                  </p>
                </div>

                {/* Bottom Row: Cardholder & Expiry */}
                <div className="flex items-center justify-between text-xs z-10 pt-2 border-t border-white/15">
                  <div>
                    <p className="text-[10px] text-slate-300 uppercase tracking-wider">Cardholder</p>
                    <p className="font-bold tracking-wide text-white">{card.cardholder}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] text-slate-300 uppercase tracking-wider">Expires / CVV</p>
                    <p className="font-mono font-bold text-white">{card.expiry} • {card.cvv}</p>
                  </div>
                </div>

              </div>

              {/* Card Controls & Settings */}
              <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs space-y-3 text-xs">
                
                {/* Spending Progress Bar */}
                <div className="space-y-1.5 pb-2 border-b border-slate-100">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-medium">Spent this month</span>
                    <span className="font-mono font-bold text-slate-800">
                      ₹{card.currentSpent.toLocaleString('en-IN')} / ₹{card.spendingLimit.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-100 overflow-hidden">
                    <div 
                      className="h-full bg-blue-600 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (card.currentSpent / card.spendingLimit) * 100)}%` }}
                    />
                  </div>
                </div>

                {/* Action Buttons Grid */}
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => toggleCardFreeze(card.id)}
                    className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold transition ${
                      isFrozen 
                        ? 'bg-emerald-50 text-emerald-700 border border-emerald-200 hover:bg-emerald-100' 
                        : 'bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100'
                    }`}
                  >
                    <Snowflake className="w-4 h-4" />
                    <span>{isFrozen ? 'Unfreeze Card' : 'Freeze Card'}</span>
                  </button>

                  <button
                    onClick={() => setSelectedCardForLimit(card)}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold transition"
                  >
                    <Lock className="w-4 h-4 text-blue-600" />
                    <span>Set Limit</span>
                  </button>

                  <button
                    onClick={() => setSelectedCardForPin(card)}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold transition"
                  >
                    <Key className="w-4 h-4 text-amber-600" />
                    <span>View PIN</span>
                  </button>

                  <button
                    onClick={() => addToast('info', 'Apple/Google Wallet', `${card.name} added to digital wallet!`)}
                    className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200 text-slate-700 font-bold transition"
                  >
                    <Wallet className="w-4 h-4 text-purple-600" />
                    <span>Add to Wallet</span>
                  </button>
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
};
