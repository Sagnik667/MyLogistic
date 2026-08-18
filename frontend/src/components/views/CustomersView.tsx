import React, { useState, useEffect } from 'react';
import { Users, Mail, MapPin, Building2, Package } from 'lucide-react';

interface CustomersViewProps {
  token: string | null;
}

export const CustomersView: React.FC<CustomersViewProps> = ({ token }) => {
  const [customers, setCustomers] = useState<any[]>([]);

  useEffect(() => {
    if (!token) return;
    fetch('/api/orders', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        // Build unique customer directory list
        const custMap = new Map();
        (data.orders || []).forEach((o: any) => {
          if (!custMap.has(o.customerId)) {
            custMap.set(o.customerId, {
              id: o.customerId,
              name: o.customerName || 'Customer',
              companyName: o.companyName || 'Enterprise Partner',
              email: `contact@${(o.companyName || 'client').toLowerCase().replace(/\s+/g, '')}.com`,
              city: o.warehouseCity || 'Delhi',
              activeOrders: 1,
            });
          } else {
            custMap.get(o.customerId).activeOrders += 1;
          }
        });
        setCustomers(Array.from(custMap.values()));
      })
      .catch(console.error);
  }, [token]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <Users className="w-5 h-5 text-blue-600" /> Enterprise Customer Directory & Accounts
        </h3>
        <p className="text-xs text-slate-500 font-medium">B2B client organizations, order history, and account managers</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {customers.map((c) => (
          <div key={c.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-bold text-slate-900 text-sm">{c.companyName}</span>
              <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2 py-0.5 rounded">B2B Account</span>
            </div>

            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-400">Account Lead:</span>
                <span className="font-bold text-slate-900">{c.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Email:</span>
                <a href={`mailto:${c.email}`} className="font-semibold text-blue-600 hover:underline">{c.email}</a>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">City Hub:</span>
                <span className="font-medium text-slate-800">{c.city}</span>
              </div>
            </div>

            <div className="bg-slate-50 p-2 rounded-lg border border-slate-200 text-xs flex justify-between">
              <span className="text-slate-500">Active SLA Orders:</span>
              <span className="font-bold text-slate-900">{c.activeOrders} orders</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
