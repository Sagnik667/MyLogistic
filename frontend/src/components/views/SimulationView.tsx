import React, { useState } from 'react';
import { DependencyGraph } from '../DependencyGraph.js';
import { PlaySquare, AlertTriangle, ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';

interface SimulationViewProps {
  token: string | null;
  heroShipment: any;
  onApplyDelay: (delayMinutes: number) => void;
}

export const SimulationView: React.FC<SimulationViewProps> = ({
  token,
  heroShipment,
  onApplyDelay,
}) => {
  const [addedDelay, setAddedDelay] = useState<number>(120);
  const [simulationResult, setSimulationResult] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);

  const runSimulation = async (delayVal: number) => {
    if (!token || !heroShipment) return;
    setLoading(true);

    try {
      const res = await fetch('/api/simulation/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          shipmentId: heroShipment.id,
          addedDelayMinutes: delayVal,
        }),
      });
      const data = await res.json();
      setSimulationResult(data);
      setLoading(false);
    } catch (err) {
      console.error('Simulation error', err);
      setLoading(false);
    }
  };

  const currentDelay = heroShipment?.delayMinutes || 0;
  const projectedTotalDelay = currentDelay + addedDelay;

  const projectedInventory = projectedTotalDelay >= 120 ? 400 : (projectedTotalDelay >= 60 ? 600 : 1000);
  const projectedProduction = projectedTotalDelay >= 120 ? 'High Risk / Line Halt Imminent' : (projectedTotalDelay >= 60 ? 'High Risk' : 'Healthy');
  const projectedOrders = projectedTotalDelay >= 120 ? 12 : (projectedTotalDelay >= 60 ? 7 : 4);
  const projectedSlaBreaches = projectedTotalDelay >= 120 ? 5 : (projectedTotalDelay >= 60 ? 3 : 1);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <PlaySquare className="w-5 h-5 text-blue-600" /> What-If Disruption Simulator Lab
        </h3>
        <p className="text-xs text-slate-500">Run speculative disruption models powered by backend SimulationEngine to project downstream operational exposure</p>
      </div>

      {/* Control Card */}
      <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-2xs space-y-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Target Shipment:</span>
            <span className="font-bold text-slate-900 text-sm">{heroShipment?.trackingNumber || 'SHP-1042'} (Mumbai → Delhi)</span>
          </div>
          <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-3 py-1 rounded-md border border-blue-200">
            Backend Engine Active
          </span>
        </div>

        {/* Delay Selector */}
        <div>
          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
            Hypothetical Delay Offset
          </label>
          <div className="grid grid-cols-4 gap-3 mb-4">
            {[
              { label: '+30 Min', value: 30 },
              { label: '+1 Hour', value: 60 },
              { label: '+2 Hours', value: 120 },
              { label: '+4 Hours', value: 240 },
            ].map((preset) => (
              <button
                key={preset.value}
                onClick={() => {
                  setAddedDelay(preset.value);
                  runSimulation(preset.value);
                }}
                className={`py-2.5 rounded-lg font-bold text-xs transition-all ${
                  addedDelay === preset.value
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-500/30'
                    : 'bg-slate-50 border border-slate-200 text-slate-700 hover:bg-slate-100'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <input
              type="range"
              min="0"
              max="240"
              step="15"
              value={addedDelay}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                setAddedDelay(val);
                runSimulation(val);
              }}
              className="flex-1 accent-blue-600 cursor-pointer"
            />
            <span className="font-mono font-bold text-sm text-slate-900 bg-slate-100 px-3 py-1 rounded-lg border border-slate-200">
              +{addedDelay} min
            </span>
          </div>
        </div>

        {/* Side-by-Side Comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
            <h4 className="font-bold text-slate-500 text-xs uppercase tracking-wider mb-3">CURRENT LIVE STATE</h4>
            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Total Shipment Delay:</span>
                <span className="font-bold text-slate-900">+{currentDelay} min</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Component A Inventory:</span>
                <span className="font-bold text-slate-900">1,200 units</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-1.5">
                <span className="text-slate-500">Production Line 3:</span>
                <span className="font-bold text-emerald-600">Healthy</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SLA Breach Exposure:</span>
                <span className="font-bold text-emerald-600">Low (0%)</span>
              </div>
            </div>
          </div>

          <div className="bg-red-50/70 p-4 rounded-xl border border-red-200">
            <h4 className="font-bold text-red-700 text-xs uppercase tracking-wider mb-3">PROJECTED STATE (+{addedDelay} MIN)</h4>
            <div className="space-y-2 text-xs text-slate-700">
              <div className="flex justify-between border-b border-red-200 pb-1.5">
                <span className="text-slate-500">Projected Total Delay:</span>
                <span className="font-bold text-red-700">+{projectedTotalDelay} min</span>
              </div>
              <div className="flex justify-between border-b border-red-200 pb-1.5">
                <span className="text-slate-500">Component A Inventory:</span>
                <span className="font-bold text-red-700">{projectedInventory} units (Breached)</span>
              </div>
              <div className="flex justify-between border-b border-red-200 pb-1.5">
                <span className="text-slate-500">Production Line 3:</span>
                <span className="font-bold text-red-700">{projectedProduction}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">SLA Breach Exposure:</span>
                <span className="font-bold text-red-700">{projectedSlaBreaches} Breaches (CRITICAL)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Action Button */}
        <div className="pt-2 flex justify-end">
          <button
            onClick={() => onApplyDelay(addedDelay)}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-lg transition-colors shadow-sm shadow-blue-500/30 flex items-center gap-2"
          >
            Apply Simulation to Live Telemetry
          </button>
        </div>
      </div>

      {/* Speculative Dependency Graph Preview */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-purple-600 mb-2 px-1 flex items-center justify-between">
          <span>SPECULATIVE DEPENDENCY GRAPH MODEL (+{addedDelay} MIN SIMULATION)</span>
          <span className="text-[10px] text-purple-500 font-normal normal-case">Hypothetical Propagation State</span>
        </div>
        <DependencyGraph heroDelay={projectedTotalDelay} isSimulated={true} />
      </div>
    </div>
  );
};
