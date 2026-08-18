import React, { useState } from 'react';
import { PlaySquare, AlertTriangle, ArrowRight, CheckCircle2, RotateCcw, X } from 'lucide-react';

interface WhatIfModalProps {
  isOpen: boolean;
  onClose: () => void;
  shipmentId: number;
  trackingNumber: string;
  onApplyDelay: (delayMinutes: number) => void;
}

export const WhatIfModal: React.FC<WhatIfModalProps> = ({
  isOpen,
  onClose,
  shipmentId,
  trackingNumber,
  onApplyDelay,
}) => {
  const [addedDelay, setAddedDelay] = useState<number>(120); // Default +2 Hours per demo prompt!

  if (!isOpen) return null;

  // Dynamic projected consequences based on added delay
  const projectedInventory = addedDelay >= 120 ? 400 : (addedDelay >= 60 ? 600 : 900);
  const projectedProduction = addedDelay >= 120 ? 'High Risk / Halting Imminent' : (addedDelay >= 60 ? 'High Risk' : 'Healthy');
  const projectedOrders = addedDelay >= 120 ? 12 : (addedDelay >= 60 ? 7 : 4);
  const projectedSlaBreaches = addedDelay >= 120 ? 5 : (addedDelay >= 60 ? 3 : 1);
  const slaRiskPercentage = addedDelay >= 120 ? '87%' : (addedDelay >= 60 ? '65%' : '20%');

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-3xl w-full p-6 relative animate-scaleIn">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center font-bold">
            <PlaySquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-bold text-slate-900 text-lg">What-If Disruption Simulator</h3>
            <p className="text-xs text-slate-500">Project downstream supply chain consequences before disruption occurs</p>
          </div>
        </div>

        {/* Target Shipment Selector */}
        <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Target Shipment:</span>
            <span className="font-bold text-slate-900 text-sm">{trackingNumber} (Mumbai → Delhi)</span>
          </div>
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md border border-blue-200">
            Deterministic Engine Active
          </span>
        </div>

        {/* Delay Selector Presets */}
        <div className="mb-6">
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Hypothetical Delay Offset
          </label>
          <div className="grid grid-cols-4 gap-2 mb-3">
            {[
              { label: '+30 Min', value: 30 },
              { label: '+1 Hour', value: 60 },
              { label: '+2 Hours', value: 120 },
              { label: '+4 Hours', value: 240 },
            ].map((preset) => (
              <button
                key={preset.value}
                onClick={() => setAddedDelay(preset.value)}
                className={`py-2 rounded-lg font-bold text-xs transition-all ${
                  addedDelay === preset.value
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                    : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          {/* Slider */}
          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="240"
              step="15"
              value={addedDelay}
              onChange={(e) => setAddedDelay(parseInt(e.target.value, 10))}
              className="flex-1 accent-blue-600 cursor-pointer"
            />
            <span className="font-mono font-bold text-sm text-slate-900 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
              +{addedDelay} min
            </span>
          </div>
        </div>

        {/* Current vs Projected State Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {/* CURRENT STATE */}
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-500 text-xs uppercase tracking-wider mb-3">CURRENT STATE</h4>
            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                <span className="text-slate-500">Component A Inventory:</span>
                <span className="font-bold text-slate-900">1,200 units</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                <span className="text-slate-500">Production Line 3:</span>
                <span className="font-bold text-emerald-600">Healthy</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/60 pb-1.5">
                <span className="text-slate-500">Affected Customer Orders:</span>
                <span className="font-bold text-slate-900">0 orders</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SLA Breach Exposure:</span>
                <span className="font-bold text-emerald-600">Low (0%)</span>
              </div>
            </div>
          </div>

          {/* PROJECTED STATE */}
          <div className="bg-red-50/70 p-4 rounded-xl border border-red-200">
            <h4 className="font-bold text-red-700 text-xs uppercase tracking-wider mb-3">PROJECTED STATE (+{addedDelay} MIN)</h4>
            <div className="space-y-2.5 text-xs text-slate-700">
              <div className="flex justify-between border-b border-red-200/60 pb-1.5">
                <span className="text-slate-500">Component A Inventory:</span>
                <span className="font-bold text-red-700">{projectedInventory} units (Breached)</span>
              </div>
              <div className="flex justify-between border-b border-red-200/60 pb-1.5">
                <span className="text-slate-500">Production Line 3:</span>
                <span className="font-bold text-red-700">{projectedProduction}</span>
              </div>
              <div className="flex justify-between border-b border-red-200/60 pb-1.5">
                <span className="text-slate-500">Affected Customer Orders:</span>
                <span className="font-bold text-red-700">{projectedOrders} orders</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SLA Breach Exposure:</span>
                <span className="font-bold text-red-700">{slaRiskPercentage} ({projectedSlaBreaches} Breaches)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Explanatory summary */}
        <p className="text-xs text-slate-500 mb-6 bg-blue-50/50 p-3 rounded-lg border border-blue-100 italic">
          "Simulating an additional +{addedDelay} min delay causes Component A inventory at Delhi Warehouse to drop to {projectedInventory} units (below safety stock threshold of 500), forcing Production Line 3 into high risk and putting {projectedOrders} customer orders at imminent SLA penalty exposure."
        </p>

        {/* Footer Actions */}
        <div className="flex items-center justify-end gap-3 pt-3 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onApplyDelay(addedDelay);
              onClose();
            }}
            className="px-5 py-2 text-xs font-bold bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-2xs"
          >
            Apply Simulation to Live Telemetry
          </button>
        </div>
      </div>
    </div>
  );
};
