import React from 'react';
import { Package, Truck, AlertTriangle, CheckCircle2, Target, ArrowUpRight, ArrowDownRight } from 'lucide-react';

interface KpiData {
  totalShipments: number;
  activeShipments: number;
  atRiskShipments: number;
  delivered: number;
  onTimePercentage: number;
}

interface KpiCardsProps {
  data: KpiData;
}

export const KpiCards: React.FC<KpiCardsProps> = ({ data }) => {
  const cards = [
    {
      title: 'Total Shipments',
      value: data.totalShipments.toLocaleString(),
      change: '↑ 12.5% vs last week',
      isPositive: true,
      icon: Package,
      bgColor: 'bg-blue-50',
      iconColor: 'bg-blue-600 text-white',
    },
    {
      title: 'Active Shipments',
      value: data.activeShipments.toLocaleString(),
      change: '↑ 8.2% vs last week',
      isPositive: true,
      icon: Truck,
      bgColor: 'bg-emerald-50',
      iconColor: 'bg-emerald-600 text-white',
    },
    {
      title: 'At Risk',
      value: data.atRiskShipments.toLocaleString(),
      change: '↓ 15.4% vs last week',
      isPositive: true, // fewer at risk is positive
      icon: AlertTriangle,
      bgColor: 'bg-amber-50',
      iconColor: 'bg-amber-500 text-white',
    },
    {
      title: 'Delivered',
      value: data.delivered.toLocaleString(),
      change: '↑ 18.7% vs last week',
      isPositive: true,
      icon: CheckCircle2,
      bgColor: 'bg-purple-50',
      iconColor: 'bg-purple-600 text-white',
    },
    {
      title: 'On-Time Delivery',
      value: `${data.onTimePercentage}%`,
      change: '↑ 6.3% vs last week',
      isPositive: true,
      icon: Target,
      bgColor: 'bg-sky-50',
      iconColor: 'bg-sky-600 text-white',
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 mb-6">
      {cards.map((card, idx) => {
        const Icon = card.icon;
        return (
          <div key={idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs hover:shadow-xs transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-slate-500">{card.title}</span>
              <div className={`w-8 h-8 rounded-lg ${card.iconColor} flex items-center justify-center shadow-2xs`}>
                <Icon className="w-4 h-4" />
              </div>
            </div>
            <div className="text-2xl font-bold text-slate-900 tracking-tight mb-1">
              {card.value}
            </div>
            <div className="flex items-center gap-1 text-xs font-medium">
              <span className={card.isPositive ? 'text-emerald-600' : 'text-red-600'}>
                {card.change}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
};
