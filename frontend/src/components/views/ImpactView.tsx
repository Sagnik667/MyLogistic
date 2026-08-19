import React, { useState } from 'react';
import { ImpactChain } from '../ImpactChain.js';
import { DependencyGraph } from '../DependencyGraph.js';
import { Network, AlertTriangle, ShieldCheck, Factory, Warehouse, Package, Users } from 'lucide-react';

interface ImpactViewProps {
  heroDelay: number;
  onOpenWhatIfModal: () => void;
}

export const ImpactView: React.FC<ImpactViewProps> = ({ heroDelay, onOpenWhatIfModal }) => {
  const isDelayed = heroDelay >= 30;
  const isHighRisk = heroDelay >= 60;
  const isCritical = heroDelay >= 180;

  const affectedOrdersCount = isCritical ? 12 : (isHighRisk ? 7 : (isDelayed ? 4 : 0));
  const slaBreachText = isCritical 
    ? '5 Breaches ($62,500 Exposure)' 
    : (isHighRisk ? '3 Breaches ($37,500 Exposure)' : (isDelayed ? '1 Breach ($12,500 Exposure)' : '0 Breaches'));

  const inventoryText = isCritical 
    ? '400 units (Breached)' 
    : (isHighRisk ? '600 units (Below Safety Stock)' : (isDelayed ? '900 units' : '1,200 units'));

  const lineStatusText = isCritical 
    ? 'HIGH RISK / Line Halt Imminent' 
    : (isHighRisk ? 'HIGH RISK' : (isDelayed ? 'WATCH' : 'HEALTHY'));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" /> Impact Intelligence — Hybrid Propagation Explorer
          </h3>
          <p className="text-xs text-slate-500">Separated summary impact chain alongside live continuous operational dependency graph</p>
        </div>

        <button
          onClick={onOpenWhatIfModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors shadow-2xs"
        >
          Open What-If Simulator
        </button>
      </div>

      {/* 1. TOP SECTION: 5 Separated Impact Cards */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 px-1 flex items-center justify-between">
          <span>CURRENT IMPACT CHAIN (PRIMARY SUMMARY)</span>
          <span className="text-[10px] text-slate-400 font-normal normal-case">Answers: "What is happening?"</span>
        </div>
        <ImpactChain heroDelay={heroDelay} onOpenWhatIfModal={onOpenWhatIfModal} />
      </div>

      {/* 2. BOTTOM SECTION: Real Continuous Dependency Graph */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2 px-1 flex items-center justify-between">
          <span>OPERATIONAL DEPENDENCY GRAPH & PROPAGATION LAYER</span>
          <span className="text-[10px] text-slate-400 font-normal normal-case">Answers: "How are these consequences connected?"</span>
        </div>
        <DependencyGraph heroDelay={heroDelay} onOpenWhatIfModal={onOpenWhatIfModal} />
      </div>

      {/* Affected Entities Detailed Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* 1. Affected Component Inventory */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
            <Warehouse className="w-4 h-4 text-amber-500" />
            <h4 className="font-bold text-slate-900 text-sm">Affected Inventory Stock</h4>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Target Component:</span>
              <strong className="text-slate-900">Component A (Microcontroller)</strong>
            </div>
            <div className="flex justify-between">
              <span>Fulfillment Centre:</span>
              <strong className="text-slate-900">Delhi Northern Hub</strong>
            </div>
            <div className="flex justify-between">
              <span>Projected Level:</span>
              <strong className={(isHighRisk || isCritical) ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                {inventoryText}
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Safety Threshold:</span>
              <strong className="text-slate-700">500 units</strong>
            </div>
          </div>
        </div>

        {/* 2. Affected Production Line */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
            <Factory className="w-4 h-4 text-red-500" />
            <h4 className="font-bold text-slate-900 text-sm">Assembly Line Risk</h4>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Production Line:</span>
              <strong className="text-slate-900">Line 3 (Delhi EV Plant)</strong>
            </div>
            <div className="flex justify-between">
              <span>Daily Requirement:</span>
              <strong className="text-slate-900">300 units/day</strong>
            </div>
            <div className="flex justify-between">
              <span>Operating Status:</span>
              <strong className={(isHighRisk || isCritical) ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                {lineStatusText}
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Buffer Duration:</span>
              <strong className="text-slate-700">{(isHighRisk || isCritical) ? '1.2 hours remaining' : '18 hours remaining'}</strong>
            </div>
          </div>
        </div>

        {/* 3. Affected Customer Orders & SLA */}
        <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-2">
            <Users className="w-4 h-4 text-purple-500" />
            <h4 className="font-bold text-slate-900 text-sm">Customer Orders & SLA Penalty</h4>
          </div>
          <div className="space-y-1.5 text-xs text-slate-600">
            <div className="flex justify-between">
              <span>Orders Affected:</span>
              <strong className="text-slate-900">{affectedOrdersCount} orders</strong>
            </div>
            <div className="flex justify-between">
              <span>Primary Client:</span>
              <strong className="text-slate-900">Tata Motors Component Div</strong>
            </div>
            <div className="flex justify-between">
              <span>SLA Breaches Predicted:</span>
              <strong className={isDelayed ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                {slaBreachText}
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Exposure Window:</span>
              <strong className="text-slate-700">May 25, 12:00 PM</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
