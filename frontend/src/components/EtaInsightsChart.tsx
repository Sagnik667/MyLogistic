import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';

export const EtaInsightsChart: React.FC = () => {
  const data = [
    { day: 'May 20', delay: 18 },
    { day: 'May 21', delay: 24 },
    { day: 'May 22', delay: 20 },
    { day: 'May 23', delay: 35 },
    { day: 'May 24', delay: 38 },
    { day: 'May 25', delay: 29 },
    { day: 'May 26', delay: 32 },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col h-full">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-slate-900 text-sm">ETA Insights</h3>
        <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">View All</button>
      </div>

      <div className="mb-2">
        <span className="text-[11px] text-slate-500 font-semibold block">Average Delay</span>
        <div className="flex items-baseline gap-2">
          <span className="text-xl font-bold text-slate-900 tracking-tight">+38 min</span>
          <span className="text-xs font-bold text-red-600">vs last week ↑ 16.4%</span>
        </div>
      </div>

      <div className="flex-1 w-full min-h-[110px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 5, right: 0, left: -25, bottom: 0 }}>
            <defs>
              <linearGradient id="delayGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.25} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 9, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: '#94A3B8' }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0F172A', borderRadius: '8px', color: '#fff', fontSize: '11px', border: 'none' }}
              itemStyle={{ color: '#fff' }}
            />
            <Area type="monotone" dataKey="delay" stroke="#EF4444" strokeWidth={2} fillOpacity={1} fill="url(#delayGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
