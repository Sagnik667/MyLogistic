import React, { useState } from 'react';
import { Settings, User, Shield, Server, Bell, Key, Moon, Sun } from 'lucide-react';

interface SettingsViewProps {
  user: any;
  token: string | null;
}

export const SettingsView: React.FC<SettingsViewProps> = ({ user, token }) => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <Settings className="w-5 h-5 text-blue-600" /> Platform Configuration & Profile Settings
        </h3>
        <p className="text-xs text-slate-500 font-medium">User credentials, RBAC token claims, server connectivity, and system preferences</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Profile Card */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
            <User className="w-4 h-4 text-blue-600" /> User Profile & Security Persona
          </h4>

          <div className="space-y-2.5 text-xs text-slate-600">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-400">Full Name:</span>
              <strong className="text-slate-900">{user?.name || 'Sagnik Bhowmick'}</strong>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-400">Email Address:</span>
              <strong className="text-slate-900">{user?.email || 'admin@mylogistics.com'}</strong>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-400">Assigned Application Role:</span>
              <span className="font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded text-[11px]">
                {user?.role || 'ADMIN'}
              </span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">RBAC Token Authorization:</span>
              <span className="font-bold text-emerald-600">Valid JWT Bearer Token</span>
            </div>
          </div>
        </div>

        {/* Server & API Connectivity */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
            <Server className="w-4 h-4 text-blue-600" /> Server & Telemetry Gateway Status
          </h4>

          <div className="space-y-2.5 text-xs text-slate-600">
            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-400">Backend Core API:</span>
              <strong className="text-slate-900 font-mono">http://localhost:5000</strong>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-400">PostgreSQL Database:</span>
              <strong className="text-slate-900 font-mono">SupplyDb (Port 5432)</strong>
            </div>

            <div className="flex justify-between border-b border-slate-100 pb-2">
              <span className="text-slate-400">Socket.IO Realtime Gateway:</span>
              <span className="font-bold text-emerald-600">Connected & Listening</span>
            </div>

            <div className="flex justify-between">
              <span className="text-slate-400">ORM Engine:</span>
              <strong className="text-slate-900 font-mono">Drizzle ORM v0.38</strong>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-4 md:col-span-2">
          <h4 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-2 flex items-center gap-2">
            <Bell className="w-4 h-4 text-blue-600" /> UI & Telemetry Alerts Preferences
          </h4>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <strong className="text-slate-900 block">Real-Time Desktop & Socket Alerts</strong>
                <span className="text-slate-500 text-[11px]">Receive instant popups when ETA delay exceeds 30 minutes</span>
              </div>
              <button
                onClick={() => setNotificationsEnabled(!notificationsEnabled)}
                className={`w-11 h-6 rounded-full transition-colors relative ${notificationsEnabled ? 'bg-blue-600' : 'bg-slate-300'}`}
              >
                <span className={`w-4 h-4 rounded-full bg-white absolute top-1 transition-transform ${notificationsEnabled ? 'right-1' : 'left-1'}`} />
              </button>
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50 rounded-lg border border-slate-200">
              <div>
                <strong className="text-slate-900 block">Default Surface Theme</strong>
                <span className="text-slate-500 text-[11px]">Enterprise Control Room Light Mode (Default)</span>
              </div>
              <span className="font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded border border-blue-200">
                Light Mode Active
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
