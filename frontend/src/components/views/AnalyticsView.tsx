import React from 'react';
import { BarChart3 } from 'lucide-react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, AreaChart, Area } from 'recharts';
import { EtaInsightsChart } from '../EtaInsightsChart.js';
import { MetricsGrid } from '../MetricsGrid.js';

export const AnalyticsView: React.FC = () => {
  const delayTrend = [
    { day: 'May 20', avgDelay: 18, onTime: 94 },
    { day: 'May 21', avgDelay: 24, onTime: 91 },
    { day: 'May 22', avgDelay: 20, onTime: 93 },
    { day: 'May 23', avgDelay: 35, onTime: 88 },
    { day: 'May 24', avgDelay: 38, onTime: 86 },
    { day: 'May 25', avgDelay: 29, onTime: 90 },
    { day: 'May 26', avgDelay: 32, onTime: 89 },
  ];

  const carrierPerf = [
    { name: 'Blue Dart', score: 92 },
    { name: 'VRL', score: 89 },
    { name: 'Delhivery', score: 85 },
    { name: 'Ecom Express', score: 78 },
    { name: 'TCI Express', score: 74 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <BarChart3 className="w-5 h-5 text-blue-600" /> Logistics Analytics & Intelligence
        </h3>
        <p className="text-xs text-slate-500">Historical delay trends, factor breakdowns, carrier SLA compliance, and corridor performance</p>
      </div>

      {/* Analytics Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 1. National Corridor Delay Trend */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center justify-between">
            <h4 className="font-bold text-slate-900 text-sm">7-Day Corridor Delay Trend (Minutes)</h4>
            <span className="text-[10px] font-bold text-red-600 bg-red-50 px-2 py-0.5 rounded">+16.4% vs last week</span>
          </div>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={delayTrend} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <defs>
                  <linearGradient id="analyticsGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748B' }} />
                <Tooltip />
                <Area type="monotone" dataKey="avgDelay" stroke="#2563EB" strokeWidth={2} fill="url(#analyticsGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* 2. Carrier SLA Compliance Scores */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
          <h4 className="font-bold text-slate-900 text-sm">Carrier On-Time SLA Performance (%)</h4>

          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={carrierPerf} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#64748B' }} />
                <YAxis tick={{ fontSize: 10, fill: '#64748B' }} domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="score" fill="#10B981" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* ETA Factors & Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <EtaInsightsChart />
        <MetricsGrid heroDelay={0} />
      </div>
    </div>
  );
};
