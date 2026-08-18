import React, { useState, useEffect } from 'react';
import { Warehouse, MapPin, Shield, Package } from 'lucide-react';

interface WarehousesViewProps {
  token: string | null;
}

export const WarehousesView: React.FC<WarehousesViewProps> = ({ token }) => {
  const [warehouses, setWarehouses] = useState<any[]>([]);

  useEffect(() => {
    if (!token) return;
    fetch('/api/warehouses', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setWarehouses(data.warehouses || []))
      .catch(console.error);
  }, [token]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <Warehouse className="w-5 h-5 text-blue-600" /> Fulfillment & Assembly Hub Network
        </h3>
        <p className="text-xs text-slate-500">Central distribution hubs, storage capacities, and safety thresholds</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {warehouses.map((w) => (
          <div key={w.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{w.code}</span>
              <span className="text-xs font-bold text-slate-500 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-red-500" /> {w.city}
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-base">{w.name}</h4>

            <div className="grid grid-cols-2 gap-2 text-xs text-slate-600">
              <div className="bg-slate-50 p-2 rounded border border-slate-200">
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">Capacity</span>
                <span className="font-bold text-slate-900">{w.capacity.toLocaleString()} sq ft</span>
              </div>
              <div className="bg-slate-50 p-2 rounded border border-slate-200">
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">Safety Threshold</span>
                <span className="font-bold text-slate-900">{w.safetyStockThreshold} units</span>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 flex justify-between">
              <span>Coordinates:</span>
              <span className="font-mono text-slate-700">{w.lat.toFixed(4)}, {w.lng.toFixed(4)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
