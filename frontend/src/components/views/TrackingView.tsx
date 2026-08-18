import React from 'react';
import { LiveMap } from '../LiveMap.js';
import { Navigation, Truck, Gauge, Clock, MapPin, User, Phone } from 'lucide-react';

interface TrackingViewProps {
  shipments: any[];
  selectedShipmentId: number;
  onSelectShipment: (id: number) => void;
  onTriggerDelay?: (id: number, delay: number) => void;
}

export const TrackingView: React.FC<TrackingViewProps> = ({
  shipments,
  selectedShipmentId,
  onSelectShipment,
  onTriggerDelay,
}) => {
  const selectedShipment = shipments.find(s => s.id === selectedShipmentId) || shipments[0];

  return (
    <div className="space-y-4">
      {/* Header telemetry summary */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
            <Navigation className="w-5 h-5 text-blue-600" /> Live Vehicle Tracking & Route Telematics
          </h3>
          <p className="text-xs text-slate-500">Real-time GPS coordinate telemetry stream and speed monitoring</p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-1.5 bg-emerald-100 text-emerald-700 text-xs font-bold px-3 py-1.5 rounded-lg border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-ping"></span>
            Socket.IO Stream Active
          </span>
        </div>
      </div>

      {/* Main Grid: Map + Selected Vehicle Telemetry Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <LiveMap
            shipments={shipments}
            selectedShipmentId={selectedShipmentId}
            onSelectShipment={onSelectShipment}
            onTriggerDelay={onTriggerDelay}
          />
        </div>

        {/* Selected Vehicle Live Telemetry Panel */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 shadow-2xs p-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-3">
              <div>
                <h4 className="font-bold text-slate-900 text-base">{selectedShipment?.trackingNumber || 'SHP-1042'}</h4>
                <p className="text-xs text-slate-500 font-medium">{selectedShipment?.originCity} → {selectedShipment?.destCity}</p>
              </div>
              <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
                selectedShipment?.delayMinutes >= 60 ? 'bg-red-100 text-red-700' : (selectedShipment?.delayMinutes > 0 ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700')
              }`}>
                {selectedShipment?.status || 'IN_TRANSIT'}
              </span>
            </div>

            {/* Gauge & Speed */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-center">
                <Gauge className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Current Speed</span>
                <span className="font-bold text-slate-900 text-lg">{selectedShipment?.currentSpeed || 65} <span className="text-xs text-slate-500 font-normal">km/h</span></span>
              </div>

              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200 text-center">
                <Clock className="w-5 h-5 text-amber-600 mx-auto mb-1" />
                <span className="text-[10px] text-slate-400 font-semibold block uppercase">Delay Offset</span>
                <span className={`font-bold text-lg ${selectedShipment?.delayMinutes > 0 ? 'text-red-600' : 'text-emerald-600'}`}>
                  {selectedShipment?.delayMinutes > 0 ? `+${selectedShipment.delayMinutes}m` : '0m'}
                </span>
              </div>
            </div>

            {/* Telemetry info list */}
            <div className="space-y-2 text-xs text-slate-600 mb-4">
              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-400 font-medium">Driver:</span>
                <span className="font-bold text-slate-900 flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-blue-600" /> {selectedShipment?.driverName}
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-400 font-medium">Vehicle:</span>
                <span className="font-mono font-bold text-slate-900 flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5 text-blue-600" /> {selectedShipment?.vehicleNumber}
                </span>
              </div>

              <div className="flex justify-between border-b border-slate-100 pb-1.5">
                <span className="text-slate-400 font-medium">Current Location:</span>
                <span className="font-medium text-slate-800 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-red-500" /> Near Bhopal, MP
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400 font-medium">Phone:</span>
                <a href={`tel:${selectedShipment?.driverPhone}`} className="font-semibold text-blue-600 hover:underline flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" /> {selectedShipment?.driverPhone}
                </a>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-slate-100 text-center">
            <span className="text-[11px] text-slate-400">Position updated via Telemetry Simulator Gateway</span>
          </div>
        </div>
      </div>
    </div>
  );
};
