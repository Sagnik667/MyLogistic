import React, { useState } from 'react';
import { ShieldCheck, UserCheck, KeyRound } from 'lucide-react';

interface LoginModalProps {
  onLoginSuccess: (token: string, user: any) => void;
}

export const LoginModal: React.FC<LoginModalProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('admin@mylogistics.com');
  const [password, setPassword] = useState('Admin@123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const quickRoles = [
    { label: 'Admin (Sagnik Bhowmick)', email: 'admin@mylogistics.com', pass: 'Admin@123', role: 'ADMIN' },
    { label: 'Manufacturer (Priya)', email: 'mfg@mylogistics.com', pass: 'Mfg@123', role: 'MANUFACTURER' },
    { label: 'Warehouse (Rajesh)', email: 'warehouse@mylogistics.com', pass: 'Wh@123', role: 'WAREHOUSE' },
    { label: 'Transporter (Ravi)', email: 'transporter@mylogistics.com', pass: 'Transporter@123', role: 'TRANSPORTER' },
    { label: 'Customer (Anil)', email: 'customer@mylogistics.com', pass: 'Customer@123', role: 'CUSTOMER' },
  ];

  const handleLogin = async (e?: React.FormEvent, customEmail?: string, customPass?: string) => {
    if (e) e.preventDefault();
    setLoading(true);
    setError(null);

    const submitEmail = customEmail || email;
    const submitPass = customPass || password;

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: submitEmail, password: submitPass }),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Login failed');
      }

      localStorage.setItem('scvp_token', data.token);
      onLoginSuccess(data.token, data.user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-md w-full p-6 animate-scaleIn">
        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-md shadow-blue-500/30">
            SCVP
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg">MyLogistics Sign In</h3>
            <p className="text-xs text-slate-500">Supply Chain Visibility & Intelligence Platform</p>
          </div>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 text-xs rounded-lg font-medium">
            {error}
          </div>
        )}

        <form onSubmit={(e) => handleLogin(e)} className="space-y-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 text-white font-bold text-sm py-2.5 rounded-lg hover:bg-blue-700 transition-colors shadow-sm shadow-blue-500/30"
          >
            {loading ? 'Authenticating...' : 'Sign In'}
          </button>
        </form>

        {/* Demo Quick-Switch Roles */}
        <div className="pt-4 border-t border-slate-100">
          <p className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-2">
            Quick-Switch RBAC Demo Persona
          </p>
          <div className="space-y-1.5">
            {quickRoles.map((r) => (
              <button
                key={r.email}
                onClick={() => {
                  setEmail(r.email);
                  setPassword(r.pass);
                  handleLogin(undefined, r.email, r.pass);
                }}
                className="w-full text-left px-3 py-1.5 rounded-lg border border-slate-200 text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between transition-colors"
              >
                <span>{r.label}</span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
                  {r.role}
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
