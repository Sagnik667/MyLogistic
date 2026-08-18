import React, { useState } from 'react';
import { ImpactChain } from '../ImpactChain.js';
import { Network, AlertTriangle, ShieldCheck, Factory, Warehouse, Package, Users } from 'lucide-react';

interface ImpactViewProps {
  heroDelay: number;
  onOpenWhatIfModal: () => void;
}

export const ImpactView: React.FC<ImpactViewProps> = ({ heroDelay, onOpenWhatIfModal }) => {
  const isDelayed = heroDelay >= 30;
  const isHighRisk = heroDelay >= 60;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Network className="w-5 h-5 text-blue-600" /> Supply Chain Impact Propagation Explorer
          </h3>
          <p className="text-xs text-slate-500">Causal dependency graph modeling downstream inventory, production, customer orders, and SLA exposures</p>
        </div>

        <button
          onClick={onOpenWhatIfModal}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-4 py-2 rounded-lg transition-colors shadow-2xs"
        >
          Open What-If Simulator
        </button>
      </div>

      {/* Interactive Causal Chain Component */}
      <ImpactChain heroDelay={heroDelay} onOpenWhatIfModal={onOpenWhatIfModal} />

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
              <strong className={isHighRisk ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                {isHighRisk ? '400 units (Breached)' : '1,200 units'}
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
              <strong className={isHighRisk ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                {isHighRisk ? 'HIGH RISK / Line Halt Imminent' : 'HEALTHY'}
              </strong>
            </div>
            <div className="flex justify-between">
              <span>Buffer Duration:</span>
              <strong className="text-slate-700">{isHighRisk ? '1.2 hours remaining' : '18 hours remaining'}</strong>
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
              <strong className="text-slate-900">{isDelayed ? 7 : 0} orders</strong>
            </div>
            <div className="flex justify-between">
              <span>Primary Client:</span>
              <strong className="text-slate-900">Tata Motors Component Div</strong>
            </div>
            <div className="flex justify-between">
              <span>SLA Breaches Predicted:</span>
              <strong className={isHighRisk ? 'text-red-600 font-bold' : 'text-emerald-600 font-bold'}>
                {isHighRisk ? '3 Breaches ($37,500 Exposure)' : '0 Breaches'}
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
