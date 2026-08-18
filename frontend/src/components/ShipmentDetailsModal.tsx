import React, { useState, useEffect } from 'react';
import { X, Truck, Clock, MapPin, User, Phone, AlertTriangle, ShieldCheck, CheckCircle2, ChevronRight } from 'lucide-react';

interface ShipmentDetailsModalProps {
  shipmentId: number | null;
  isOpen: boolean;
  onClose: () => void;
  token: string | null;
}

export const ShipmentDetailsModal: React.FC<ShipmentDetailsModalProps> = ({
  shipmentId,
  isOpen,
  onClose,
  token,
}) => {
  const [details, setDetails] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isOpen || !shipmentId || !token) return;
    setLoading(true);

    fetch(`/api/shipments/${shipmentId}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(data => {
        setDetails(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Failed to load shipment detail', err);
        setLoading(false);
      });
  }, [shipmentId, isOpen, token]);

  if (!isOpen || !shipmentId) return null;

  const shp = details?.shipment;
  const eta = details?.etaBreakdown;
  const impact = details?.impactData;
  const events = details?.events || [];

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xl max-w-2xl w-full p-6 relative max-h-[85vh] overflow-y-auto animate-scaleIn">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-700 p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        {loading || !shp ? (
          <div className="p-8 text-center text-slate-500 font-medium">Loading shipment telemetry & impact data...</div>
        ) : (
          <div className="space-y-5">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-slate-900 text-lg">{shp.trackingNumber}</h3>
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                    shp.delayMinutes >= 60 ? 'bg-red-100 text-red-700' : (shp.delayMinutes > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700')
                  }`}>
                    {shp.status}
                  </span>
                </div>
                <p className="text-xs text-slate-500 font-medium mt-0.5">{shp.originCity} → {shp.destCity}</p>
              </div>

              <div className="text-right">
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">Predicted ETA</span>
                <span className="font-bold text-slate-900 text-sm">
                  {new Date(shp.predictedEta).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
                <span className={`text-xs font-bold block ${shp.delayMinutes > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {shp.delayMinutes > 0 ? `+${shp.delayMinutes} min delay` : 'On Schedule'}
                </span>
              </div>
            </div>

            {/* Driver & Vehicle Metadata */}
            <div className="grid grid-cols-3 gap-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
              <div>
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">Driver</span>
                <span className="font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                  <User className="w-3.5 h-3.5 text-blue-600" /> {shp.driverName}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">Vehicle Number</span>
                <span className="font-mono font-bold text-slate-900 flex items-center gap-1 mt-0.5">
                  <Truck className="w-3.5 h-3.5 text-blue-600" /> {shp.vehicleNumber}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-semibold uppercase block">Contact Phone</span>
                <a href={`tel:${shp.driverPhone}`} className="font-semibold text-blue-600 hover:underline flex items-center gap-1 mt-0.5">
                  <Phone className="w-3.5 h-3.5" /> {shp.driverPhone}
                </a>
              </div>
            </div>

            {/* Explainable ETA Factors Breakdown */}
            {eta?.factors && (
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200 text-xs">
                <h4 className="font-bold text-slate-900 mb-2 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-blue-600" /> Explainable ETA Factors Decomposition
                </h4>
                <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-[9px] text-slate-400 font-semibold block">Route Delay</span>
                    <span className="font-bold text-slate-900">+{eta.factors.routeDelay}m</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-[9px] text-slate-400 font-semibold block">Lane Delay</span>
                    <span className="font-bold text-slate-900">+{eta.factors.historicalLaneDelay}m</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-[9px] text-slate-400 font-semibold block">Speed Delay</span>
                    <span className="font-bold text-slate-900">+{eta.factors.currentSpeedDelay}m</span>
                  </div>
                  <div className="bg-white p-2 rounded border border-slate-200">
                    <span className="text-[9px] text-slate-400 font-semibold block">Facility Dwell</span>
                    <span className="font-bold text-slate-900">+{eta.factors.facilityDwell}m</span>
                  </div>
                </div>
              </div>
            )}

            {/* Event Timeline History */}
            <div>
              <h4 className="font-bold text-slate-900 text-xs mb-2 uppercase tracking-wider">Shipment Events Log</h4>
              <div className="space-y-2 text-xs">
                {events.map((evt: any) => (
                  <div key={evt.id} className="p-2.5 rounded-lg border border-slate-100 bg-slate-50 flex items-start gap-2.5">
                    <div className="w-6 h-6 rounded bg-blue-100 text-blue-600 flex items-center justify-center shrink-0 mt-0.5 font-bold text-[10px]">
                      EV
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-slate-900">{evt.eventType} — {evt.locationName}</span>
                        <span className="text-[10px] text-slate-400">
                          {new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-slate-500 text-[11px] mt-0.5">{evt.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
