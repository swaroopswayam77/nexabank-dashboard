import React from 'react';
import { useBank } from '../../context/BankContext';
import { Sparkles, ChevronRight } from 'lucide-react';

export const InsightsView: React.FC = () => {
  const { insights, setActiveTab } = useBank();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-amber-500" />
          <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Smart Financial Insights</h1>
        </div>
        <p className="text-xs text-slate-500 mt-1">Automated pattern recognition based on your transaction history and savings goals.</p>
      </div>

      {/* Insights Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {insights.map(ins => (
          <div
            key={ins.id}
            className={`p-6 rounded-3xl border shadow-xs transition flex flex-col justify-between ${
              ins.impact === 'warning' ? 'bg-amber-50/50 border-amber-200 text-amber-950' :
              ins.impact === 'positive' ? 'bg-emerald-50/50 border-emerald-200 text-emerald-950' :
              'bg-blue-50/50 border-blue-200 text-blue-950'
            }`}
          >
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-white/80 shadow-2xs">
                  {ins.category}
                </span>
                <span className="text-xs font-mono font-bold opacity-75">{ins.id}</span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900">{ins.title}</h3>
              <p className="text-xs mt-2 leading-relaxed opacity-90">{ins.description}</p>
            </div>

            {ins.actionText && (
              <div className="pt-4 mt-4 border-t border-slate-900/10">
                <button
                  onClick={() => ins.actionTab && setActiveTab(ins.actionTab)}
                  className="px-4 py-2 rounded-xl bg-white hover:bg-slate-900 hover:text-white font-bold text-xs shadow-2xs transition flex items-center justify-between w-full"
                >
                  <span>{ins.actionText}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
