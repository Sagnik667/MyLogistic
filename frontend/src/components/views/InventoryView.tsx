import React, { useState, useEffect } from 'react';
import { Warehouse, AlertTriangle, CheckCircle2, Edit2, Plus } from 'lucide-react';

interface InventoryViewProps {
  token: string | null;
  userRole?: string;
}

export const InventoryView: React.FC<InventoryViewProps> = ({ token, userRole }) => {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingItem, setEditingItem] = useState<any | null>(null);
  const [editQty, setEditQty] = useState<number>(0);

  useEffect(() => {
    if (!token) return;
    fetchInventory();
  }, [token]);

  const fetchInventory = () => {
    setLoading(true);
    fetch('/api/inventory', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((res) => res.json())
      .then((data) => {
        setItems(data.inventory || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Inventory fetch error', err);
        setLoading(false);
      });
  };

  const handleUpdateStock = async () => {
    if (!editingItem || !token) return;
    try {
      await fetch(`/api/inventory/${editingItem.id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ quantity: editQty }),
      });
      setEditingItem(null);
      fetchInventory();
    } catch (err) {
      console.error('Stock update error', err);
    }
  };

  const canEdit = userRole === 'ADMIN' || userRole === 'WAREHOUSE';

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Warehouse className="w-5 h-5 text-blue-600" /> Multi-Warehouse Stock & Safety Buffers
          </h3>
          <p className="text-xs text-slate-500">Real-time inventory levels, safety thresholds, and component availability</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-600 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            Total Catalog Items: <strong>{items.length}</strong>
          </span>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs overflow-hidden">
        {loading ? (
          <div className="p-8 text-center text-slate-500 text-xs font-medium">Loading inventory records from PostgreSQL...</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold text-[10px] border-b border-slate-200">
                <tr>
                  <th className="p-3.5">Product Name</th>
                  <th className="p-3.5">SKU</th>
                  <th className="p-3.5">Warehouse</th>
                  <th className="p-3.5">On Hand Qty</th>
                  <th className="p-3.5">Reserved Qty</th>
                  <th className="p-3.5">Safety Stock Threshold</th>
                  <th className="p-3.5">Stock Status</th>
                  {canEdit && <th className="p-3.5 text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium">
                {items.map((item) => {
                  const isBreached = item.quantity <= item.safetyStockLevel;
                  return (
                    <tr key={item.id} className={`hover:bg-slate-50 transition-colors ${isBreached ? 'bg-red-50/40' : ''}`}>
                      <td className="p-3.5 font-bold text-slate-900">{item.productName}</td>
                      <td className="p-3.5 font-mono text-slate-600">{item.productSku}</td>
                      <td className="p-3.5 text-slate-800">{item.warehouseName} ({item.warehouseCity})</td>
                      <td className="p-3.5 font-bold text-slate-900">{item.quantity.toLocaleString()} units</td>
                      <td className="p-3.5 text-slate-500">{item.reservedQty} units</td>
                      <td className="p-3.5 text-slate-500">{item.safetyStockLevel} units</td>
                      <td className="p-3.5">
                        <span className={`px-2.5 py-0.5 rounded-full font-bold text-[10px] inline-flex items-center gap-1 ${
                          isBreached ? 'bg-red-100 text-red-700' : 'bg-emerald-100 text-emerald-700'
                        }`}>
                          {isBreached ? <AlertTriangle className="w-3 h-3" /> : <CheckCircle2 className="w-3 h-3" />}
                          {isBreached ? 'Safety Stock Breached' : 'Optimal Buffer'}
                        </span>
                      </td>
                      {canEdit && (
                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => {
                              setEditingItem(item);
                              setEditQty(item.quantity);
                            }}
                            className="bg-slate-100 hover:bg-blue-50 text-blue-600 font-bold px-2.5 py-1 rounded-lg border border-slate-200 transition-colors text-xs inline-flex items-center gap-1 ml-auto"
                          >
                            <Edit2 className="w-3 h-3" /> Adjust
                          </button>
                        </td>
                      )}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Adjustment Modal */}
      {editingItem && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-sm w-full p-5">
            <h4 className="font-bold text-slate-900 text-base mb-1">Adjust Inventory Level</h4>
            <p className="text-xs text-slate-500 mb-4">{editingItem.productName} at {editingItem.warehouseName}</p>

            <div className="mb-4">
              <label className="block text-xs font-semibold text-slate-700 mb-1">Quantity On Hand</label>
              <input
                type="number"
                value={editQty}
                onChange={(e) => setEditQty(parseInt(e.target.value, 10) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-bold text-slate-900"
              />
            </div>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditingItem(null)}
                className="px-3 py-1.5 border border-slate-200 text-xs font-semibold rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdateStock}
                className="px-4 py-1.5 bg-blue-600 text-white text-xs font-bold rounded-lg hover:bg-blue-700"
              >
                Save Stock
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
