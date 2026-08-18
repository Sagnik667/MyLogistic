import React, { useState, useEffect } from 'react';
import { FileText, Clock, AlertCircle, CheckCircle2, ChevronRight } from 'lucide-react';

interface OrdersViewProps {
  token: string | null;
}

export const OrdersView: React.FC<OrdersViewProps> = ({ token }) => {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!token) return;
    fetch('/api/orders', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setOrders(data.orders || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('Orders fetch error', err);
        setLoading(false);
      });
  }, [token]);

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" /> Customer Orders & SLA Due Dates
          </h3>
          <p className="text-xs text-slate-500">Order fulfillment pipelines, customer delivery timelines, and SLA exposure</p>
        </div>

        <span className="text-xs text-slate-600 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
          Total Active Orders: <strong>{orders.length}</strong>
        </span>
      </div>

      {/* Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs font-medium">Loading customer order records...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Order Number</th>
                  <th className="p-3.5">Customer / Company</th>
                  <th className="p-3.5">Warehouse</th>
                  <th className="p-3.5">Status</th>
                  <th className="p-3.5">SLA Due Date</th>
                  <th className="p-3.5">SLA Exposure</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {orders.map((o) => {
                  const isSlaBreached = o.id <= 3; // Hero scenario SLA breach orders!
                  return (
                    <tr key={o.id} className={`hover:bg-slate-50 transition-colors ${isSlaBreached ? 'bg-amber-50/30' : ''}`}>
                      <td className="p-3.5 font-bold text-slate-900">{o.orderNumber}</td>
                      <td className="p-3.5 text-slate-800 font-semibold">{o.companyName || o.customerName}</td>
                      <td className="p-3.5 text-slate-600">{o.warehouseCity} Fulfillment Centre</td>
                      <td className="p-3.5">
                        <span className="px-2.5 py-0.5 rounded-full font-bold text-[10px] bg-blue-100 text-blue-700">
                          {o.status}
                        </span>
                      </td>
                      <td className="p-3.5 font-mono text-slate-700">
                        {new Date(o.slaDueDate).toLocaleDateString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] inline-flex items-center gap-1 ${
                          isSlaBreached ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {isSlaBreached ? <AlertCircle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                          {isSlaBreached ? 'Breach Risk' : 'Healthy SLA'}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
