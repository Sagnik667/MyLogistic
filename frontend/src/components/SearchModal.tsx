import React, { useState } from 'react';
import { Search, X, Package, FileText, Warehouse, Users, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  shipments: any[];
  orders: any[];
  warehouses: any[];
  onSelectShipment: (id: number) => void;
  onNavigateTab: (tab: string) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  shipments,
  orders,
  warehouses,
  onSelectShipment,
  onNavigateTab,
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filteredShipments = shipments.filter(s =>
    s.trackingNumber.toLowerCase().includes(query.toLowerCase()) ||
    s.originCity.toLowerCase().includes(query.toLowerCase()) ||
    s.destCity.toLowerCase().includes(query.toLowerCase()) ||
    s.driverName.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  const filteredOrders = orders.filter(o =>
    o.orderNumber.toLowerCase().includes(query.toLowerCase()) ||
    (o.customerName && o.customerName.toLowerCase().includes(query.toLowerCase())) ||
    (o.companyName && o.companyName.toLowerCase().includes(query.toLowerCase()))
  ).slice(0, 4);

  const filteredWarehouses = warehouses.filter(w =>
    w.name.toLowerCase().includes(query.toLowerCase()) ||
    w.city.toLowerCase().includes(query.toLowerCase()) ||
    w.code.toLowerCase().includes(query.toLowerCase())
  ).slice(0, 4);

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-start justify-center pt-20 p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-xl w-full overflow-hidden animate-scaleIn">
        {/* Search Bar Input */}
        <div className="p-4 border-b border-slate-100 flex items-center gap-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            type="text"
            placeholder="Search shipments (SHP-1042), orders (ORD-1001), warehouses, drivers..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 text-sm font-medium text-slate-900 focus:outline-none placeholder:text-slate-400"
            autoFocus
          />
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-slate-700 rounded-lg">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-96 overflow-y-auto p-4 space-y-4 text-xs">
          {/* Shipments Results */}
          {filteredShipments.length > 0 && (
            <div>
              <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2 flex items-center gap-1.5">
                <Package className="w-3.5 h-3.5" /> Shipments ({filteredShipments.length})
              </div>
              <div className="space-y-1">
                {filteredShipments.map((s) => (
                  <div
                    key={s.id}
                    onClick={() => {
                      onSelectShipment(s.id);
                      onNavigateTab('command-centre');
                      onClose();
                    }}
                    className="p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{s.trackingNumber}</span>
                      <span className="text-slate-500 ml-2 font-medium">{s.originCity} → {s.destCity}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        s.delayMinutes >= 60 ? 'bg-red-100 text-red-700' : (s.delayMinutes > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700')
                      }`}>
                        {s.delayMinutes > 0 ? `+${s.delayMinutes}m` : 'On Time'}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Orders Results */}
          {filteredOrders.length > 0 && (
            <div>
              <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" /> Customer Orders ({filteredOrders.length})
              </div>
              <div className="space-y-1">
                {filteredOrders.map((o) => (
                  <div
                    key={o.id}
                    onClick={() => {
                      onNavigateTab('orders');
                      onClose();
                    }}
                    className="p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{o.orderNumber}</span>
                      <span className="text-slate-500 ml-2 font-medium">{o.companyName || o.customerName}</span>
                    </div>
                    <span className="text-slate-400 font-medium">{o.status}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Warehouses Results */}
          {filteredWarehouses.length > 0 && (
            <div>
              <div className="font-bold text-slate-400 uppercase tracking-wider text-[10px] mb-2 flex items-center gap-1.5">
                <Warehouse className="w-3.5 h-3.5" /> Warehouses ({filteredWarehouses.length})
              </div>
              <div className="space-y-1">
                {filteredWarehouses.map((w) => (
                  <div
                    key={w.id}
                    onClick={() => {
                      onNavigateTab('warehouses');
                      onClose();
                    }}
                    className="p-2.5 rounded-lg border border-slate-100 hover:bg-slate-50 flex items-center justify-between cursor-pointer transition-colors"
                  >
                    <div>
                      <span className="font-bold text-slate-900">{w.name}</span>
                      <span className="text-slate-500 ml-2 font-medium">({w.code})</span>
                    </div>
                    <span className="text-slate-400 font-medium">{w.city}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {query && filteredShipments.length === 0 && filteredOrders.length === 0 && filteredWarehouses.length === 0 && (
            <div className="p-8 text-center text-slate-400">
              No matching logistics entities found for "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
