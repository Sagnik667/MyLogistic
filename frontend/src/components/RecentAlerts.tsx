import React from 'react';
import { AlertTriangle, CheckCircle2, Clock, ShieldAlert } from 'lucide-react';

interface AlertItem {
  id: number;
  title: string;
  message: string;
  severity: string;
  timeAgo: string;
}

export const RecentAlerts: React.FC = () => {
  const alerts: AlertItem[] = [
    { id: 1, title: 'ETA changed for SHP-1042', message: 'New ETA: May 24, 18:45 (+65 min delay)', severity: 'HIGH', timeAgo: '2m ago' },
    { id: 2, title: 'Inventory Alert: Component A', message: 'Below safety stock at Delhi Warehouse', severity: 'MEDIUM', timeAgo: '15m ago' },
    { id: 3, title: 'SLA Risk: 3 potential breaches', message: 'Shipment delay may impact customer SLAs', severity: 'HIGH', timeAgo: '22m ago' },
    { id: 4, title: 'Shipment Delivered: SHP-1031', message: 'Delivered successfully at Pune Hub', severity: 'INFO', timeAgo: '1h ago' },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-slate-900 text-sm">Recent Alerts</h3>
        <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">View All</button>
      </div>

      {/* List */}
      <div className="space-y-2.5 flex-1 overflow-y-auto pr-1">
        {alerts.map((alert) => {
          const isHigh = alert.severity === 'HIGH';
          const isInfo = alert.severity === 'INFO';
          return (
            <div key={alert.id} className="flex items-start gap-2.5 p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50 transition-colors">
              <div className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 ${
                isHigh ? 'bg-red-50 text-red-600' : (isInfo ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600')
              }`}>
                {isInfo ? <CheckCircle2 className="w-3.5 h-3.5" /> : <AlertTriangle className="w-3.5 h-3.5" />}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-slate-900 text-xs truncate">{alert.title}</h4>
                  <span className="text-[10px] text-slate-400 font-medium shrink-0 ml-1">{alert.timeAgo}</span>
                </div>
                <p className="text-[11px] text-slate-500 truncate mt-0.5">{alert.message}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
