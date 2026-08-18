import React, { useState, useEffect } from 'react';
import { AlertTriangle, CheckCircle2, Clock, ShieldAlert, CheckCheck, Filter } from 'lucide-react';

interface AlertsViewProps {
  token: string | null;
  onRefreshAlerts?: () => void;
}

export const AlertsView: React.FC<AlertsViewProps> = ({ token, onRefreshAlerts }) => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [severityFilter, setSeverityFilter] = useState('ALL');

  useEffect(() => {
    if (!token) return;
    fetchAlerts();
  }, [token]);

  const fetchAlerts = () => {
    setLoading(true);
    fetch('/api/alerts', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setAlerts(data.alerts || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Alerts fetch error', err);
        setLoading(false);
      });
  };

  const handleMarkAsRead = async (id: number) => {
    if (!token) return;
    try {
      await fetch(`/api/alerts/${id}/read`, {
        method: 'PATCH',
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchAlerts();
      if (onRefreshAlerts) onRefreshAlerts();
    } catch (err) {
      console.error('Failed to mark alert as read', err);
    }
  };

  const filtered = alerts.filter(a => severityFilter === 'ALL' || a.severity === severityFilter);

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-amber-500" /> Operational Disruption & Security Alerts
          </h3>
          <p className="text-xs text-slate-500">Live operational event stream, ETA changes, inventory warnings, and SLA risks</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Severity Filters */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-medium">
            {['ALL', 'HIGH', 'MEDIUM', 'INFO'].map((sev) => (
              <button
                key={sev}
                onClick={() => setSeverityFilter(sev)}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  severityFilter === sev ? 'bg-white font-bold text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {sev}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alerts Feed */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4">
        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs font-medium">Loading alert feed from PostgreSQL...</div>
        ) : filtered.length === 0 ? (
          <div className="p-8 text-center text-slate-400 text-xs font-medium">No active alerts matching filter.</div>
        ) : (
          <div className="space-y-3">
            {filtered.map((alert) => {
              const isHigh = alert.severity === 'HIGH' || alert.severity === 'CRITICAL';
              const isInfo = alert.severity === 'INFO';
              return (
                <div
                  key={alert.id}
                  className={`p-3.5 rounded-xl border transition-all flex items-start gap-3.5 ${
                    alert.isRead ? 'bg-slate-50/60 border-slate-200' : (isHigh ? 'bg-red-50/50 border-red-200' : 'bg-amber-50/40 border-amber-200')
                  }`}
                >
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 shadow-2xs ${
                    isHigh ? 'bg-red-600 text-white' : (isInfo ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white')
                  }`}>
                    {isInfo ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900 text-sm">{alert.title}</h4>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          isHigh ? 'bg-red-100 text-red-700' : (isInfo ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700')
                        }`}>
                          {alert.severity}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {new Date(alert.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 mt-1 font-medium">{alert.message}</p>

                    {!alert.isRead && (
                      <button
                        onClick={() => handleMarkAsRead(alert.id)}
                        className="mt-2 text-[11px] font-bold text-blue-600 hover:text-blue-700 inline-flex items-center gap-1"
                      >
                        <CheckCheck className="w-3.5 h-3.5" /> Mark as Read
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
