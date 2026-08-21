import React, { useState } from 'react';
import { useBank } from '../../context/BankContext';
import { Save, HelpCircle } from 'lucide-react';

export const ProfileSettingsView: React.FC = () => {
  const { user, updateProfile, addToast } = useBank();

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [address, setAddress] = useState(user.address);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile({ name, email, phone, address });
  };

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Profile & Account Settings</h1>
        <p className="text-xs text-slate-500 mt-1">Manage personal contact info, preferences, and support inquiries.</p>
      </div>

      {/* User Hero Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex items-center gap-5">
        <img src={user.avatar} alt={user.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-emerald-500/20" />
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">{user.name}</h2>
          <p className="text-xs text-slate-500">{user.email}</p>
          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800 mt-1.5 font-mono">
            Account: {user.maskedAccount}
          </span>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4 text-xs">
        <h3 className="text-base font-bold text-slate-900">Personal Information</h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="font-bold text-slate-700 block mb-1">Full Legal Name</label>
            <input 
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border font-medium text-slate-900 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Email Address</label>
            <input 
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border font-medium text-slate-900 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Mobile Phone Number</label>
            <input 
              type="text"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border font-medium text-slate-900 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="font-bold text-slate-700 block mb-1">Residential Address</label>
            <input 
              type="text"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border font-medium text-slate-900 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md transition"
        >
          <Save className="w-4 h-4" />
          <span>Save Changes</span>
        </button>
      </form>

      {/* Help & Support Card */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex items-center justify-between">
        <div className="flex items-center gap-3">
          <HelpCircle className="w-6 h-6 text-purple-600" />
          <div>
            <h4 className="font-bold text-slate-900 text-xs">Need Assistance?</h4>
            <p className="text-[11px] text-slate-500">Contact NexaBank 24/7 Premium Concierge Support</p>
          </div>
        </div>
        <button
          onClick={() => addToast('info', 'Concierge Connected', 'Support ticket #SUP-9081 opened. Expected response in < 5 minutes.')}
          className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs"
        >
          Chat with Support
        </button>
      </div>

    </div>
  );
};
