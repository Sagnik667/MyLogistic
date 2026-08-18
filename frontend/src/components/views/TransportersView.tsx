import React, { useState, useEffect } from 'react';
import { Truck, Star, Phone, User, Award } from 'lucide-react';

interface TransportersViewProps {
  token: string | null;
}

export const TransportersView: React.FC<TransportersViewProps> = ({ token }) => {
  const [transporters, setTransporters] = useState<any[]>([]);

  useEffect(() => {
    if (!token) return;
    fetch('/api/transporters', {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => setTransporters(data.transporters || []))
      .catch(console.error);
  }, [token]);

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
        <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <Truck className="w-5 h-5 text-blue-600" /> Authorized Transporter Directory & Performance
        </h3>
        <p className="text-xs text-slate-500 font-medium">Logistics carriers, driver contracts, ratings, and SLA compliance scores</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {transporters.map((t) => (
          <div key={t.id} className="bg-white p-5 rounded-xl border border-slate-200 shadow-2xs space-y-3">
            <div className="flex items-center justify-between border-b border-slate-100 pb-2">
              <span className="font-mono text-xs font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">{t.code}</span>
              <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" /> {t.rating} / 5.0
              </span>
            </div>

            <h4 className="font-bold text-slate-900 text-base">{t.name}</h4>

            <div className="space-y-1.5 text-xs text-slate-600">
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Contact Person:</span>
                <span className="font-bold text-slate-800 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-600" /> {t.contactName}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Dispatch Phone:</span>
                <a href={`tel:${t.phone}`} className="font-semibold text-blue-600 hover:underline flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> {t.phone}
                </a>
              </div>
            </div>

            <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-xs flex justify-between items-center">
              <span className="text-slate-500">Service Rating:</span>
              <span className="font-bold text-emerald-600 flex items-center gap-1">
                <Award className="w-3.5 h-3.5" /> Tier 1 Preferred
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
