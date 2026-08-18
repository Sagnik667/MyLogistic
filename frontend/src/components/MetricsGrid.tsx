import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface MetricsGridProps {
  heroDelay: number;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ heroDelay }) => {
  const isDelayed = heroDelay > 0;

  // Donut chart data
  const donutData = [
    { name: 'On Time', value: 142, color: '#10B981', percentage: '57%' },
    { name: 'At Risk', value: 73, color: '#F59E0B', percentage: '29%' },
    { name: 'Delayed', value: 11, color: '#EF4444', percentage: '4%' },
    { name: 'Delivered', value: 22, color: '#2563EB', percentage: '9%' },
  ];

  // Top Routes by Delay
  const routesData = [
    { route: 'Mumbai → Delhi', delay: isDelayed ? `+${heroDelay} min` : '+0 min', width: isDelayed ? '100%' : '10%', color: isDelayed ? 'bg-red-500' : 'bg-emerald-500' },
    { route: 'Kolkata → Bengaluru', delay: '+32 min', width: '50%', color: 'bg-amber-500' },
    { route: 'Hyderabad → Ahmedabad', delay: '+28 min', width: '43%', color: 'bg-amber-500' },
    { route: 'Chennai → Pune', delay: '+18 min', width: '28%', color: 'bg-amber-500' },
    { route: 'Jaipur → Lucknow', delay: '+12 min', width: '18%', color: 'bg-emerald-500' },
  ];

  // Transporter Performance
  const transportersData = [
    { name: 'Blue Dart Logistics', score: '92%', width: '92%', color: 'bg-blue-600' },
    { name: 'VRL Logistics', score: '89%', width: '89%', color: 'bg-emerald-600' },
    { name: 'Delhivery', score: '85%', width: '85%', color: 'bg-emerald-500' },
    { name: 'Ecom Express', score: '78%', width: '78%', color: 'bg-amber-500' },
    { name: 'TCI Express', score: '74%', width: '74%', color: 'bg-amber-500' },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/* 1. Shipment Status Donut */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between">
        <h3 className="font-bold text-slate-900 text-sm mb-2">Shipment Status</h3>

        <div className="flex items-center gap-4">
          <div className="w-36 h-36 relative">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={38}
                  outerRadius={55}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <span className="text-xl font-bold text-slate-900 leading-none">248</span>
              <span className="text-[10px] text-slate-400 font-semibold">Total</span>
            </div>
          </div>

          <div className="flex-1 space-y-1.5 text-xs">
            {donutData.map((item) => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }}></span>
                  <span className="font-medium text-slate-700">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{item.value} <span className="text-slate-400 font-normal">({item.percentage})</span></span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Top Routes by Delay */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-slate-900 text-sm">Top Routes by Delay</h3>
          <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">View All</button>
        </div>

        <div className="space-y-2.5">
          {routesData.map((item) => (
            <div key={item.route} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{item.route}</span>
                <span className="font-bold text-slate-900">{item.delay}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} rounded-full transition-all duration-500`} style={{ width: item.width }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Transporter Performance */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-bold text-slate-900 text-sm">Transporter Performance</h3>
          <button className="text-xs font-semibold text-blue-600 hover:text-blue-700">View All</button>
        </div>

        <div className="space-y-2.5">
          {transportersData.map((item) => (
            <div key={item.name} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{item.name}</span>
                <span className="font-bold text-slate-900">{item.score}</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className={`h-full ${item.color} rounded-full transition-all duration-500`} style={{ width: item.width }}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
