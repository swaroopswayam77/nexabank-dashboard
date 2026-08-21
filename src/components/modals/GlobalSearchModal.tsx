import React, { useState, useEffect } from 'react';
import { useBank } from '../../context/BankContext';
import { Search, X, Receipt, CreditCard, Building2, TrendingUp, Send, ShieldCheck, ArrowRight } from 'lucide-react';
import type { NavigationTab } from '../../types/bank';

export const GlobalSearchModal: React.FC = () => {
  const { 
    isSearchModalOpen, 
    setIsSearchModalOpen, 
    transactions, 
    cards, 
    investments,
    setActiveTab,
    setSelectedTransactionDetail
  } = useBank();

  const [query, setQuery] = useState('');

  // Keyboard shortcut listener Ctrl + K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchModalOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchModalOpen]);

  if (!isSearchModalOpen) return null;

  const lowerQuery = query.toLowerCase();

  const filteredTx = query ? transactions.filter(t => 
    t.merchant.toLowerCase().includes(lowerQuery) || t.reference.toLowerCase().includes(lowerQuery)
  ) : [];

  const filteredCards = query ? cards.filter(c => 
    c.name.toLowerCase().includes(lowerQuery) || c.maskedNumber.includes(lowerQuery)
  ) : [];

  const filteredInvestments = query ? investments.filter(i => 
    i.name.toLowerCase().includes(lowerQuery) || i.category.toLowerCase().includes(lowerQuery)
  ) : [];

  const handleNavigate = (tab: NavigationTab) => {
    setActiveTab(tab);
    setIsSearchModalOpen(false);
    setQuery('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4">
      <div 
        onClick={() => setIsSearchModalOpen(false)} 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs animate-fade-in" 
      />

      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 animate-fade-in flex flex-col max-h-[80vh]">
        
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-blue-600 shrink-0" />
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Type to search transactions, cards, investments..."
            className="w-full bg-transparent text-sm font-medium text-slate-900 focus:outline-none"
            autoFocus
          />
          <button onClick={() => setIsSearchModalOpen(false)}>
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>

        {/* Results Body */}
        <div className="p-4 overflow-y-auto space-y-4 text-xs">
          
          {!query ? (
            <div className="space-y-3">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">Quick Jump</span>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: 'Payments', tab: 'payments' as NavigationTab, icon: Send },
                  { label: 'Transactions', tab: 'transactions' as NavigationTab, icon: Receipt },
                  { label: 'Cards', tab: 'cards' as NavigationTab, icon: CreditCard },
                  { label: 'Loans', tab: 'loans' as NavigationTab, icon: Building2 },
                  { label: 'Investments', tab: 'investments' as NavigationTab, icon: TrendingUp },
                  { label: 'Security', tab: 'security' as NavigationTab, icon: ShieldCheck },
                ].map(item => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.label}
                      onClick={() => handleNavigate(item.tab)}
                      className="p-3 rounded-2xl border border-slate-100 hover:border-blue-500 bg-slate-50 hover:bg-blue-50/50 flex items-center justify-between transition"
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 text-blue-600" />
                        <span className="font-bold text-slate-800">{item.label}</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              
              {/* Transactions Matches */}
              {filteredTx.length > 0 && (
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Transactions</h4>
                  <div className="space-y-1">
                    {filteredTx.slice(0, 3).map(tx => (
                      <div
                        key={tx.id}
                        onClick={() => {
                          setSelectedTransactionDetail(tx);
                          setIsSearchModalOpen(false);
                        }}
                        className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                      >
                        <div>
                          <p className="font-bold text-slate-900">{tx.merchant}</p>
                          <p className="text-[10px] text-slate-400">{tx.date} • {tx.category}</p>
                        </div>
                        <span className="font-mono font-bold">₹{tx.amount.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Cards Matches */}
              {filteredCards.length > 0 && (
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Cards</h4>
                  <div className="space-y-1">
                    {filteredCards.map(c => (
                      <div
                        key={c.id}
                        onClick={() => handleNavigate('cards')}
                        className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                      >
                        <span className="font-bold text-slate-900">{c.name}</span>
                        <span className="font-mono text-slate-500">{c.maskedNumber}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Investment Matches */}
              {filteredInvestments.length > 0 && (
                <div>
                  <h4 className="font-bold text-slate-400 uppercase tracking-wider mb-2">Investments</h4>
                  <div className="space-y-1">
                    {filteredInvestments.map(i => (
                      <div
                        key={i.id}
                        onClick={() => handleNavigate('investments')}
                        className="p-2.5 rounded-xl hover:bg-slate-50 flex items-center justify-between cursor-pointer"
                      >
                        <span className="font-bold text-slate-900">{i.name}</span>
                        <span className="font-mono font-bold text-emerald-600">₹{i.currentValue.toLocaleString('en-IN')}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {filteredTx.length === 0 && filteredCards.length === 0 && filteredInvestments.length === 0 && (
                <div className="p-8 text-center text-slate-400">
                  No matching results for "{query}"
                </div>
              )}

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
