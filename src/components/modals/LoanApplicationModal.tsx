import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { X, ShieldCheck, Clock } from 'lucide-react';

export const LoanApplicationModal: React.FC = () => {
  const { isLoanModalOpen, setIsLoanModalOpen, submitLoanApplication, user } = useBank();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [loanAmount, setLoanAmount] = useState('200000');
  const [tenure, setTenure] = useState('24');
  const [income, setIncome] = useState('65000');
  const [purpose, setPurpose] = useState('Home Improvement & Tech Setup');
  const [applicantName, setApplicantName] = useState(user.name);
  const [createdLoanId, setCreatedLoanId] = useState('');

  if (!isLoanModalOpen) return null;

  const numAmount = parseFloat(loanAmount) || 0;
  const numTenure = parseInt(tenure) || 12;
  // Estimate EMI at 10.5% annual rate
  const monthlyRate = 10.5 / 12 / 100;
  const estimatedEmi = Math.round((numAmount * monthlyRate * Math.pow(1 + monthlyRate, numTenure)) / (Math.pow(1 + monthlyRate, numTenure) - 1)) || 0;

  const handleReset = () => {
    setStep(1);
    setIsLoanModalOpen(false);
  };

  const handleFinalSubmit = () => {
    const loanApp = submitLoanApplication({
      amount: numAmount,
      tenureMonths: numTenure,
      income: parseFloat(income) || 65000,
      purpose: purpose
    });
    setCreatedLoanId(loanApp.id);
    setStep(6);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div onClick={handleReset} className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs animate-fade-in" />

      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 shadow-2xl z-10 animate-fade-in space-y-5 flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center font-bold text-xs">
              {step}/6
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Apply for Personal Loan</h3>
              <p className="text-[11px] text-slate-500 font-medium">Instant Pre-Approved Eligibility</p>
            </div>
          </div>
          <button onClick={handleReset} className="p-1 rounded-xl text-slate-400 hover:bg-slate-100"><X className="w-5 h-5" /></button>
        </div>

        {/* Body */}
        <div className="p-1 overflow-y-auto flex-1 space-y-4 text-xs">
          
          {/* STEP 1: LOAN AMOUNT */}
          {step === 1 && (
            <div className="space-y-4">
              <label className="font-bold text-slate-700 block">Desired Loan Amount (₹)</label>
              <div className="text-center py-4 bg-slate-50 rounded-2xl border">
                <div className="text-3xl font-extrabold font-mono text-slate-900">
                  ₹{numAmount.toLocaleString('en-IN')}
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Pre-approved up to ₹10,00,000</p>
              </div>
              <input 
                type="range" 
                min="50000" 
                max="1000000" 
                step="25000" 
                value={loanAmount} 
                onChange={e => setLoanAmount(e.target.value)} 
                className="w-full accent-amber-600 cursor-pointer" 
              />
              <button onClick={() => setStep(2)} className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-700 text-white font-bold">
                Next: Select Tenure →
              </button>
            </div>
          )}

          {/* STEP 2: TENURE */}
          {step === 2 && (
            <div className="space-y-4">
              <label className="font-bold text-slate-700 block">Loan Duration / Tenure</label>
              <div className="grid grid-cols-3 gap-2">
                {['12', '24', '36', '48', '60'].map(m => (
                  <button
                    key={m}
                    onClick={() => setTenure(m)}
                    className={`py-3 rounded-xl border text-xs font-bold transition ${
                      tenure === m ? 'border-amber-600 bg-amber-50 text-amber-900' : 'bg-white text-slate-700'
                    }`}
                  >
                    {m} Months ({parseInt(m)/12} yrs)
                  </button>
                ))}
              </div>
              <div className="p-4 rounded-2xl bg-slate-50 border flex justify-between">
                <span>Estimated Monthly EMI:</span>
                <strong className="font-mono font-bold text-amber-800">₹{estimatedEmi.toLocaleString('en-IN')}/mo</strong>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setStep(1)} className="px-4 py-2 rounded-xl border font-bold">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 py-2.5 rounded-xl bg-amber-600 text-white font-bold">Next: Personal Details</button>
              </div>
            </div>
          )}

          {/* STEP 3: PERSONAL DETAILS */}
          {step === 3 && (
            <div className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Applicant Name</label>
                <input type="text" value={applicantName} onChange={e => setApplicantName(e.target.value)} className="w-full p-2.5 rounded-xl border" />
              </div>
              <div>
                <label className="font-bold text-slate-700 block mb-1">Loan Purpose</label>
                <input type="text" value={purpose} onChange={e => setPurpose(e.target.value)} className="w-full p-2.5 rounded-xl border" />
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setStep(2)} className="px-4 py-2 rounded-xl border font-bold">Back</button>
                <button onClick={() => setStep(4)} className="flex-1 py-2.5 rounded-xl bg-amber-600 text-white font-bold">Next: Income Details</button>
              </div>
            </div>
          )}

          {/* STEP 4: INCOME DETAILS */}
          {step === 4 && (
            <div className="space-y-3">
              <div>
                <label className="font-bold text-slate-700 block mb-1">Monthly Gross Income (₹)</label>
                <input type="number" value={income} onChange={e => setIncome(e.target.value)} className="w-full p-2.5 rounded-xl border font-mono font-bold" />
              </div>
              <div className="p-3 rounded-xl bg-emerald-50 text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Instant Soft CIBIL Check: Score 810 (Excellent)</span>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setStep(3)} className="px-4 py-2 rounded-xl border font-bold">Back</button>
                <button onClick={() => setStep(5)} className="flex-1 py-2.5 rounded-xl bg-amber-600 text-white font-bold">Next: Review Application</button>
              </div>
            </div>
          )}

          {/* STEP 5: REVIEW */}
          {step === 5 && (
            <div className="space-y-3">
              <div className="p-4 rounded-2xl bg-slate-50 border space-y-2">
                <h4 className="font-bold text-slate-900 border-b pb-1">Application Summary</h4>
                <div className="flex justify-between"><span>Loan Amount:</span><strong className="font-mono">₹{numAmount.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between"><span>Tenure:</span><span>{tenure} Months</span></div>
                <div className="flex justify-between"><span>Est. EMI:</span><strong className="font-mono text-amber-800">₹{estimatedEmi.toLocaleString('en-IN')}</strong></div>
                <div className="flex justify-between"><span>Applicant:</span><span>{applicantName}</span></div>
                <div className="flex justify-between"><span>Purpose:</span><span>{purpose}</span></div>
              </div>
              <div className="flex gap-2 pt-2">
                <button onClick={() => setStep(4)} className="px-4 py-2 rounded-xl border font-bold">Back</button>
                <button onClick={handleFinalSubmit} className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white font-bold hover:bg-emerald-700">
                  Submit Loan Application
                </button>
              </div>
            </div>
          )}

          {/* STEP 6: SUBMITTED */}
          {step === 6 && (
            <div className="text-center py-4 space-y-4">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <Clock className="w-8 h-8" />
              </div>
              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900">Application Under Review</span>
                <h4 className="text-xl font-bold text-slate-900 mt-2 font-mono">Application ID: {createdLoanId}</h4>
                <p className="text-xs text-slate-500 mt-1">Our credit desk is evaluating your documents. Expected decision within 2 hours.</p>
              </div>
              <button onClick={handleReset} className="w-full py-3 rounded-xl bg-slate-900 text-white font-bold">Done</button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
