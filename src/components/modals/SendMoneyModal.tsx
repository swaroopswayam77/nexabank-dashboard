import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import type { Recipient, Transaction } from '../../types/bank';
import { 
  X, 
  Search, 
  UserPlus, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  ArrowLeft, 
  Download, 
  Share2, 
  Lock,
  Info
} from 'lucide-react';

export const SendMoneyModal: React.FC = () => {
  const { 
    isSendMoneyOpen, 
    setIsSendMoneyOpen, 
    recipients, 
    addRecipient, 
    user, 
    executeSendMoney,
    setSelectedReceipt
  } = useBank();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5>(1);
  
  // Form State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRecipient, setSelectedRecipient] = useState<Recipient | null>(null);
  const [amount, setAmount] = useState<string>('5000');
  const [note, setNote] = useState<string>('Rent & utilities contribution');
  const [otp, setOtp] = useState<string[]>(['4', '8', '2', '1']);
  const [completedTx, setCompletedTx] = useState<Transaction | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  // New Recipient Form state
  const [isAddNew, setIsAddNew] = useState(false);
  const [newRecName, setNewRecName] = useState('');
  const [newRecAcc, setNewRecAcc] = useState('');
  const [newRecBank, setNewRecBank] = useState('HDFC Bank');
  const [newRecUpi, setNewRecUpi] = useState('');

  if (!isSendMoneyOpen) return null;

  const filteredRecipients = recipients.filter(r => 
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.bankName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    (r.upiId && r.upiId.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleReset = () => {
    setStep(1);
    setSelectedRecipient(null);
    setAmount('5000');
    setNote('');
    setOtp(['4', '8', '2', '1']);
    setCompletedTx(null);
    setIsAddNew(false);
    setIsSendMoneyOpen(false);
  };

  const handleCreateRecipient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRecName || !newRecAcc) return;
    const created = addRecipient({
      name: newRecName,
      accountNumber: `•••• ${newRecAcc.slice(-4)}`,
      bankName: newRecBank,
      avatar: `https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80`,
      upiId: newRecUpi || `${newRecName.toLowerCase().replace(/\s+/g, '')}@nexabank`
    });
    setSelectedRecipient(created);
    setIsAddNew(false);
    setStep(2);
  };

  const handleOtpChange = (index: number, val: string) => {
    if (val.length > 1) val = val.slice(-1);
    const updated = [...otp];
    updated[index] = val;
    setOtp(updated);

    // Auto move next
    if (val && index < 3) {
      const nextInput = document.getElementById(`otp-input-${index + 1}`);
      nextInput?.focus();
    }
  };

  const handleVerifyAndSubmit = () => {
    if (!selectedRecipient) return;
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) return;

    setIsProcessing(true);
    setTimeout(() => {
      const tx = executeSendMoney(selectedRecipient.name, numAmount, note);
      setCompletedTx(tx);
      setIsProcessing(false);
      setStep(5);
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={handleReset}
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs animate-fade-in"
      />

      {/* Modal Container */}
      <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden z-10 animate-fade-in flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="flex items-center gap-2">
            <span className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">
              {step}/5
            </span>
            <div>
              <h3 className="font-bold text-slate-900 text-base">Send Money</h3>
              <p className="text-[11px] text-slate-500 font-medium">
                {step === 1 && "Select Recipient"}
                {step === 2 && "Enter Payment Amount"}
                {step === 3 && "Review Payment Details"}
                {step === 4 && "Security Verification"}
                {step === 5 && "Transfer Complete"}
              </p>
            </div>
          </div>

          <button 
            onClick={handleReset}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-5">
          
          {/* STEP 1: CHOOSE RECIPIENT */}
          {step === 1 && (
            <div className="space-y-4">
              {!isAddNew ? (
                <>
                  {/* Search and Add buttons */}
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                      <input 
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search name, UPI ID or bank..."
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 text-xs font-medium text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      />
                    </div>
                    <button
                      onClick={() => setIsAddNew(true)}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-blue-50 text-blue-700 hover:bg-blue-100 text-xs font-bold transition shrink-0"
                    >
                      <UserPlus className="w-4 h-4" />
                      <span>Add New</span>
                    </button>
                  </div>

                  {/* Recent Recipients Grid */}
                  <div>
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-2.5">Saved Beneficiaries</h4>
                    <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                      {filteredRecipients.map(r => (
                        <div
                          key={r.id}
                          onClick={() => {
                            setSelectedRecipient(r);
                            setStep(2);
                          }}
                          className={`p-3 rounded-2xl border transition cursor-pointer flex items-center justify-between hover:border-blue-500 hover:bg-blue-50/40 ${
                            selectedRecipient?.id === r.id ? 'border-blue-600 bg-blue-50' : 'border-slate-200/80 bg-white'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <img src={r.avatar} alt={r.name} className="w-10 h-10 rounded-full object-cover ring-2 ring-slate-100" />
                            <div>
                              <p className="text-xs font-bold text-slate-900">{r.name}</p>
                              <p className="text-[11px] text-slate-500 font-mono">{r.bankName} • {r.accountNumber}</p>
                            </div>
                          </div>
                          <span className="text-[11px] text-slate-400 font-medium">{r.recentDate || 'Beneficiary'}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                /* Add New Beneficiary Form */
                <form onSubmit={handleCreateRecipient} className="space-y-3 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                  <h4 className="text-xs font-bold text-slate-900">Add New Beneficiary</h4>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700">Full Name</label>
                    <input 
                      type="text" 
                      required
                      value={newRecName} 
                      onChange={e => setNewRecName(e.target.value)} 
                      placeholder="e.g. Ramesh Kumar" 
                      className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500/20" 
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-slate-700">Account / UPI Number</label>
                    <input 
                      type="text" 
                      required
                      value={newRecAcc} 
                      onChange={e => setNewRecAcc(e.target.value)} 
                      placeholder="9876543210" 
                      className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs focus:ring-2 focus:ring-blue-500/20" 
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="text-[11px] font-bold text-slate-700">Bank Name</label>
                      <select 
                        value={newRecBank}
                        onChange={e => setNewRecBank(e.target.value)}
                        className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs"
                      >
                        <option>HDFC Bank</option>
                        <option>ICICI Bank</option>
                        <option>Axis Bank</option>
                        <option>State Bank of India</option>
                        <option>NexaBank</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-slate-700">UPI ID (Optional)</label>
                      <input 
                        type="text" 
                        value={newRecUpi} 
                        onChange={e => setNewRecUpi(e.target.value)} 
                        placeholder="ramesh@upi" 
                        className="w-full mt-1 px-3 py-2 bg-white rounded-xl border border-slate-200 text-xs" 
                      />
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button 
                      type="button" 
                      onClick={() => setIsAddNew(false)} 
                      className="flex-1 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700"
                    >
                      Cancel
                    </button>
                    <button 
                      type="submit" 
                      className="flex-1 py-2 rounded-xl bg-blue-600 text-white text-xs font-bold hover:bg-blue-700"
                    >
                      Save & Continue
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* STEP 2: ENTER AMOUNT */}
          {step === 2 && selectedRecipient && (
            <div className="space-y-5">
              {/* Recipient Pill */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-blue-50/60 border border-blue-100">
                <div className="flex items-center gap-3">
                  <img src={selectedRecipient.avatar} alt={selectedRecipient.name} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="text-xs font-bold text-slate-900">{selectedRecipient.name}</p>
                    <p className="text-[11px] text-slate-500">{selectedRecipient.bankName} • {selectedRecipient.accountNumber}</p>
                  </div>
                </div>
                <button onClick={() => setStep(1)} className="text-xs font-bold text-blue-600 hover:underline">Change</button>
              </div>

              {/* Amount Input */}
              <div className="text-center py-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-1">Enter Amount</span>
                <div className="flex items-center justify-center gap-1">
                  <span className="text-2xl font-bold text-slate-400">₹</span>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={e => setAmount(e.target.value)}
                    className="text-4xl font-extrabold text-slate-900 bg-transparent text-center focus:outline-none w-48 font-mono"
                    placeholder="0"
                    autoFocus
                  />
                </div>
                <p className="text-xs text-slate-500 mt-2 font-medium">
                  Available balance: <strong className="text-slate-800 font-mono">₹{user.totalBalance.toLocaleString('en-IN', { minimumFractionDigits: 2 })}</strong>
                </p>
              </div>

              {/* Note Input */}
              <div>
                <label className="text-xs font-bold text-slate-700 block mb-1">Add Note (Optional)</label>
                <input 
                  type="text" 
                  value={note}
                  onChange={e => setNote(e.target.value)}
                  placeholder="What is this transfer for?"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-900 focus:ring-2 focus:ring-blue-500/20"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setStep(1)} 
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button 
                  disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > user.totalBalance}
                  onClick={() => setStep(3)} 
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-900/15 disabled:opacity-50"
                >
                  <span>Continue to Review</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: REVIEW PAYMENT */}
          {step === 3 && selectedRecipient && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-3">
                <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Transfer Overview</h4>
                
                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Recipient</span>
                  <span className="font-bold text-slate-900">{selectedRecipient.name}</span>
                </div>

                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Bank & Account</span>
                  <span className="font-mono text-slate-900">{selectedRecipient.bankName} ({selectedRecipient.accountNumber})</span>
                </div>

                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Payment Amount</span>
                  <span className="font-mono font-bold text-slate-900">₹{parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>

                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Transaction Fee</span>
                  <span className="font-bold text-emerald-600">₹0.00 (FREE)</span>
                </div>

                <div className="flex items-center justify-between text-xs py-1 border-b border-slate-200/60">
                  <span className="text-slate-500">Payment Method</span>
                  <span className="font-semibold text-slate-800">NexaBank Instant IMPS</span>
                </div>

                <div className="flex items-center justify-between text-sm py-2 pt-2">
                  <span className="font-bold text-slate-900">Total Payable</span>
                  <span className="font-mono font-extrabold text-blue-700 text-lg">₹{parseFloat(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 })}</span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-xs flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Protected by 256-bit encryption & Instant Refund Guarantee.</span>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setStep(2)} 
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Back
                </button>
                <button 
                  onClick={() => setStep(4)} 
                  className="flex-1 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold shadow-md shadow-blue-900/15"
                >
                  Proceed to Security Check
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: SECURITY OTP VERIFICATION */}
          {step === 4 && (
            <div className="space-y-5 text-center py-2">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center mx-auto shadow-md">
                <Lock className="w-6 h-6" />
              </div>

              <div>
                <h4 className="text-base font-bold text-slate-900">Enter Security PIN / OTP</h4>
                <p className="text-xs text-slate-500 mt-1 max-w-xs mx-auto">
                  A simulated 4-digit security PIN has been auto-filled for this demo transaction.
                </p>
              </div>

              {/* 4 OTP Digit Boxes */}
              <div className="flex justify-center gap-3 py-2">
                {otp.map((digit, idx) => (
                  <input
                    key={idx}
                    id={`otp-input-${idx}`}
                    type="password"
                    maxLength={1}
                    value={digit}
                    onChange={(e) => handleOtpChange(idx, e.target.value)}
                    className="w-12 h-14 rounded-2xl border-2 border-slate-300 text-center text-xl font-bold font-mono focus:border-blue-600 focus:ring-2 focus:ring-blue-500/20 focus:outline-none"
                  />
                ))}
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-center justify-center gap-1.5">
                <Info className="w-4 h-4 text-amber-600" />
                <span>Simulated verification: Demo code is <strong>4821</strong></span>
              </div>

              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => setStep(3)} 
                  className="px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50"
                >
                  Back
                </button>
                <button 
                  disabled={isProcessing}
                  onClick={handleVerifyAndSubmit} 
                  className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-md shadow-emerald-900/15 flex items-center justify-center gap-2"
                >
                  {isProcessing ? (
                    <span>Processing Transfer...</span>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Confirm & Send ₹{parseFloat(amount).toLocaleString('en-IN')}</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 5: SUCCESS SCREEN */}
          {step === 5 && completedTx && (
            <div className="space-y-5 text-center py-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-lg pulse-glow">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                  Payment Successful
                </span>
                <h4 className="text-2xl font-extrabold text-slate-900 mt-2 font-mono">
                  ₹{completedTx.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                </h4>
                <p className="text-xs text-slate-500 mt-1">
                  Sent to <strong className="text-slate-800">{selectedRecipient?.name}</strong>
                </p>
              </div>

              {/* Transaction ID & Receipt Details Card */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 text-left text-xs space-y-2">
                <div className="flex justify-between">
                  <span className="text-slate-500">Transaction ID</span>
                  <span className="font-mono font-bold text-slate-900">{completedTx.reference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Date & Time</span>
                  <span className="text-slate-800">{completedTx.date}, {completedTx.time}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Status</span>
                  <span className="font-bold text-emerald-600">Completed</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedReceipt(completedTx);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold"
                >
                  <Download className="w-4 h-4 text-blue-600" />
                  <span>Download Receipt</span>
                </button>

                <button
                  onClick={() => {
                    alert(`Transaction details copied to clipboard! Reference: ${completedTx.reference}`);
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold"
                >
                  <Share2 className="w-4 h-4 text-emerald-600" />
                  <span>Share Receipt</span>
                </button>
              </div>

              <button
                onClick={handleReset}
                className="w-full py-3 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold shadow-md"
              >
                Done
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
