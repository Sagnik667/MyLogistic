import React, { useState } from 'react';
import { Truck, Warehouse, Factory, Users, ShieldAlert, ArrowRight, Play, CheckCircle } from 'lucide-react';

interface ImpactChainProps {
  heroDelay: number;
  onOpenWhatIfModal: () => void;
  onNavigateTab?: (tab: string) => void;
}

export const ImpactChain: React.FC<ImpactChainProps> = ({ heroDelay, onOpenWhatIfModal, onNavigateTab }) => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  const isDelayed = heroDelay >= 30;
  const isHighRisk = heroDelay >= 60;
  const isCritical = heroDelay >= 180;

  // Dynamic calculations based on exact delay duration applied
  const inventoryQty = isCritical ? '400 units' : (isHighRisk ? '600 units' : (isDelayed ? '900 units' : '1,200 units'));
  const inventoryStatus = isCritical ? 'Breached (<500)' : (isHighRisk ? 'Below Safety Stock' : 'Sufficient Buffer');
  
  const productionStatus = isCritical ? 'Line Halt Imminent' : (isHighRisk ? 'High Risk' : 'Normal Assembly');
  const productionDetailStatus = isCritical ? 'LINE HALT IMMINENT' : (isHighRisk ? 'HIGH RISK' : 'HEALTHY');
  
  const affectedOrdersCount = isCritical ? 12 : (isHighRisk ? 7 : (isDelayed ? 4 : 0));
  const slaBreachesCount = isCritical ? 5 : (isHighRisk ? 3 : (isDelayed ? 1 : 0));
  const slaPenalty = isCritical ? '$62,500 penalty exposure' : (isHighRisk ? '$37,500 penalty exposure' : (isDelayed ? '$12,500 penalty exposure' : '$0'));
  const slaExposureLevel = isCritical ? 'CRITICAL (87% probability)' : (isHighRisk ? 'HIGH (65% probability)' : (isDelayed ? 'MEDIUM (20% probability)' : 'LOW (0%)'));

  const nodes = [
    {
      id: 'shipment',
      type: 'Shipment Delayed',
      icon: Truck,
      title: 'SHP-1042',
      subtitle: isDelayed ? `+${heroDelay} min` : 'On Time',
      badgeColor: isHighRisk ? 'bg-red-100 text-red-700' : (isDelayed ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'),
      iconBg: isHighRisk ? 'bg-red-50 text-red-600 border-red-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200',
      details: {
        route: 'Mumbai → Delhi',
        driver: 'Ravi Sharma (+91 98765 43210)',
        transporter: 'Blue Dart Logistics',
        vehicle: 'MH-04-AB-1042',
        currentSpeed: isDelayed ? '35 km/h' : '65 km/h',
      },
    },
    {
      id: 'inventory',
      type: 'Inventory Risk',
      icon: Warehouse,
      title: 'Component A',
      subtitle: inventoryStatus,
      badgeColor: (isHighRisk || isCritical) ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700',
      iconBg: (isHighRisk || isCritical) ? 'bg-red-50 text-red-600 border-red-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200',
      details: {
        warehouse: 'Delhi Northern Fulfillment Centre',
        currentLevel: inventoryQty,
        safetyThreshold: '500 units',
        dailyRequirement: '300 units/day',
      },
    },
    {
      id: 'production',
      type: 'Production Risk',
      icon: Factory,
      title: 'Line 3',
      subtitle: productionStatus,
      badgeColor: (isHighRisk || isCritical) ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700',
      iconBg: (isHighRisk || isCritical) ? 'bg-red-50 text-red-600 border-red-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200',
      details: {
        facility: 'Delhi EV Assembly Plant',
        impact: (isHighRisk || isCritical) ? 'Component starvation within 1.2 hrs' : 'Operating within safe parameters',
        status: productionDetailStatus,
      },
    },
    {
      id: 'orders',
      type: 'Orders Affected',
      icon: Users,
      title: `${affectedOrdersCount} Orders`,
      subtitle: isDelayed ? 'Affected' : 'On Schedule',
      badgeColor: isDelayed ? 'bg-purple-100 text-purple-700' : 'bg-emerald-100 text-emerald-700',
      iconBg: isDelayed ? 'bg-purple-50 text-purple-600 border-purple-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200',
      details: {
        orderList: isCritical 
          ? ['ORD-2026-1001', 'ORD-2026-1002', 'ORD-2026-1003', 'ORD-2026-1004', 'ORD-2026-1005', 'ORD-2026-1006', 'ORD-2026-1007', 'ORD-2026-1008', 'ORD-2026-1009', 'ORD-2026-1010', 'ORD-2026-1011', 'ORD-2026-1012']
          : ['ORD-2026-1001', 'ORD-2026-1002', 'ORD-2026-1003', 'ORD-2026-1004', 'ORD-2026-1005', 'ORD-2026-1006', 'ORD-2026-1007'],
        primaryClient: 'Tata Motors Component Div',
      },
    },
    {
      id: 'sla',
      type: 'SLA Risk',
      icon: ShieldAlert,
      title: `${slaBreachesCount} SLA`,
      subtitle: slaBreachesCount > 0 ? 'Breaches' : 'Low Risk',
      badgeColor: slaBreachesCount > 0 ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700',
      iconBg: slaBreachesCount > 0 ? 'bg-red-50 text-red-600 border-red-200' : 'bg-emerald-50 text-emerald-600 border-emerald-200',
      details: {
        exposureLevel: slaExposureLevel,
        penaltyRisk: slaPenalty,
        dueWindow: 'May 25, 12:00 PM',
      },
    },
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-5 mb-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-bold text-slate-900 text-base">Impact Intelligence</h3>
          <p className="text-xs text-slate-500">Dependency-Aware Supply-Chain Disruption Propagation Engine</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateTab && onNavigateTab('impact')}
            className="text-xs font-semibold text-slate-700 hover:text-slate-900 border border-slate-200 px-3 py-1.5 rounded-lg hover:bg-slate-50 transition-colors shadow-2xs cursor-pointer flex items-center gap-1"
          >
            View Full Impact Graph
          </button>
          <button
            onClick={onOpenWhatIfModal}
            className="text-xs font-semibold bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 transition-colors shadow-2xs flex items-center gap-1.5 cursor-pointer"
          >
            <Play className="w-3.5 h-3.5 fill-current" />
            Simulate Impact
          </button>
        </div>
      </div>

      {/* Causal Graph Chain */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-center relative">
        {nodes.map((node, index) => {
          const Icon = node.icon;
          const isSelected = selectedNode === node.id;

          return (
            <React.Fragment key={node.id}>
              <div
                onClick={() => setSelectedNode(isSelected ? null : node.id)}
                className={`p-3 rounded-xl border transition-all cursor-pointer relative ${
                  isSelected ? 'ring-2 ring-blue-500 border-blue-500 bg-blue-50/20' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  {node.type}
                </div>

                <div className="flex items-center gap-2.5 mb-2">
                  <div className={`w-8 h-8 rounded-lg border flex items-center justify-center ${node.iconBg}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm leading-tight">{node.title}</h4>
                    <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full inline-block mt-0.5 ${node.badgeColor}`}>
                      {node.subtitle}
                    </span>
                  </div>
                </div>
              </div>

              {/* Connecting Arrow for desktop */}
              {index < nodes.length - 1 && (
                <div className="hidden md:flex justify-center text-slate-300 pointer-events-none -mx-3">
                  <ArrowRight className="w-5 h-5 text-slate-400" />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>

      {/* Node Details Popover / Exposer (Requirement #4) */}
      {selectedNode && (
        <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-700 animate-fadeIn">
          <div className="flex items-center justify-between mb-2">
            <span className="font-bold text-slate-900 text-sm uppercase tracking-wide">
              Detailed Node Telemetry — {nodes.find(n => n.id === selectedNode)?.type}
            </span>
            <button
              onClick={() => setSelectedNode(null)}
              className="text-slate-400 hover:text-slate-700 font-bold"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-white p-3 rounded-lg border border-slate-200">
            {Object.entries(nodes.find(n => n.id === selectedNode)?.details || {}).map(([key, val]) => (
              <div key={key}>
                <span className="text-[10px] text-slate-400 font-semibold uppercase">{key}</span>
                <p className="font-bold text-slate-900 mt-0.5">{Array.isArray(val) ? val.join(', ') : val}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
