import React, { useState, useEffect } from 'react';
import { Search, Bell, HelpCircle, Settings, Calendar, LogOut } from 'lucide-react';

interface HeaderProps {
  onLogout?: () => void;
  userRole?: string;
  unreadAlertCount: number;
  onOpenSearch: () => void;
  onOpenHelp: () => void;
  onNavigateTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  onLogout,
  userRole,
  unreadAlertCount,
  onOpenSearch,
  onOpenHelp,
  onNavigateTab,
}) => {
  const [timeStr, setTimeStr] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTimeStr(now.toTimeString().split(' ')[0]);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between sticky top-0 z-20">
      <div>
        <h2 className="text-xl font-bold text-slate-900 tracking-tight leading-none">Logistics Command Centre</h2>
        <p className="text-xs text-slate-500 mt-1 font-normal">Real-time visibility. Intelligent insights. Smarter decisions.</p>
      </div>

      <div className="flex items-center gap-4">
        {/* Realtime Last Updated Badge */}
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200 text-xs text-slate-600 font-medium">
          <span>Last Updated: <strong className="text-slate-900 font-mono">{timeStr || '14:32:08'}</strong></span>
          <span className="flex items-center gap-1 bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full text-[10px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-ping"></span>
            Live
          </span>
        </div>

        {/* Date Filter Dropdown */}
        <div className="flex items-center gap-2 bg-white border border-slate-200 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 shadow-2xs hover:border-slate-300 cursor-pointer">
          <Calendar className="w-3.5 h-3.5 text-slate-400" />
          <span>May 20 – May 26, 2026</span>
        </div>

        {/* Utility Buttons */}
        <div className="flex items-center gap-1 border-l border-slate-200 pl-3">
          <button
            onClick={onOpenSearch}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Search Logistics (Ctrl+K)"
          >
            <Search className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => onNavigateTab('alerts')}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors relative"
            title="Operational Alerts"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertCount > 0 && (
              <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-red-500 text-white font-bold text-[9px] rounded-full flex items-center justify-center animate-pulse">
                {unreadAlertCount}
              </span>
            )}
          </button>

          <button
            onClick={onOpenHelp}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="System Manual & Operator Guide"
          >
            <HelpCircle className="w-4 h-4" />
          </button>

          <button
            onClick={() => onNavigateTab('settings')}
            className="p-2 text-slate-500 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            title="Settings & System Configuration"
          >
            <Settings className="w-4 h-4" />
          </button>

          {onLogout && (
            <button onClick={onLogout} className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors ml-1" title="Log Out">
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
