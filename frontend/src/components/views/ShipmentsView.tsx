import React, { useState } from 'react';
import { Search, Filter, Package, Truck, Clock, Eye } from 'lucide-react';

interface ShipmentsViewProps {
  shipments: any[];
  onSelectShipment: (id: number) => void;
}

export const ShipmentsView: React.FC<ShipmentsViewProps> = ({ shipments, onSelectShipment }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filtered = shipments.filter(s => {
    const matchesSearch =
      s.trackingNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.originCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.destCity.toLowerCase().includes(searchTerm.toLowerCase()) ||
      s.driverName.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-4">
      {/* Header & Controls */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg">Shipment Operations & Visibility</h3>
          <p className="text-xs text-slate-500">Live telematics and transit monitoring across national corridors</p>
        </div>

        <div className="flex items-center gap-3">
          {/* Search */}
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search tracking, cities, driver..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-3 py-1.5 border border-slate-200 rounded-lg text-xs font-medium text-slate-900 focus:outline-none focus:border-blue-500 w-64"
            />
          </div>

          {/* Status Filter */}
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200 text-xs font-medium">
            {['ALL', 'IN_TRANSIT', 'DELAYED', 'DELIVERED'].map((st) => (
              <button
                key={st}
                onClick={() => setStatusFilter(st)}
                className={`px-2.5 py-1 rounded-md transition-all ${
                  statusFilter === st ? 'bg-white font-bold text-slate-900 shadow-2xs' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {st.replace('_', ' ')}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-200">
              <tr>
                <th className="p-3.5">Tracking #</th>
                <th className="p-3.5">Route</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Predicted Delay</th>
                <th className="p-3.5">Speed</th>
                <th className="p-3.5">Driver Name</th>
                <th className="p-3.5">Vehicle</th>
                <th className="p-3.5 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium">
              {filtered.map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                  <td className="p-3.5 font-bold text-slate-900 flex items-center gap-2">
                    <Package className="w-4 h-4 text-blue-600" />
                    {s.trackingNumber}
                  </td>
                  <td className="p-3.5 text-slate-700">{s.originCity} → {s.destCity}</td>
                  <td className="p-3.5">
                    <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] ${
                      s.delayMinutes >= 60 ? 'bg-red-100 text-red-700' : (s.delayMinutes > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700')
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="p-3.5 font-bold">
                    <span className={s.delayMinutes > 0 ? 'text-red-600' : 'text-emerald-600'}>
                      {s.delayMinutes > 0 ? `+${s.delayMinutes} min` : 'On Time'}
                    </span>
                  </td>
                  <td className="p-3.5">{s.currentSpeed} km/h</td>
                  <td className="p-3.5 text-slate-800">{s.driverName}</td>
                  <td className="p-3.5 font-mono text-slate-600">{s.vehicleNumber}</td>
                  <td className="p-3.5 text-right">
                    <button
                      onClick={() => onSelectShipment(s.id)}
                      className="bg-slate-100 hover:bg-blue-50 text-blue-600 font-bold px-3 py-1 rounded-lg border border-slate-200 transition-colors flex items-center gap-1 ml-auto text-xs"
                    >
                      <Eye className="w-3.5 h-3.5" /> Details
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
