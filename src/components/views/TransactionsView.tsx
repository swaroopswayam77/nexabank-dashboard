import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { Search, Download } from 'lucide-react';

export const TransactionsView: React.FC = () => {
  const { transactions, setSelectedTransactionDetail, addToast } = useBank();

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<'all' | 'debit' | 'credit'>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('All');
  const [maxAmount, setMaxAmount] = useState<number>(70000);

  const categories = ['All', 'Food', 'Shopping', 'Transport', 'Bills', 'Entertainment', 'Healthcare', 'Income', 'Investments', 'Other'];

  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.merchant.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          tx.reference.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          tx.category.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || tx.category === selectedCategory;
    const matchesType = selectedType === 'all' || tx.type === selectedType;
    const matchesStatus = selectedStatus === 'All' || tx.status === selectedStatus;
    const matchesAmount = tx.amount <= maxAmount;

    return matchesSearch && matchesCategory && matchesType && matchesStatus && matchesAmount;
  });

  const handleExportCSV = () => {
    const csvContent = "data:text/csv;charset=utf-8," 
      + ["ID,Merchant,Category,Amount,Type,Status,Date,Reference"].join(",") + "\n"
      + filteredTransactions.map(t => `${t.id},"${t.merchant}",${t.category},${t.amount},${t.type},${t.status},"${t.date}",${t.reference}`).join("\n");
    
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `NexaBank_Transactions_Export_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    addToast('success', 'Export Downloaded', `${filteredTransactions.length} transactions exported to CSV.`);
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Transaction History</h1>
          <p className="text-xs text-slate-500 mt-1">Search, filter, and inspect detailed banking statements.</p>
        </div>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition"
        >
          <Download className="w-4 h-4 text-emerald-400" />
          <span>Export CSV Statement</span>
        </button>
      </div>

      {/* Filter Controls Bar */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
          
          {/* Search */}
          <div className="relative md:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input 
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search by merchant, reference or category..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Category Dropdown */}
          <div>
            <select
              value={selectedCategory}
              onChange={e => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>
          </div>

          {/* Type Dropdown */}
          <div>
            <select
              value={selectedType}
              onChange={e => setSelectedType(e.target.value as any)}
              className="w-full px-3 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 bg-white"
            >
              <option value="all">All Types (Debit & Credit)</option>
              <option value="debit">Debit Only (-)</option>
              <option value="credit">Credit Only (+)</option>
            </select>
          </div>

        </div>

        {/* Sub Filters: Status & Amount Slider */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-slate-100 text-xs">
          
          {/* Status Tabs */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-slate-500 mr-1">Status:</span>
            {['All', 'Completed', 'Pending', 'Failed'].map(st => (
              <button
                key={st}
                onClick={() => setSelectedStatus(st)}
                className={`px-3 py-1 rounded-lg transition ${
                  selectedStatus === st ? 'bg-slate-900 text-white font-bold' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {/* Max Amount Slider */}
          <div className="flex items-center gap-3">
            <span className="font-bold text-slate-500">Max Amount:</span>
            <input 
              type="range"
              min="100"
              max="70000"
              step="500"
              value={maxAmount}
              onChange={e => setMaxAmount(Number(e.target.value))}
              className="w-32 accent-blue-600 cursor-pointer"
            />
            <span className="font-mono font-bold text-slate-800">≤ ₹{maxAmount.toLocaleString('en-IN')}</span>
          </div>

        </div>
      </div>

      {/* Transactions List / Table */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        {filteredTransactions.length === 0 ? (
          <div className="p-12 text-center text-slate-400 space-y-2">
            <p className="text-base font-bold text-slate-700">No transactions found</p>
            <p className="text-xs text-slate-500">Try adjusting your filters or search terms.</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-100">
            {filteredTransactions.map(tx => (
              <div
                key={tx.id}
                onClick={() => setSelectedTransactionDetail(tx)}
                className="p-4 sm:px-6 flex items-center justify-between hover:bg-slate-50/80 cursor-pointer transition group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 group-hover:bg-blue-50 text-slate-700 flex items-center justify-center font-bold text-xs shrink-0">
                    {tx.category.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition">{tx.merchant}</h4>
                    <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                      <span>{tx.category}</span>
                      <span>•</span>
                      <span>{tx.date}, {tx.time}</span>
                      <span className="hidden md:inline">•</span>
                      <span className="hidden md:inline font-mono text-slate-400">{tx.reference}</span>
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <span className={`text-xs sm:text-sm font-extrabold font-mono ${
                    tx.type === 'credit' ? 'text-emerald-600' : 'text-slate-900'
                  }`}>
                    {tx.type === 'credit' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                  </span>
                  <div className="mt-0.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                      tx.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' :
                      tx.status === 'Pending' ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'
                    }`}>
                      {tx.status}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  );
};
