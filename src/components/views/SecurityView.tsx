import React from 'react';
import { useBank } from '../../context/BankContext';
import { Smartphone, Laptop, Tablet, LogOut } from 'lucide-react';

export const SecurityView: React.FC = () => {
  const { 
    securitySettings, 
    toggleSecuritySetting, 
    securitySessions, 
    terminateSession,
    addToast 
  } = useBank();

  return (
    <div className="space-y-6 animate-fade-in pb-12">
      
      {/* Header */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-xs">
        <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">Security & Device Controls</h1>
        <p className="text-xs text-slate-500 mt-1">Manage 2FA authentication, active login sessions, and biometric access.</p>
      </div>

      {/* Security Score Hero Banner */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex flex-col items-center justify-center shadow-lg font-mono">
            <span className="text-2xl font-extrabold">{securitySettings.score}</span>
            <span className="text-[10px] text-emerald-100 font-sans font-bold uppercase">/ 100</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-slate-900">Bank-Grade Security Status</h2>
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                EXCELLENT
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              Your account is protected by multi-factor biometric authentication and session lockouts.
            </p>
          </div>
        </div>

        <button
          onClick={() => addToast('success', 'Security Audit Passed', 'All security parameters are up to date.')}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs shadow-md transition"
        >
          Run Security Health Check
        </button>
      </div>

      {/* Security Toggles Grid */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h3 className="text-base font-bold text-slate-900">Security Features & Toggles</h3>

        <div className="divide-y divide-slate-100">
          {[
            { key: 'twoFactorAuth' as const, title: 'Two-Factor Authentication (2FA)', desc: 'Requires SMS/Authenticator OTP for login attempts' },
            { key: 'biometricLogin' as const, title: 'Biometric Login (FaceID / Fingerprint)', desc: 'Use biometric authentication on mobile devices' },
            { key: 'loginAlerts' as const, title: 'Instant Login Alerts', desc: 'Notify via push and email whenever a new device signs in' },
            { key: 'transactionAlerts' as const, title: 'High-Value Transaction Alerts', desc: 'Alert for transactions exceeding ₹10,000' },
            { key: 'deviceManagement' as const, title: 'Strict Device Lockout', desc: 'Automatically sign out inactive sessions after 15 mins' },
          ].map(item => (
            <div key={item.key} className="py-4 flex items-center justify-between gap-4">
              <div>
                <h4 className="text-xs font-bold text-slate-900">{item.title}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5">{item.desc}</p>
              </div>

              <label className="relative inline-flex items-center cursor-pointer shrink-0">
                <input 
                  type="checkbox"
                  checked={securitySettings[item.key]}
                  onChange={() => toggleSecuritySetting(item.key)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* Active Device Sessions */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-base font-bold text-slate-900">Active Login Sessions</h3>
            <p className="text-xs text-slate-500 mt-0.5">Devices currently authorized on your NexaBank account</p>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          {securitySessions.map(session => {
            let DeviceIcon = Smartphone;
            if (session.deviceType === 'desktop') DeviceIcon = Laptop;
            if (session.deviceType === 'tablet') DeviceIcon = Tablet;

            return (
              <div key={session.id} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-slate-100 text-slate-700 flex items-center justify-center font-bold">
                    <DeviceIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h4 className="font-bold text-slate-900">{session.device}</h4>
                      {session.isCurrent && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                          Active Now
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                      {session.location} • IP: {session.ip} • {session.lastActive}
                    </p>
                  </div>
                </div>

                {!session.isCurrent ? (
                  <button
                    onClick={() => terminateSession(session.id)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-700 font-bold text-xs transition"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                    <span>Sign Out</span>
                  </button>
                ) : (
                  <span className="text-[11px] font-bold text-emerald-600 font-mono">Current Device</span>
                )}
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};
